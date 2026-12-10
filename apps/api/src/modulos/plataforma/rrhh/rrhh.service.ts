import { BadRequestException, Injectable } from '@nestjs/common';
import type { ConstanciaMensualDto } from '@circadiano/contracts';
import { PrismaService } from '../../../prisma/prisma.service';

const DESFASE_LIMA_MS = -5 * 60 * 60 * 1000;

/** Dia calendario en hora de Lima (AAAA-MM-DD) de un instante UTC. */
function diaLima(instante: Date): string {
  return new Date(instante.getTime() + DESFASE_LIMA_MS).toISOString().slice(0, 10);
}

/**
 * Slice I1 · Constancia mensual para RR. HH. (T16). Solo lectura de conteos;
 * nunca expone color, horas, somnolencia ni notas. Tablas de I5 leidas de forma minima.
 */
@Injectable()
export class RrhhService {
  constructor(private readonly prisma: PrismaService) {}

  async obtenerConstancia(mes: string): Promise<ConstanciaMensualDto> {
    const m = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(mes ?? '');
    if (!m) throw new BadRequestException('mes debe tener formato AAAA-MM.');
    const anio = Number(m[1]);
    const nMes = Number(m[2]);
    const inicio = new Date(Date.UTC(anio, nMes - 1, 1, 5));
    const fin = new Date(Date.UTC(anio, nMes, 1, 5));

    const usuarios = await this.prisma.usuario.findMany({
      where: { rol: 'trabajador', estado: 'activo' },
      select: { id: true, codigoParticipante: true },
      orderBy: { codigoParticipante: 'asc' },
    });
    const aptitudes = await this.prisma.aptitudPresalida.findMany({
      where: { fechaHora: { gte: inicio, lt: fin } },
      select: { idUsuario: true, fechaHora: true },
    });
    const suenos = await this.prisma.registroSueno.findMany({
      where: { fecha: { gte: inicio, lt: fin } },
      select: { idUsuario: true, fecha: true },
    });

    const obligatorios = new Map<string, Set<string>>();
    for (const a of aptitudes) {
      const dias = obligatorios.get(a.idUsuario) ?? new Set<string>();
      dias.add(diaLima(a.fechaHora));
      obligatorios.set(a.idUsuario, dias);
    }
    const voluntarios = new Map<string, Set<string>>();
    for (const s of suenos) {
      const dias = voluntarios.get(s.idUsuario) ?? new Set<string>();
      dias.add(s.fecha.toISOString().slice(0, 10));
      voluntarios.set(s.idUsuario, dias);
    }

    return {
      mes,
      participantes: usuarios.map((u) => ({
        codigo: u.codigoParticipante,
        diasObligatoriosRegistrados: obligatorios.get(u.id)?.size ?? 0,
        diasVoluntariosRegistrados: voluntarios.get(u.id)?.size ?? 0,
        diasATiempo: null,
      })),
    };
  }
}
