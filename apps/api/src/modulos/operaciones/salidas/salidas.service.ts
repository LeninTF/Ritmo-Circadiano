import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import type { Paginado, SalidaDto, EstadoSalida } from '@circadiano/contracts';
import { TURNO_ASIGNADO, TurnoAsignadoEvento } from '@circadiano/contracts';
import { PrismaService } from '../../../prisma/prisma.service';
import type { CrearSalidaDto } from './dto/crear-salida.dto';
import type { AsignarSalidaDto } from './dto/asignar-salida.dto';

@Injectable()
export class SalidasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  private mapearDto(s: any): SalidaDto {
    return {
      id: s.id,
      idRuta: s.idRuta,
      idUnidad: s.idUnidad,
      fechaProgramada: s.fechaProgramada ? new Date(s.fechaProgramada).toISOString().split('T')[0] : '',
      inicioProgramado: s.inicioProgramado?.toISOString(),
      finProgramado: s.finProgramado?.toISOString(),
      estado: s.estado,
      completa: s.completa,
      ruta: s.ruta ? {
        id: s.ruta.id,
        codigo: s.ruta.codigo,
        origen: s.ruta.origen,
        destino: s.ruta.destino,
        paradas: s.ruta.paradas,
        distanciaKm: Number(s.ruta.distanciaKm),
        duracionEstimadaHoras: Number(s.ruta.duracionEstimadaH),
        esNocturno: s.ruta.esNocturno,
        activa: s.ruta.activa,
      } : undefined,
      unidad: s.unidad ? {
        id: s.unidad.id,
        codigo: s.unidad.codigo,
        placa: s.unidad.placa,
        capacidad: s.unidad.capacidad,
        estado: s.unidad.estado,
      } : undefined,
      asignaciones: s.asignaciones?.map((a: any) => ({
        id: a.id,
        idSalida: a.idSalida,
        idUsuario: a.idUsuario,
        rol: a.rol,
        usuario: a.usuario ? {
          id: a.usuario.id,
          codigoParticipante: a.usuario.codigoParticipante,
          cargo: a.usuario.cargo,
        } : undefined,
        creadoEn: a.creadoEn?.toISOString(),
      })),
      creadoEn: s.creadoEn?.toISOString(),
      actualizadoEn: s.actualizadoEn?.toISOString(),
    };
  }

  async listar(
    pagina = 1,
    tamanoPagina = 50,
    estado?: EstadoSalida,
    idRuta?: string,
    idUnidad?: string,
  ): Promise<Paginado<SalidaDto>> {
    const skip = (pagina - 1) * tamanoPagina;
    const where: any = {};
    if (estado) where.estado = estado;
    if (idRuta) where.idRuta = idRuta;
    if (idUnidad) where.idUnidad = idUnidad;

    const [total, items] = await Promise.all([
      this.prisma.salida.count({ where }),
      this.prisma.salida.findMany({
        where,
        skip,
        take: tamanoPagina,
        include: {
          ruta: true,
          unidad: true,
          asignaciones: true,
        },
        orderBy: { fechaProgramada: 'asc' },
      }),
    ]);

    return {
      datos: items.map((s) => this.mapearDto(s)),
      total,
      pagina,
      tamanoPagina,
    };
  }

  async obtenerPorId(id: string): Promise<SalidaDto> {
    const s = await this.prisma.salida.findUnique({
      where: { id },
      include: {
        ruta: true,
        unidad: true,
        asignaciones: true,
      },
    });
    if (!s) {
      throw new NotFoundException(`Salida con ID ${id} no encontrada.`);
    }
    return this.mapearDto(s);
  }

  async crear(dto: CrearSalidaDto): Promise<SalidaDto> {
    const ruta = await this.prisma.ruta.findUnique({ where: { id: dto.idRuta } });
    if (!ruta || !ruta.activa) {
      throw new BadRequestException('La ruta especificada no existe o no está activa.');
    }

    const unidad = await this.prisma.unidad.findUnique({ where: { id: dto.idUnidad } });
    if (!unidad || unidad.estado !== 'operativa') {
      throw new BadRequestException('La unidad especificada no existe o no se encuentra operativa.');
    }

    const salida = await this.prisma.salida.create({
      data: {
        idRuta: dto.idRuta,
        idUnidad: dto.idUnidad,
        fechaProgramada: new Date(dto.fechaProgramada),
        inicioProgramado: new Date(dto.inicioProgramado),
        finProgramado: new Date(dto.finProgramado),
        estado: dto.estado || 'programada',
        completa: false,
      },
      include: {
        ruta: true,
        unidad: true,
        asignaciones: true,
      },
    });

    return this.mapearDto(salida);
  }

  async asignar(idSalida: string, dto: AsignarSalidaDto): Promise<SalidaDto> {
    if (dto.idUsuarioPiloto === dto.idUsuarioCopiloto) {
      throw new BadRequestException('El piloto y el copiloto deben ser conductores distintos.');
    }

    const salida = await this.prisma.salida.findUnique({
      where: { id: idSalida },
      include: { unidad: true },
    });
    if (!salida) {
      throw new NotFoundException(`Salida con ID ${idSalida} no encontrada.`);
    }

    const [pilotoUser, copilotoUser] = await Promise.all([
      this.prisma.usuario.findUnique({ where: { id: dto.idUsuarioPiloto } }),
      this.prisma.usuario.findUnique({ where: { id: dto.idUsuarioCopiloto } }),
    ]);

    if (!pilotoUser || pilotoUser.rol !== 'trabajador') {
      throw new BadRequestException('El usuario piloto especificado no es un conductor válido.');
    }
    if (!copilotoUser || copilotoUser.rol !== 'trabajador') {
      throw new BadRequestException('El usuario copiloto especificado no es un conductor válido.');
    }

    await this.prisma.$transaction([
      this.prisma.asignacionSalida.upsert({
        where: { idSalida_rol: { idSalida, rol: 'piloto' } },
        update: { idUsuario: dto.idUsuarioPiloto },
        create: { idSalida, idUsuario: dto.idUsuarioPiloto, rol: 'piloto' },
      }),
      this.prisma.asignacionSalida.upsert({
        where: { idSalida_rol: { idSalida, rol: 'copiloto' } },
        update: { idUsuario: dto.idUsuarioCopiloto },
        create: { idSalida, idUsuario: dto.idUsuarioCopiloto, rol: 'copiloto' },
      }),
    ]);

    const asignacionesActualizadas = await this.prisma.asignacionSalida.findMany({
      where: { idSalida },
    });

    const tienePiloto = asignacionesActualizadas.some((a) => a.rol === 'piloto');
    const tieneCopiloto = asignacionesActualizadas.some((a) => a.rol === 'copiloto');
    const unidadOperativa = salida.unidad && salida.unidad.estado === 'operativa';

    const esCompleta = Boolean(unidadOperativa && tienePiloto && tieneCopiloto);

    const salidaActualizada = await this.prisma.salida.update({
      where: { id: idSalida },
      data: { completa: esCompleta },
      include: {
        ruta: true,
        unidad: true,
        asignaciones: true,
      },
    });

    const fechaIso = new Date(salida.fechaProgramada).toISOString().split('T')[0];
    for (const idUsuario of [dto.idUsuarioPiloto, dto.idUsuarioCopiloto]) {
      const evento: TurnoAsignadoEvento = {
        idTurno: salida.id,
        idUsuario,
        fecha: fechaIso,
      };
      this.eventEmitter.emit(TURNO_ASIGNADO, evento);
    }

    return this.mapearDto(salidaActualizada);
  }
}
