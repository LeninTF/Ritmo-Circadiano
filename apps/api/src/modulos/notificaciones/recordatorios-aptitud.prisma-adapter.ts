import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import type {
  RecordatoriosAptitudPort,
  TurnoParaRecordatorioAptitud,
} from './recordatorios-aptitud.port';

const SESENTA_MINUTOS_MS = 60 * 60 * 1000;
const VENTANA_TURNOS_MS = 24 * 60 * 60 * 1000;

interface TurnoSeleccionado {
  id: string;
  idUsuario: string;
  inicioProgramado: Date | string;
}

interface AptitudSeleccionada {
  idTurno: string;
}

/** Adaptador de solo lectura: no expone modelos Prisma al contrato de notificaciones. */
@Injectable()
export class RecordatoriosAptitudPrismaAdapter implements RecordatoriosAptitudPort {
  constructor(private readonly prisma: PrismaService) {}

  async listarTurnosConLimiteVencida(
    ahora: Date,
  ): Promise<TurnoParaRecordatorioAptitud[]> {
    const turnos: TurnoSeleccionado[] = await this.prisma.turnoLaboral.findMany({
      where: {
        inicioProgramado: {
          gte: ahora,
          lte: new Date(ahora.getTime() + VENTANA_TURNOS_MS),
        },
      },
      select: {
        id: true,
        idUsuario: true,
        inicioProgramado: true,
      },
      orderBy: { inicioProgramado: 'asc' },
    });

    if (turnos.length === 0) return [];

    const aptitudes: AptitudSeleccionada[] =
      await this.prisma.aptitudPresalida.findMany({
        where: {
          idTurno: { in: turnos.map((turno: TurnoSeleccionado) => turno.id) },
          fechaHora: { lte: ahora },
        },
        select: { idTurno: true, fechaHora: true },
      });

    const registradas = new Set<string>(
      aptitudes.map((aptitud: AptitudSeleccionada) => aptitud.idTurno),
    );

    return turnos
      .map((turno: TurnoSeleccionado): TurnoParaRecordatorioAptitud => {
        const inicioProgramado = new Date(turno.inicioProgramado);
        return {
          idTurno: turno.id,
          idUsuario: turno.idUsuario,
          inicioProgramado,
          horaLimite: new Date(inicioProgramado.getTime() - SESENTA_MINUTOS_MS),
        };
      })
      .filter(
        (item: TurnoParaRecordatorioAptitud) =>
          item.horaLimite <= ahora && !registradas.has(item.idTurno),
      );
  }
}
