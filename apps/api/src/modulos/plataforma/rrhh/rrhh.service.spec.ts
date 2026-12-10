import { BadRequestException } from '@nestjs/common';
import type { PrismaService } from '../../../prisma/prisma.service';
import { RrhhService } from './rrhh.service';

describe('RrhhService (T16)', () => {
  const prisma = {
    usuario: { findMany: jest.fn() },
    aptitudPresalida: { findMany: jest.fn() },
    registroSueno: { findMany: jest.fn() },
  };
  const servicio = new RrhhService(prisma as unknown as PrismaService);

  beforeEach(() => jest.resetAllMocks());

  it('rechaza mes invalido', async () => {
    await expect(servicio.obtenerConstancia('2026-13')).rejects.toBeInstanceOf(BadRequestException);
  });

  it('cuenta dias distintos y solo devuelve codigo y conteos', async () => {
    prisma.usuario.findMany.mockResolvedValue([
      { id: 'u1', codigoParticipante: 'P01' },
      { id: 'u2', codigoParticipante: 'P02' },
    ]);
    prisma.aptitudPresalida.findMany.mockResolvedValue([
      { idUsuario: 'u1', fechaHora: new Date('2026-10-05T12:00:00Z') },
      { idUsuario: 'u1', fechaHora: new Date('2026-10-05T13:00:00Z') },
      { idUsuario: 'u1', fechaHora: new Date('2026-10-06T12:00:00Z') },
    ]);
    prisma.registroSueno.findMany.mockResolvedValue([
      { idUsuario: 'u1', fecha: new Date('2026-10-05T00:00:00Z') },
    ]);
    const res = await servicio.obtenerConstancia('2026-10');
    expect(res.participantes).toEqual([
      { codigo: 'P01', diasObligatoriosRegistrados: 2, diasVoluntariosRegistrados: 1, diasATiempo: null },
      { codigo: 'P02', diasObligatoriosRegistrados: 0, diasVoluntariosRegistrados: 0, diasATiempo: null },
    ]);
    const json = JSON.stringify(res);
    expect(json).not.toMatch(/color|horas|somnolencia|nota|correo|hash/i);
  });
});
