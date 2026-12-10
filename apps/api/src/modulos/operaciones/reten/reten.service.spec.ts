import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { RetenService } from './reten.service';
import { PrismaService } from '../../../prisma/prisma.service';

describe('RetenService', () => {
  let service: RetenService;
  let prisma: PrismaService;

  const mockPrismaService = {
    usuario: { findUnique: jest.fn(), findMany: jest.fn() },
    reten: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RetenService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<RetenService>(RetenService);
    prisma = module.get<PrismaService>(PrismaService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('asignar', () => {
    it('debe rechazar si el conductor no existe o no está activo', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValue({ id: 'u-1', estado: 'retirado' });
      await expect(
        service.asignar({
          fecha: '2026-10-25',
          idUsuario: 'u-1',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('debe rechazar si el conductor ya está asignado al retén en la misma fecha', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValue({ id: 'u-1', estado: 'activo' });
      mockPrismaService.reten.findUnique.mockResolvedValue({ id: 'r-1', fecha: new Date('2026-10-25'), idUsuario: 'u-1' });

      await expect(
        service.asignar({
          fecha: '2026-10-25',
          idUsuario: 'u-1',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('debe asignar al conductor correctamente al retén', async () => {
      mockPrismaService.usuario.findUnique.mockResolvedValue({ id: 'u-1', estado: 'activo', codigoParticipante: 'P01', cargo: 'Piloto' });
      mockPrismaService.reten.findUnique.mockResolvedValue(null);
      mockPrismaService.reten.create.mockResolvedValue({
        id: 'r-1',
        fecha: new Date('2026-10-25'),
        idUsuario: 'u-1',
        prioridad: 1,
        creadoEn: new Date(),
        actualizadoEn: new Date(),
      });

      const res = await service.asignar({
        fecha: '2026-10-25',
        idUsuario: 'u-1',
        prioridad: 1,
      });

      expect(res).toBeDefined();
      expect(res.id).toBe('r-1');
      expect(res.idUsuario).toBe('u-1');
    });
  });

  describe('eliminar', () => {
    it('debe lanzar NotFoundException si el retén no existe', async () => {
      mockPrismaService.reten.findUnique.mockResolvedValue(null);
      await expect(service.eliminar('non-existent')).rejects.toThrow(NotFoundException);
    });

    it('debe eliminar la asignación de retén correctamente', async () => {
      mockPrismaService.reten.findUnique.mockResolvedValue({ id: 'r-1' });
      mockPrismaService.reten.delete.mockResolvedValue({ id: 'r-1' });

      const res = await service.eliminar('r-1');
      expect(res.mensaje).toContain('eliminada');
    });
  });
});
