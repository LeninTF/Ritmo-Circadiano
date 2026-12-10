import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { RetenDto } from '@circadiano/contracts';
import { PrismaService } from '../../../prisma/prisma.service';
import type { CrearRetenDto } from './dto/crear-reten.dto';

@Injectable()
export class RetenService {
  constructor(private readonly prisma: PrismaService) {}

  private mapearDto(r: any): RetenDto {
    return {
      id: r.id,
      fecha: r.fecha ? new Date(r.fecha).toISOString().split('T')[0] : '',
      idUsuario: r.idUsuario,
      prioridad: r.prioridad,
      usuario: r.usuario ? {
        id: r.usuario.id,
        codigoParticipante: r.usuario.codigoParticipante,
        cargo: r.usuario.cargo,
      } : undefined,
      creadoEn: r.creadoEn?.toISOString(),
      actualizadoEn: r.actualizadoEn?.toISOString(),
    };
  }

  async listarPorFecha(fechaStr: string): Promise<RetenDto[]> {
    const fecha = new Date(fechaStr);
    if (isNaN(fecha.getTime())) {
      throw new BadRequestException('Fecha inválida.');
    }

    const items = await (this.prisma as any).reten.findMany({
      where: { fecha },
      orderBy: [{ prioridad: 'asc' }, { creadoEn: 'asc' }],
    });

    // Cargar usuarios relacionados manualmente o via include si se modela relacion
    const userIds = items.map((i: any) => i.idUsuario);
    const usuarios = await this.prisma.usuario.findMany({
      where: { id: { in: userIds } },
    });
    const usuariosMap = new Map(usuarios.map((u) => [u.id, u]));

    return items.map((i: any) => {
      const u = usuariosMap.get(i.idUsuario);
      return this.mapearDto({
        ...i,
        usuario: u ? { id: u.id, codigoParticipante: u.codigoParticipante, cargo: u.cargo } : undefined,
      });
    });
  }

  async asignar(dto: CrearRetenDto): Promise<RetenDto> {
    const fecha = new Date(dto.fecha);
    if (isNaN(fecha.getTime())) {
      throw new BadRequestException('Fecha inválida.');
    }

    const usuario = await this.prisma.usuario.findUnique({ where: { id: dto.idUsuario } });
    if (!usuario || usuario.estado !== 'activo') {
      throw new BadRequestException('El conductor especificado no existe o no está activo.');
    }

    // Verificar duplicado por fecha y idUsuario
    const existente = await (this.prisma as any).reten.findUnique({
      where: {
        fecha_idUsuario: {
          fecha,
          idUsuario: dto.idUsuario,
        },
      },
    });

    if (existente) {
      throw new BadRequestException('El conductor ya está asignado al retén en esta fecha.');
    }

    const reten = await (this.prisma as any).reten.create({
      data: {
        fecha,
        idUsuario: dto.idUsuario,
        prioridad: dto.prioridad ?? 1,
      },
    });

    return this.mapearDto({
      ...reten,
      usuario: { id: usuario.id, codigoParticipante: usuario.codigoParticipante, cargo: usuario.cargo },
    });
  }

  async eliminar(id: string): Promise<{ mensaje: string }> {
    const reten = await (this.prisma as any).reten.findUnique({ where: { id } });
    if (!reten) {
      throw new NotFoundException(`Asignación de retén con ID ${id} no encontrada.`);
    }

    await (this.prisma as any).reten.delete({ where: { id } });
    return { mensaje: 'Asignación de retén eliminada correctamente.' };
  }
}
