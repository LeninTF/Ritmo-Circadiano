import { Test, TestingModule } from '@nestjs/testing';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { SalidasService } from './salidas.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { TURNO_ASIGNADO } from '@circadiano/contracts';

describe('SalidasService', () => {
  let service: SalidasService;
  let prisma: PrismaService;
  let eventEmitter: EventEmitter2;

  const mockPrismaService = {
    ruta: { findUnique: jest.fn() },
    unidad: { findUnique: jest.fn() },
    usuario: { findUnique: jest.fn() },
    salida: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      count: jest.fn(),
      findMany: jest.fn(),
    },
    asignacionSalida: {
      upsert: jest.fn(),
      findMany: jest.fn(),
    },
    $transaction: jest.fn((promises) => Promise.all(promises)),
  };

  const mockEventEmitter = {
    emit: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SalidasService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: EventEmitter2, useValue: mockEventEmitter },
      ],
    }).compile();

    service = module.get<SalidasService>(SalidasService);
    prisma = module.get<PrismaService>(PrismaService);
    eventEmitter = module.get<EventEmitter2>(EventEmitter2);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('crear', () => {
    it('debe lanzar error si la ruta no existe o está inactiva', async () => {
      mockPrismaService.ruta.findUnique.mockResolvedValue(null);
      await expect(
        service.crear({
          idRuta: 'ruta-1',
          idUnidad: 'unidad-1',
          fechaProgramada: '2026-10-25',
          inicioProgramado: '2026-10-25T08:00:00Z',
          finProgramado: '2026-10-25T16:00:00Z',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('debe crear la salida correctamente si ruta e unidad son válidas', async () => {
      mockPrismaService.ruta.findUnique.mockResolvedValue({ id: 'ruta-1', activa: true });
      mockPrismaService.unidad.findUnique.mockResolvedValue({ id: 'unidad-1', estado: 'operativa' });
      mockPrismaService.salida.create.mockResolvedValue({
        id: 'salida-1',
        idRuta: 'ruta-1',
        idUnidad: 'unidad-1',
        fechaProgramada: new Date('2026-10-25'),
        inicioProgramado: new Date('2026-10-25T08:00:00Z'),
        finProgramado: new Date('2026-10-25T16:00:00Z'),
        estado: 'programada',
        completa: false,
      });

      const resultado = await service.crear({
        idRuta: 'ruta-1',
        idUnidad: 'unidad-1',
        fechaProgramada: '2026-10-25',
        inicioProgramado: '2026-10-25T08:00:00Z',
        finProgramado: '2026-10-25T16:00:00Z',
      });

      expect(resultado).toBeDefined();
      expect(resultado.id).toBe('salida-1');
      expect(resultado.completa).toBe(false);
    });
  });

  describe('asignar', () => {
    it('debe fallar si piloto y copiloto son el mismo usuario', async () => {
      await expect(
        service.asignar('salida-1', {
          idUsuarioPiloto: 'user-1',
          idUsuarioCopiloto: 'user-1',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('debe asignar piloto y copiloto, marcar completa y emitir eventos TurnoAsignado', async () => {
      mockPrismaService.salida.findUnique.mockResolvedValue({
        id: 'salida-1',
        fechaProgramada: new Date('2026-10-25'),
        unidad: { estado: 'operativa' },
      });
      mockPrismaService.usuario.findUnique
        .mockResolvedValueOnce({ id: 'user-1', rol: 'trabajador' })
        .mockResolvedValueOnce({ id: 'user-2', rol: 'trabajador' });

      mockPrismaService.asignacionSalida.findMany.mockResolvedValue([
        { id: 'as-1', idSalida: 'salida-1', idUsuario: 'user-1', rol: 'piloto' },
        { id: 'as-2', idSalida: 'salida-1', idUsuario: 'user-2', rol: 'copiloto' },
      ]);

      mockPrismaService.salida.update.mockResolvedValue({
        id: 'salida-1',
        idRuta: 'ruta-1',
        idUnidad: 'unidad-1',
        fechaProgramada: new Date('2026-10-25'),
        inicioProgramado: new Date('2026-10-25T08:00:00Z'),
        finProgramado: new Date('2026-10-25T16:00:00Z'),
        estado: 'programada',
        completa: true,
        asignaciones: [
          { id: 'as-1', idSalida: 'salida-1', idUsuario: 'user-1', rol: 'piloto' },
          { id: 'as-2', idSalida: 'salida-1', idUsuario: 'user-2', rol: 'copiloto' },
        ],
      });

      const res = await service.asignar('salida-1', {
        idUsuarioPiloto: 'user-1',
        idUsuarioCopiloto: 'user-2',
      });

      expect(res.completa).toBe(true);
      expect(eventEmitter.emit).toHaveBeenCalledTimes(2);
      expect(eventEmitter.emit).toHaveBeenCalledWith(
        TURNO_ASIGNADO,
        expect.objectContaining({ idTurno: 'salida-1', idUsuario: 'user-1' }),
      );
    });
  });
});
