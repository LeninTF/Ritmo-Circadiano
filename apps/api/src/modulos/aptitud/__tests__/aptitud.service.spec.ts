import { BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import type { PrismaService } from '../../../prisma/prisma.service';
import type { OperacionesService } from '../../operaciones/operaciones.service';
import { AptitudService } from '../aptitud.service';

describe('AptitudService (RF12)', () => {
  const prisma = {
    registroSueno: { findMany: jest.fn() },
    aptitudPresalida: { create: jest.fn(), findMany: jest.fn() },
    parametroSistema: { findUnique: jest.fn() },
  };
  const operaciones = { obtenerTurnoPorId: jest.fn() };
  const servicio = new AptitudService(prisma as unknown as PrismaService, operaciones as unknown as OperacionesService);
  const ahora = new Date('2026-10-24T12:00:00Z');
  const sueno = (inicio: string, fin: string) => ({ horaAcostarse: new Date(inicio), horaDespertar: new Date(fin) });
  // CapturadoEn válido: 30 min antes de la hora de inicio del turno (12:00) → 11:30
  const capturadoEnValido = new Date('2026-10-24T11:30:00Z').toISOString();

  beforeEach(() => {
    jest.resetAllMocks();
    operaciones.obtenerTurnoPorId.mockResolvedValue({
      id: 't-1',
      idUsuario: 'u-1',
      inicioProgramado: new Date('2026-10-24T12:00:00Z'), // Turno a las 12:00
    });
    prisma.aptitudPresalida.create.mockResolvedValue({});
    // Por defecto, el parámetro no existe → usa 60 min
    prisma.parametroSistema.findUnique.mockResolvedValue(null);
  });

  describe('crearAptitud', () => {
    it('8 h de sueño y somnolencia baja → verde; guarda horas recortadas a 24 h y compartido=false por defecto', async () => {
      // Empieza antes de la ventana: solo cuentan 8 h dentro de [ahora-24h, ahora].
      prisma.registroSueno.findMany.mockResolvedValue([sueno('2026-10-23T10:00:00Z', '2026-10-23T20:00:00Z')]);
      const res = await servicio.crearAptitud('u-1', 't-1', { somnolencia: 2, capturadoEn: capturadoEnValido }, ahora);

      expect(res).toEqual({ color: 'verde', horasSueno24h: 8, motivos: ['sueno_suficiente'] });
      expect(prisma.registroSueno.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: expect.objectContaining({ idUsuario: 'u-1' }) }),
      );
      expect(prisma.aptitudPresalida.create).toHaveBeenCalledWith({
        data: expect.objectContaining({ idUsuario: 'u-1', idTurno: 't-1', horasSueno24h: 8, color: 'verde', compartido: false, capturadoEn: new Date(capturadoEnValido) }),
      });
    });

    it.each([
      ['6 h → ámbar', '2026-10-24T00:00:00Z', '2026-10-24T06:00:00Z', 2, 'ambar', ['sueno_intermedio']],
      ['4 h → rojo', '2026-10-24T02:00:00Z', '2026-10-24T06:00:00Z', 1, 'rojo', ['sueno_insuficiente']],
      ['8 h pero somnolencia 4 → rojo', '2026-10-23T22:00:00Z', '2026-10-24T06:00:00Z', 4, 'rojo', ['somnolencia_elevada']],
    ])('RN09: %s', async (_caso, inicio, fin, somnolencia, color, motivos) => {
      prisma.registroSueno.findMany.mockResolvedValue([sueno(inicio, fin)]);
      await expect(servicio.crearAptitud('u-1', 't-1', { somnolencia, capturadoEn: capturadoEnValido }, ahora)).resolves.toEqual(
        expect.objectContaining({ color, motivos }),
      );
    });

    it('la respuesta redondea las horas a 0,1 h y se persiste el valor exacto', async () => {
      // 6 h 20 min = 6,333... h
      prisma.registroSueno.findMany.mockResolvedValue([sueno('2026-10-24T00:00:00Z', '2026-10-24T06:20:00Z')]);
      const res = await servicio.crearAptitud('u-1', 't-1', { somnolencia: 2, capturadoEn: capturadoEnValido }, ahora);
      expect(res.horasSueno24h).toBe(6.3);
      expect(prisma.aptitudPresalida.create.mock.calls[0][0].data.horasSueno24h).toBeCloseTo(6.3333, 4);
    });

    it('sin registros de sueño → rojo', async () => {
      prisma.registroSueno.findMany.mockResolvedValue([]);
      await expect(servicio.crearAptitud('u-1', 't-1', { somnolencia: 1, capturadoEn: capturadoEnValido }, ahora)).resolves.toEqual({
        color: 'rojo',
        horasSueno24h: 0,
        motivos: ['sueno_insuficiente'],
      });
    });

    it('solo comparte con consentimiento explícito', async () => {
      prisma.registroSueno.findMany.mockResolvedValue([]);
      await servicio.crearAptitud('u-1', 't-1', { somnolencia: 1, compartido: true, capturadoEn: capturadoEnValido }, ahora);
      expect(prisma.aptitudPresalida.create.mock.calls[0][0].data.compartido).toBe(true);
    });

    it('turno ajeno → 403 sin guardar', async () => {
      operaciones.obtenerTurnoPorId.mockResolvedValue({ id: 't-1', idUsuario: 'otro' });
      await expect(servicio.crearAptitud('u-1', 't-1', { somnolencia: 1, capturadoEn: capturadoEnValido }, ahora)).rejects.toThrow(ForbiddenException);
      expect(prisma.aptitudPresalida.create).not.toHaveBeenCalled();
    });

    it('turno inexistente → propaga 404 de I2', async () => {
      operaciones.obtenerTurnoPorId.mockRejectedValue(new NotFoundException());
      await expect(servicio.crearAptitud('u-1', 't-x', { somnolencia: 1, capturadoEn: capturadoEnValido }, ahora)).rejects.toThrow(NotFoundException);
    });

    it('fuera de la ventana de 60 min antes del turno → 400', async () => {
      // capturadoEn 70 min antes del turno (fuera de la ventana por defecto de 60 min)
      const capturadoEnFueraVentana = new Date('2026-10-24T10:50:00Z').toISOString();
      prisma.registroSueno.findMany.mockResolvedValue([]);
      await expect(servicio.crearAptitud('u-1', 't-1', { somnolencia: 1, capturadoEn: capturadoEnFueraVentana }, ahora)).rejects.toThrow(BadRequestException);
    });

    it('después de la hora de inicio del turno → 400', async () => {
      // capturadoEn después de la hora de inicio
      const capturadoEnDespues = new Date('2026-10-24T12:01:00Z').toISOString();
      prisma.registroSueno.findMany.mockResolvedValue([]);
      await expect(servicio.crearAptitud('u-1', 't-1', { somnolencia: 1, capturadoEn: capturadoEnDespues }, ahora)).rejects.toThrow(BadRequestException);
    });

    it('parámetro sistema configurado a 30 min respeta la ventana personalizada', async () => {
      // Configurar parámetro a 30 min
      prisma.parametroSistema.findUnique.mockResolvedValue({ valor: '30' });
      // capturadoEn 40 min antes (fuera de 30 min pero dentro de 60 min)
      const capturadoEn40min = new Date('2026-10-24T11:20:00Z').toISOString();
      prisma.registroSueno.findMany.mockResolvedValue([]);
      await expect(servicio.crearAptitud('u-1', 't-1', { somnolencia: 1, capturadoEn: capturadoEn40min }, ahora)).rejects.toThrow(BadRequestException);
    });
  });

  describe('consultarDespacho (RN10)', () => {
    it('devuelve solo el color de la última evaluación compartida de cada turno del día en Lima', async () => {
      prisma.aptitudPresalida.findMany.mockResolvedValue([
        { color: 'verde', compartido: true, capturadoEn: new Date('2026-10-24T10:00:00Z'), usuario: { codigoParticipante: 'P01' } },
        { color: 'rojo', compartido: false, capturadoEn: new Date('2026-10-24T11:00:00Z'), usuario: { codigoParticipante: 'P01' } },
      ]);
      const res = await servicio.consultarDespacho('2026-10-24', 'P01');

      expect(res).toEqual({ evaluaciones: [{ codigo: 'P01', color: 'verde', registradoHoy: true }] });
      expect(prisma.aptitudPresalida.findMany).toHaveBeenCalledWith({
        where: {
          fechaHora: { gte: new Date('2026-10-24T05:00:00Z'), lt: new Date('2026-10-25T05:00:00Z') },
          usuario: { codigoParticipante: 'P01' },
        },
        orderBy: { fechaHora: 'desc' },
        distinct: ['idUsuario', 'idTurno'],
        select: { color: true, compartido: true, capturadoEn: true, usuario: { select: { codigoParticipante: true } } },
      });
    });

    it('sin codigo lista a todos los que compartieron, ordenados por codigo', async () => {
      prisma.aptitudPresalida.findMany.mockResolvedValue([
        { color: 'rojo', compartido: true, capturadoEn: new Date('2026-10-24T10:00:00Z'), usuario: { codigoParticipante: 'P03' } },
        { color: 'ambar', compartido: false, capturadoEn: new Date('2026-10-24T11:00:00Z'), usuario: { codigoParticipante: 'P02' } },
        { color: 'verde', compartido: true, capturadoEn: new Date('2026-10-24T09:00:00Z'), usuario: { codigoParticipante: 'P01' } },
      ]);
      const res = await servicio.consultarDespacho('2026-10-24');

      expect(res.evaluaciones).toEqual([
        { codigo: 'P01', color: 'verde', registradoHoy: true },
        { codigo: 'P03', color: 'rojo', registradoHoy: true },
      ]);
      expect(prisma.aptitudPresalida.findMany.mock.calls[0][0].where).not.toHaveProperty('usuario');
    });

    it('participante inexistente → lista vacía', async () => {
      prisma.aptitudPresalida.findMany.mockResolvedValue([]);
      await expect(servicio.consultarDespacho('2026-10-24', 'P99')).resolves.toEqual({ evaluaciones: [] });
    });

    it.each([
      ['P01', '24/10/2026'],
      ['P01', ''],
      [undefined, ''],
      ['', '2026-10-24'],
      ['  ', '2026-10-24'],
    ])('codigo=%p fecha=%p → 400', async (codigo, fecha) => {
      await expect(servicio.consultarDespacho(fecha, codigo)).rejects.toThrow(BadRequestException);
    });

    it('registradoHoy es false si la fecha de capturadoEn no coincide con la fecha consultada', async () => {
      // capturadoEn es del día anterior
      prisma.aptitudPresalida.findMany.mockResolvedValue([
        { color: 'verde', compartido: true, capturadoEn: new Date('2026-10-23T23:00:00Z'), usuario: { codigoParticipante: 'P01' } },
      ]);
      const res = await servicio.consultarDespacho('2026-10-24', 'P01');
      expect(res.evaluaciones[0].registradoHoy).toBe(false);
    });
  });
});
