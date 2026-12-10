import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ReasignacionService } from './reasignacion.service';
import { PrismaService } from '../../../prisma/prisma.service';

describe('ReasignacionService', () => {
  let service: ReasignacionService;
  let prisma: PrismaService;

  const mockPrismaService = {
    salida: { findUnique: jest.fn() },
    parametroSistema: { findUnique: jest.fn() },
    reasignacion: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
    asignacionSalida: { upsert: jest.fn() },
    reten: { findMany: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReasignacionService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<ReasignacionService>(ReasignacionService);
    prisma = module.get<PrismaService>(PrismaService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('proponer', () => {
    it('debe crear una propuesta de reasignación correctamente', async () => {
      mockPrismaService.salida.findUnique.mockResolvedValue({ id: 'salida-1' });
      mockPrismaService.parametroSistema.findUnique.mockResolvedValue({ clave: 'minutos_espera_reasignacion', valor: '30' });
      mockPrismaService.reasignacion.create.mockResolvedValue({
        id: 'reasig-1',
        idSalida: 'salida-1',
        idUsuarioSaliente: 'u-1',
        rol: 'piloto',
        idUsuarioPropuesto: 'u-2',
        estado: 'propuesta',
        plazoRespuesta: new Date(Date.now() + 30 * 60 * 1000),
        idUsuarioPropuso: 'u-disp',
        creadoEn: new Date(),
        actualizadoEn: new Date(),
      });

      const res = await service.proponer(
        {
          idSalida: 'salida-1',
          idUsuarioSaliente: 'u-1',
          rol: 'piloto',
          idUsuarioPropuesto: 'u-2',
        },
        'u-disp',
      );

      expect(res).toBeDefined();
      expect(res.estado).toBe('propuesta');
      expect(res.idSalida).toBe('salida-1');
    });
  });

  describe('resolver', () => {
    it('debe aprobar la reasignación correctamente', async () => {
      mockPrismaService.reasignacion.findUnique.mockResolvedValue({
        id: 'reasig-1',
        idSalida: 'salida-1',
        rol: 'piloto',
        idUsuarioPropuesto: 'u-2',
        estado: 'propuesta',
      });
      mockPrismaService.asignacionSalida.upsert.mockResolvedValue({});
      mockPrismaService.reasignacion.update.mockResolvedValue({
        id: 'reasig-1',
        estado: 'aprobada',
        idUsuarioAsignado: 'u-2',
        idUsuarioResolvio: 'u-jefe',
      });

      const res = await service.resolver(
        'reasig-1',
        { accion: 'aprobar' },
        'u-jefe',
      );

      expect(res.estado).toBe('aprobada');
      expect(res.idUsuarioAsignado).toBe('u-2');
    });

    it('debe rechazar la reasignación correctamente', async () => {
      mockPrismaService.reasignacion.findUnique.mockResolvedValue({
        id: 'reasig-1',
        idSalida: 'salida-1',
        rol: 'piloto',
        estado: 'propuesta',
      });
      mockPrismaService.reasignacion.update.mockResolvedValue({
        id: 'reasig-1',
        estado: 'rechazada',
        idUsuarioResolvio: 'u-jefe',
      });

      const res = await service.resolver(
        'reasig-1',
        { accion: 'rechazar' },
        'u-jefe',
      );

      expect(res.estado).toBe('rechazada');
    });
  });

  describe('escalarReten', () => {
    it('debe escalar automáticamente a retén si el plazo venció sin respuesta', async () => {
      const plazoVencido = new Date(Date.now() - 10000); // en el pasado
      mockPrismaService.reasignacion.findUnique.mockResolvedValue({
        id: 'reasig-1',
        idSalida: 'salida-1',
        rol: 'piloto',
        estado: 'propuesta',
        plazoRespuesta: plazoVencido,
        salida: { fechaProgramada: new Date() },
      });
      mockPrismaService.reten.findMany.mockResolvedValue([
        { id: 'ret-1', idUsuario: 'u-reten', prioridad: 1 },
      ]);
      mockPrismaService.asignacionSalida.upsert.mockResolvedValue({});
      mockPrismaService.reasignacion.update.mockResolvedValue({
        id: 'reasig-1',
        estado: 'por_reten',
        idUsuarioAsignado: 'u-reten',
      });

      const res = await service.escalarReten('reasig-1');

      expect(res.estado).toBe('por_reten');
      expect(res.idUsuarioAsignado).toBe('u-reten');
    });
  });
});
