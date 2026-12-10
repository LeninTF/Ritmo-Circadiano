import { ConflictException, NotFoundException } from '@nestjs/common';
import { RutasService } from './rutas.service';
import type { PrismaService } from '../../../prisma/prisma.service';

describe('RutasService', () => {
  const now = new Date('2026-10-25T12:00:00Z');

  const mockRutaDb = {
    id: 'r-1',
    codigo: 'R-01',
    origen: 'Lima',
    destino: 'Nasca',
    paradas: 'Ica, Pisco',
    distanciaKm: 450.5,
    duracionEstimadaH: 7.5,
    esNocturno: false,
    activa: true,
    creadoEn: now,
    actualizadoEn: now,
  };

  it('lista rutas con paginación', async () => {
    const countMock = jest.fn().mockResolvedValue(1);
    const findManyMock = jest.fn().mockResolvedValue([mockRutaDb]);

    const service = new RutasService({
      ruta: {
        count: countMock,
        findMany: findManyMock,
      },
    } as unknown as PrismaService);

    const resultado = await service.listar(1, 10);
    expect(resultado.total).toBe(1);
    expect(resultado.datos.length).toBe(1);
    expect(resultado.datos[0].origen).toBe('Lima');
  });

  it('desactiva una ruta en lugar de borrarla si tiene turnos asociados (regla crítica T11)', async () => {
    const findUniqueMock = jest.fn().mockResolvedValue({
      ...mockRutaDb,
      _count: { turnos: 3 },
    });
    const updateMock = jest.fn().mockResolvedValue({
      ...mockRutaDb,
      activa: false,
    });

    const service = new RutasService({
      ruta: {
        findUnique: findUniqueMock,
        update: updateMock,
      },
    } as unknown as PrismaService);

    const res = await service.eliminar('r-1');
    expect(res.ruta?.activa).toBe(false);
    expect(res.mensaje).toContain('desactivada');
  });

  it('elimina la ruta si no tiene turnos asociados', async () => {
    const findUniqueMock = jest.fn().mockResolvedValue({
      ...mockRutaDb,
      _count: { turnos: 0 },
    });
    const deleteMock = jest.fn().mockResolvedValue(mockRutaDb);

    const service = new RutasService({
      ruta: {
        findUnique: findUniqueMock,
        delete: deleteMock,
      },
    } as unknown as PrismaService);

    const res = await service.eliminar('r-1');
    expect(res.mensaje).toContain('eliminada');
    expect(deleteMock).toHaveBeenCalledWith({ where: { id: 'r-1' } });
  });
});
