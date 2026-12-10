import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { ReasignacionDto } from '@circadiano/contracts';
import { PrismaService } from '../../../prisma/prisma.service';
import type { CrearReasignacionDto } from './dto/crear-reasignacion.dto';
import type { ResolverReasignacionDto } from './dto/resolver-reasignacion.dto';

@Injectable()
export class ReasignacionService {
  constructor(private readonly prisma: PrismaService) {}

  private mapearDto(r: any): ReasignacionDto {
    return {
      id: r.id,
      idSalida: r.idSalida,
      idUsuarioSaliente: r.idUsuarioSaliente,
      rol: r.rol,
      idUsuarioPropuesto: r.idUsuarioPropuesto,
      idUsuarioAsignado: r.idUsuarioAsignado,
      estado: r.estado,
      plazoRespuesta: r.plazoRespuesta?.toISOString(),
      idUsuarioPropuso: r.idUsuarioPropuso,
      idUsuarioResolvio: r.idUsuarioResolvio,
      creadoEn: r.creadoEn?.toISOString(),
      actualizadoEn: r.actualizadoEn?.toISOString(),
    };
  }

  async listar(): Promise<ReasignacionDto[]> {
    const items = await this.prisma.reasignacion.findMany({
      orderBy: { creadoEn: 'desc' },
    });
    return items.map((i) => this.mapearDto(i));
  }

  async obtenerPorId(id: string): Promise<ReasignacionDto> {
    const r = await this.prisma.reasignacion.findUnique({ where: { id } });
    if (!r) {
      throw new NotFoundException(`Reasignación con ID ${id} no encontrada.`);
    }
    return this.mapearDto(r);
  }

  async proponer(dto: CrearReasignacionDto, idUsuarioPropuso: string): Promise<ReasignacionDto> {
    const salida = await this.prisma.salida.findUnique({ where: { id: dto.idSalida } });
    if (!salida) {
      throw new NotFoundException(`Salida con ID ${dto.idSalida} no encontrada.`);
    }

    // Leer parámetro X de minutos de espera (por defecto 30 min)
    const paramX = await this.prisma.parametroSistema.findUnique({
      where: { clave: 'minutos_espera_reasignacion' },
    });
    const minutosX = paramX ? Number(paramX.valor) : 30;

    const plazoRespuesta = new Date(Date.now() + minutosX * 60 * 1000);

    const reasignacion = await this.prisma.reasignacion.create({
      data: {
        idSalida: dto.idSalida,
        idUsuarioSaliente: dto.idUsuarioSaliente,
        rol: dto.rol,
        idUsuarioPropuesto: dto.idUsuarioPropuesto,
        estado: 'propuesta',
        plazoRespuesta,
        idUsuarioPropuso,
      },
    });

    return this.mapearDto(reasignacion);
  }

  async resolver(id: string, dto: ResolverReasignacionDto, idUsuarioResolvio: string): Promise<ReasignacionDto> {
    const reasignacion = await this.prisma.reasignacion.findUnique({ where: { id } });
    if (!reasignacion) {
      throw new NotFoundException(`Reasignación con ID ${id} no encontrada.`);
    }
    if (reasignacion.estado !== 'propuesta') {
      throw new BadRequestException('La reasignación ya fue resuelta o escalada previamente.');
    }

    const nuevoEstado = dto.accion === 'aprobar' ? 'aprobada' : 'rechazada';
    let idUsuarioAsignado = reasignacion.idUsuarioAsignado;

    if (nuevoEstado === 'aprobada') {
      if (!reasignacion.idUsuarioPropuesto) {
        throw new BadRequestException('No hay un conductor propuesto para aprobar.');
      }
      idUsuarioAsignado = reasignacion.idUsuarioPropuesto;

      // Actualizar asignación de salida
      await this.prisma.asignacionSalida.upsert({
        where: {
          idSalida_rol: {
            idSalida: reasignacion.idSalida,
            rol: reasignacion.rol,
          },
        },
        update: { idUsuario: idUsuarioAsignado },
        create: {
          idSalida: reasignacion.idSalida,
          idUsuario: idUsuarioAsignado,
          rol: reasignacion.rol,
        },
      });
    }

    const actualizada = await this.prisma.reasignacion.update({
      where: { id },
      data: {
        estado: nuevoEstado,
        idUsuarioAsignado,
        idUsuarioResolvio,
      },
    });

    return this.mapearDto(actualizada);
  }

  async escalarReten(id: string): Promise<ReasignacionDto> {
    const reasignacion = await this.prisma.reasignacion.findUnique({
      where: { id },
      include: { salida: true },
    });
    if (!reasignacion) {
      throw new NotFoundException(`Reasignación con ID ${id} no encontrada.`);
    }
    if (reasignacion.estado !== 'propuesta') {
      throw new BadRequestException('La reasignación no se encuentra en estado pendiente de propuesta.');
    }

    if (new Date() < new Date(reasignacion.plazoRespuesta)) {
      throw new BadRequestException('El plazo de respuesta aún no ha vencido para escalar a retén.');
    }

    // Buscar lista de retén para el día de la salida
    const fechaSalida = new Date(reasignacion.salida.fechaProgramada);
    fechaSalida.setHours(0, 0, 0, 0);

    const retenes = await (this.prisma as any).reten.findMany({
      where: { fecha: fechaSalida },
      orderBy: { prioridad: 'asc' },
    });

    if (retenes.length === 0) {
      throw new BadRequestException('No hay conductores disponibles en la lista de retén para la fecha de esta salida.');
    }

    const conductorReten = retenes[0]; // Conductor con mayor prioridad

    // Asignar conductor de retén a la salida
    await this.prisma.asignacionSalida.upsert({
      where: {
        idSalida_rol: {
          idSalida: reasignacion.idSalida,
          rol: reasignacion.rol,
        },
      },
      update: { idUsuario: conductorReten.idUsuario },
      create: {
        idSalida: reasignacion.idSalida,
        idUsuario: conductorReten.idUsuario,
        rol: reasignacion.rol,
      },
    });

    const actualizada = await this.prisma.reasignacion.update({
      where: { id },
      data: {
        estado: 'por_reten',
        idUsuarioAsignado: conductorReten.idUsuario,
      },
    });

    return this.mapearDto(actualizada);
  }
}
