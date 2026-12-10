import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { EventEmitter2 } from '@nestjs/event-emitter';
import { REASIGNACION_PROPUESTA } from '@circadiano/contracts';
import type { PrismaService } from '../../../prisma/prisma.service';
import { DespachoService } from './despacho.service';

describe('DespachoService (I1)', () => {
  const prisma = {
    usuario: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
    },
  };
  const eventos = { emit: jest.fn() };
  const servicio = new DespachoService(
    prisma as unknown as PrismaService,
    eventos as unknown as EventEmitter2,
  );

  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('usa respaldo minimo de I1 (solo codigoParticipante) sin proveedor cross-slice', async () => {
    prisma.usuario.findMany.mockResolvedValue([{ id: 'u-1', codigoParticipante: 'P01' }]);
    const res = await servicio.consultarEstadoOperativo('2026-10-24', ' p01 ');

    expect(prisma.usuario.findMany).toHaveBeenCalledWith({
      where: { rol: 'trabajador', estado: 'activo', codigoParticipante: 'P01' },
      select: { id: true, codigoParticipante: true },
      orderBy: { codigoParticipante: 'asc' },
    });
    expect(res).toEqual({
      fecha: '2026-10-24',
      trabajadores: [
        {
          idUsuario: 'u-1',
          codigo: 'P01',
          registroDelDia: 'No',
          color: null,
          semaforoAptitud: null,
          enlaceOperativo: '',
        },
      ],
      listaGuardia: [],
    });
  });

  it('rechaza fecha o codigo invalido con 400', async () => {
    await expect(servicio.consultarEstadoOperativo('24-10-2026')).rejects.toThrow(BadRequestException);
    await expect(servicio.consultarEstadoOperativo('2026-10-24', '   ')).rejects.toThrow(BadRequestException);
  });

  it('valida trabajador original, reten distinto y existencia en I1 al proponer reasignacion', async () => {
    await expect(
      servicio.proponerReasignacion('d-1', {
        idTrabajadorOriginal: 'u-1',
        idTrabajadorReten: 'u-1',
        idTurno: 't-1',
        motivo: 'no_disponible' as const,
      }),
    ).rejects.toThrow(BadRequestException);

    prisma.usuario.findFirst.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: 'u-2', codigoParticipante: 'P02' });
    await expect(
      servicio.proponerReasignacion('d-1', {
        idTrabajadorOriginal: 'u-1',
        idTrabajadorReten: 'u-2',
        idTurno: 't-1',
        motivo: 'no_disponible' as const,
      }),
    ).rejects.toThrow(NotFoundException);

    prisma.usuario.findFirst.mockResolvedValueOnce({ id: 'u-1', codigoParticipante: 'P01' }).mockResolvedValueOnce(null);
    await expect(
      servicio.proponerReasignacion('d-1', {
        idTrabajadorOriginal: 'u-1',
        idTrabajadorReten: 'u-2',
        idTurno: 't-1',
        motivo: 'no_disponible' as const,
      }),
    ).rejects.toThrow(NotFoundException);

    prisma.usuario.findFirst
      .mockResolvedValueOnce({ id: 'u-1', codigoParticipante: 'P01' })
      .mockResolvedValueOnce({ id: 'u-2', codigoParticipante: 'P02' });
    const propuesta = await servicio.proponerReasignacion('d-1', {
      idTrabajadorOriginal: 'u-1',
      idTrabajadorReten: 'u-2',
      idTurno: 't-1',
      motivo: 'no_disponible' as const,
    });
    expect(propuesta.estado).toBe('propuesta');
    expect(eventos.emit).toHaveBeenCalledWith(
      REASIGNACION_PROPUESTA,
      expect.objectContaining({ idDespachador: 'd-1', idTrabajadorOriginal: 'u-1', idTrabajadorReten: 'u-2' }),
    );
  });
});
