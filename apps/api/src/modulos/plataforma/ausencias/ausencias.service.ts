import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { AusenciaDto, CrearAusenciaDto } from '@circadiano/contracts';
import { PrismaService } from '../../../prisma/prisma.service';

const SELECCION = {
  id: true,
  tipo: true,
  desde: true,
  hasta: true,
  usuario: { select: { codigoParticipante: true } },
} as const;

type Fila = {
  id: string;
  tipo: AusenciaDto['tipo'];
  desde: Date;
  hasta: Date;
  usuario: { codigoParticipante: string };
};

const dia = (fecha: Date): string => fecha.toISOString().slice(0, 10);

function aDto(fila: Fila): AusenciaDto {
  return {
    id: fila.id,
    codigoParticipante: fila.usuario.codigoParticipante,
    tipo: fila.tipo,
    desde: dia(fila.desde),
    hasta: dia(fila.hasta),
  };
}

@Injectable()
export class AusenciasService {
  constructor(private readonly prisma: PrismaService) {}

  async listar(): Promise<AusenciaDto[]> {
    const filas = await this.prisma.ausencia.findMany({
      select: SELECCION,
      orderBy: { desde: 'desc' },
    });
    return filas.map(aDto);
  }

  async crear(dto: CrearAusenciaDto, idAdministrador: string): Promise<AusenciaDto> {
    if (dto.hasta < dto.desde) {
      throw new BadRequestException('La fecha "hasta" no puede ser anterior a "desde".');
    }
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: dto.idUsuario },
      select: { id: true },
    });
    if (!usuario) throw new NotFoundException('Usuario no encontrado.');
    const fila = await this.prisma.ausencia.create({
      data: {
        idUsuario: dto.idUsuario,
        tipo: dto.tipo,
        desde: new Date(dto.desde),
        hasta: new Date(dto.hasta),
        registradoPor: idAdministrador,
      },
      select: SELECCION,
    });
    return aDto(fila);
  }

  async eliminar(id: string): Promise<void> {
    const { count } = await this.prisma.ausencia.deleteMany({ where: { id } });
    if (count === 0) throw new NotFoundException('Ausencia no encontrada.');
  }
}
