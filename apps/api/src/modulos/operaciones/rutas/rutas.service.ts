import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import type { Paginado, RutaDto } from '@circadiano/contracts';
import { PrismaService } from '../../../prisma/prisma.service';
import type { CrearRutaDto } from './dto/crear-ruta.dto';
import type { ActualizarRutaDto } from './dto/actualizar-ruta.dto';

@Injectable()
export class RutasService {
  constructor(private readonly prisma: PrismaService) {}

  private mapearDto(r: any): RutaDto {
    return {
      id: r.id,
      codigo: r.codigo,
      origen: r.origen,
      destino: r.destino,
      paradas: r.paradas,
      distanciaKm: Number(r.distanciaKm),
      duracionEstimadaHoras: Number(r.duracionEstimadaH),
      esNocturno: r.esNocturno,
      activa: r.activa,
      creadoEn: r.creadoEn?.toISOString(),
      actualizadoEn: r.actualizadoEn?.toISOString(),
    };
  }

  async listar(pagina = 1, tamanoPagina = 50, activa?: boolean): Promise<Paginado<RutaDto>> {
    const skip = (pagina - 1) * tamanoPagina;
    const where = activa !== undefined ? { activa } : {};

    const [total, items] = await Promise.all([
      this.prisma.ruta.count({ where }),
      this.prisma.ruta.findMany({
        where,
        skip,
        take: tamanoPagina,
        orderBy: { origen: 'asc' },
      }),
    ]);

    return {
      datos: items.map((r) => this.mapearDto(r)),
      total,
      pagina,
      tamanoPagina,
    };
  }

  async obtenerPorId(id: string): Promise<RutaDto> {
    const r = await this.prisma.ruta.findUnique({ where: { id } });
    if (!r) {
      throw new NotFoundException('Ruta no encontrada.');
    }
    return this.mapearDto(r);
  }

  async crear(dto: CrearRutaDto): Promise<RutaDto> {
    if (dto.codigo) {
      const existente = await this.prisma.ruta.findUnique({ where: { codigo: dto.codigo } });
      if (existente) {
        throw new ConflictException('Ya existe una ruta con este código.');
      }
    }

    const creada = await this.prisma.ruta.create({
      data: {
        codigo: dto.codigo,
        origen: dto.origen,
        destino: dto.destino,
        paradas: dto.paradas,
        distanciaKm: dto.distanciaKm,
        duracionEstimadaH: dto.duracionEstimadaHoras,
        esNocturno: dto.esNocturno ?? false,
      },
    });

    return this.mapearDto(creada);
  }

  async actualizar(id: string, dto: ActualizarRutaDto): Promise<RutaDto> {
    await this.obtenerPorId(id);

    if (dto.codigo) {
      const duplicado = await this.prisma.ruta.findFirst({
        where: {
          AND: [{ id: { not: id } }, { codigo: dto.codigo }],
        },
      });
      if (duplicado) {
        throw new ConflictException('Ya existe otra ruta con este código.');
      }
    }

    const actualizada = await this.prisma.ruta.update({
      where: { id },
      data: {
        ...(dto.codigo !== undefined ? { codigo: dto.codigo } : {}),
        ...(dto.origen !== undefined ? { origen: dto.origen } : {}),
        ...(dto.destino !== undefined ? { destino: dto.destino } : {}),
        ...(dto.paradas !== undefined ? { paradas: dto.paradas } : {}),
        ...(dto.distanciaKm !== undefined ? { distanciaKm: dto.distanciaKm } : {}),
        ...(dto.duracionEstimadaHoras !== undefined ? { duracionEstimadaH: dto.duracionEstimadaHoras } : {}),
        ...(dto.esNocturno !== undefined ? { esNocturno: dto.esNocturno } : {}),
        ...(dto.activa !== undefined ? { activa: dto.activa } : {}),
      },
    });

    return this.mapearDto(actualizada);
  }

  async desactivar(id: string): Promise<RutaDto> {
    await this.obtenerPorId(id);
    const actualizada = await this.prisma.ruta.update({
      where: { id },
      data: { activa: false },
    });
    return this.mapearDto(actualizada);
  }

  async eliminar(id: string): Promise<{ mensaje: string; ruta?: RutaDto }> {
    const r = await this.prisma.ruta.findUnique({
      where: { id },
      include: { _count: { select: { turnos: true } } },
    });
    if (!r) {
      throw new NotFoundException('Ruta no encontrada.');
    }

    if (r._count.turnos > 0) {
      const actualizada = await this.prisma.ruta.update({
        where: { id },
        data: { activa: false },
      });
      return {
        mensaje: 'La ruta tiene turnos/historial asociado, por lo que ha sido desactivada en lugar de eliminarse.',
        ruta: this.mapearDto(actualizada),
      };
    }

    await this.prisma.ruta.delete({ where: { id } });
    return { mensaje: 'Ruta eliminada correctamente.' };
  }
}
