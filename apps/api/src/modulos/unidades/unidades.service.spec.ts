import { ConflictException, NotFoundException } from '@nestjs/common';
import { UnidadesService } from './unidades.service';
import type { PrismaService } from '../../prisma/prisma.service';

describe('UnidadesService', () => {
  const now = new Date('2026-10-25T12:00:00Z');

  const mockUnidadDb = {
    id: 'u-1',
    codigo: 'BUS-01',
    placa: 'ABC-123',
    capacidad: 40,
    estado: 'operativa',
    creadoEn: now,
    actualizadoEn: now,
  };

  it('lista unidades con paginación', async () => {
    const countMock = jest.fn().mockResolvedValue(1);
    const findManyMock = jest.fn().mockResolvedValue([mockUnidadDb]);

    const service = new UnidadesService({
      unidad: {
        count: countMock,
        findMany: findManyMock,
      },
    } as unknown as PrismaService);

    const resultado = await service.listar(1, 10);
    expect(resultado.total).toBe(1);
    expect(resultado.datos.length).toBe(1);
    expect(resultado.datos[0].codigo).toBe('BUS-01');
  });

  it('obtiene unidad por id o lanza NotFoundException', async () => {
    const findUniqueMock = jest.fn().mockResolvedValue(mockUnidadDb);
    const service = new UnidadesService({
      unidad: {
        findUnique: findUniqueMock,
      },
    } as unknown as PrismaService);

    const unidad = await service.obtenerPorId('u-1');
    expect(unidad.placa).toBe('ABC-123');

    findUniqueMock.mockResolvedValueOnce(null);
    await expect(service.obtenerPorId('no-existe')).rejects.toThrow(NotFoundException);
  });

  it('crea unidad exitosamente o lanza ConflictException si hay duplicados', async () => {
    const findFirstMock = jest.fn().mockResolvedValue(null);
    const createMock = jest.fn().mockResolvedValue(mockUnidadDb);

    const service = new UnidadesService({
      unidad: {
        findFirst: findFirstMock,
        create: createMock,
      },
    } as unknown as PrismaService);

    const nueva = await service.crear({
      codigo: 'BUS-01',
      placa: 'ABC-123',
      capacidad: 40,
    });
    expect(nueva.id).toBe('u-1');

    // Duplicado codigo
    findFirstMock.mockResolvedValueOnce({ codigo: 'BUS-01', placa: 'OTR-999' });
    await expect(
      service.crear({ codigo: 'BUS-01', placa: 'NEW-111', capacidad: 30 }),
    ).rejects.toThrow(ConflictException);

    // Duplicado placa
    findFirstMock.mockResolvedValueOnce({ codigo: 'BUS-02', placa: 'ABC-123' });
    await expect(
      service.crear({ codigo: 'BUS-03', placa: 'ABC-123', capacidad: 30 }),
    ).rejects.toThrow(ConflictException);
  });

  it('desactiva una unidad cambiando su estado a fuera_de_servicio', async () => {
    const findUniqueMock = jest.fn().mockResolvedValue(mockUnidadDb);
    const updateMock = jest.fn().mockResolvedValue({ ...mockUnidadDb, estado: 'fuera_de_servicio' });

    const service = new UnidadesService({
      unidad: {
        findUnique: findUniqueMock,
        update: updateMock,
      },
    } as unknown as PrismaService);

    const deselect = await service.desactivar('u-1');
    expect(deselect.estado).toBe('fuera_de_servicio');
    expect(updateMock).toHaveBeenCalledWith({
      where: { id: 'u-1' },
      data: { estado: 'fuera_de_servicio' },
    });
  });
});
