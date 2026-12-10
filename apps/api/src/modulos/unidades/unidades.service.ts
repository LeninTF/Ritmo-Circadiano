import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import type { Paginado, UnidadDto } from '@circadiano/contracts';
import { PrismaService } from '../../prisma/prisma.service';
import type { CrearUnidadDto } from './dto/crear-unidad.dto';
import type { ActualizarUnidadDto } from './dto/actualizar-unidad.dto';

@Injectable()
export class UnidadesService {
  constructor(private readonly prisma: PrismaService) {}

  async listar(pagina = 1, tamanoPagina = 50, estado?: string): Promise<Paginado<UnidadDto>> {
    const skip = (pagina - 1) * tamanoPagina;
    const where = estado ? { estado: estado as any } : {};

    const [total, items] = await Promise.all([
      this.prisma.unidad.count({ where }),
      this.prisma.unidad.findMany({
        where,
        skip,
        take: tamanoPagina,
        orderBy: { creadoEn: 'desc' },
      }),
    ]);

    const unidadesDto: UnidadDto[] = items.map((u) => ({
      id: u.id,
      codigo: u.codigo,
      placa: u.placa,
      capacidad: u.capacidad,
      estado: u.estado as any,
      creadoEn: u.creadoEn.toISOString(),
      actualizadoEn: u.actualizadoEn.toISOString(),
    }));

    return {
      datos: unidadesDto,
      total,
      pagina,
      tamanoPagina,
    };
  }

  async obtenerPorId(id: string): Promise<UnidadDto> {
    const u = await this.prisma.unidad.findUnique({ where: { id } });
    if (!u) {
      throw new NotFoundException('Unidad no encontrada.');
    }
    return {
      id: u.id,
      codigo: u.codigo,
      placa: u.placa,
      capacidad: u.capacidad,
      estado: u.estado as any,
      creadoEn: u.creadoEn.toISOString(),
      actualizadoEn: u.actualizadoEn.toISOString(),
    };
  }

  async crear(dto: CrearUnidadDto): Promise<UnidadDto> {
    const existente = await this.prisma.unidad.findFirst({
      where: {
        OR: [{ codigo: dto.codigo }, { placa: dto.placa }],
      },
    });

    if (existente) {
      if (existente.codigo === dto.codigo) {
        throw new ConflictException('Ya existe una unidad con este código interno.');
      }
      if (existente.placa === dto.placa) {
        throw new ConflictException('Ya existe una unidad con esta placa.');
      }
    }

    const u = await this.prisma.unidad.create({
      data: {
        codigo: dto.codigo,
        placa: dto.placa,
        capacidad: dto.capacidad,
        estado: dto.estado ?? 'operativa',
      },
    });

    return {
      id: u.id,
      codigo: u.codigo,
      placa: u.placa,
      capacidad: u.capacidad,
      estado: u.estado as any,
      creadoEn: u.creadoEn.toISOString(),
      actualizadoEn: u.actualizadoEn.toISOString(),
    };
  }

  async actualizar(id: string, dto: ActualizarUnidadDto): Promise<UnidadDto> {
    await this.obtenerPorId(id);

    if (dto.codigo || dto.placa) {
      const duplicado = await this.prisma.unidad.findFirst({
        where: {
          AND: [
            { id: { not: id } },
            {
              OR: [
                ...(dto.codigo ? [{ codigo: dto.codigo }] : []),
                ...(dto.placa ? [{ placa: dto.placa }] : []),
              ],
            },
          ],
        },
      });

      if (duplicado) {
        if (dto.codigo && duplicado.codigo === dto.codigo) {
          throw new ConflictException('Ya existe otra unidad con este código interno.');
        }
        if (dto.placa && duplicado.placa === dto.placa) {
          throw new ConflictException('Ya existe otra unidad con esta placa.');
        }
      }
    }

    const u = await this.prisma.unidad.update({
      where: { id },
      data: {
        ...(dto.codigo ? { codigo: dto.codigo } : {}),
        ...(dto.placa ? { placa: dto.placa } : {}),
        ...(dto.capacidad !== undefined ? { capacidad: dto.capacidad } : {}),
        ...(dto.estado ? { estado: dto.estado } : {}),
      },
    });

    return {
      id: u.id,
      codigo: u.codigo,
      placa: u.placa,
      capacidad: u.capacidad,
      estado: u.estado as any,
      creadoEn: u.creadoEn.toISOString(),
      actualizadoEn: u.actualizadoEn.toISOString(),
    };
  }

  async desactivar(id: string): Promise<UnidadDto> {
    await this.obtenerPorId(id);
    const u = await this.prisma.unidad.update({
      where: { id },
      data: { estado: 'fuera_de_servicio' },
    });

    return {
      id: u.id,
      codigo: u.codigo,
      placa: u.placa,
      capacidad: u.capacidad,
      estado: u.estado as any,
      creadoEn: u.creadoEn.toISOString(),
      actualizadoEn: u.actualizadoEn.toISOString(),
    };
  }
}
