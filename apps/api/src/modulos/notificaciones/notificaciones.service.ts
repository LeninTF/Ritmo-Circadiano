import { Inject, Injectable, Logger, NotFoundException, Optional, ServiceUnavailableException } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { OnEvent } from '@nestjs/event-emitter';
import * as webPush from 'web-push';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import {
  EVENTO_PLAN_GENERADO,
  EncolarNotificacionDto,
  NotificacionRespuestaDto,
  TIPO_RECORDATORIO_APTITUD,
  type PlanGeneradoEvento,
} from '@circadiano/contracts';
import { COBERTURA_SALIDAS_PORT, type CoberturaSalidasPort } from './cobertura-salidas.port';

const CLAVE_PARAMETRO_ALERTA_SALIDA = 'alerta_salida_incompleta_horas';
const HORAS_ALERTA_SALIDA_POR_DEFECTO = 2;
import {
  RECORDATORIOS_APTITUD_PORT,
  type RecordatoriosAptitudPort,
} from './recordatorios-aptitud.port';
import {
  RELEVO_CONDUCCION_PORT,
  RelevoConduccionNoDisponibleAdapter,
  type RelevoConduccionPort,
} from './relevo-conduccion.port';

const LIMITE_CONDUCCION_DIURNA_H = 5;
const LIMITE_CONDUCCION_NOCTURNA_H = 4;
const MINUTOS_ANTICIPACION_RELEVO = 15;
const MS_POR_MINUTO = 60_000;

@Injectable()
export class NotificacionesService {
  private readonly logger = new Logger(NotificacionesService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
    @Inject(COBERTURA_SALIDAS_PORT) private readonly coberturaSalidas: CoberturaSalidasPort = {
      consultarSalidasIncompletas: async () => [],
      obtenerJefesOperacionesActivos: async () => [],
    },
    @Optional()
    @Inject(RECORDATORIOS_APTITUD_PORT)
    private readonly recordatoriosAptitud?: RecordatoriosAptitudPort,
    @Optional()
    @Inject(RELEVO_CONDUCCION_PORT)
    private readonly relevoConduccion: RelevoConduccionPort = new RelevoConduccionNoDisponibleAdapter(),
  ) {
    const publicKey = this.configService.get<string>('VAPID_PUBLIC_KEY');
    const privateKey = this.configService.get<string>('VAPID_PRIVATE_KEY');
    if (publicKey && privateKey) {
      webPush.setVapidDetails(
        'mailto:soporte@transantecueva.pe',
        publicKey,
        privateKey,
      );
    }
  }

  async evaluarAvisosRelevo(ahora = new Date()): Promise<void> {
    const tramos = await this.relevoConduccion.listarTramosActivos(ahora);
    for (const tramo of tramos) {
      const limiteMinutos = (tramo.esNocturno ? LIMITE_CONDUCCION_NOCTURNA_H : LIMITE_CONDUCCION_DIURNA_H) * 60;
      const minutosTranscurridos = (ahora.getTime() - tramo.inicioConduccionContinua.getTime()) / MS_POR_MINUTO;
      if (minutosTranscurridos < limiteMinutos - MINUTOS_ANTICIPACION_RELEVO || minutosTranscurridos >= limiteMinutos) continue;

      const destinatarios = [...new Set([tramo.idPiloto, tramo.idCopiloto].filter((id): id is string => Boolean(id)))];
      for (const idUsuario of destinatarios) {
        const claveIdempotencia = `aviso_relevo:${tramo.idTramo}:${idUsuario}`;
        try {
          await this.prisma.notificacion.create({
            data: {
              id_usuario: idUsuario,
              id_turno: tramo.idSalida,
              tipo: 'aviso_relevo',
              programada_para: ahora,
              estado: 'pendiente',
              abierta: false,
              clave_idempotencia: claveIdempotencia,
            },
          });
        } catch (error: unknown) {
          if (!this.esDuplicado(error)) throw error;
        }
      }
    }
  }

  private async obtenerHorasAnticipacionAlerta(): Promise<number> {
    const guardado = await this.prisma.parametroSistema.findUnique({
      where: { clave: CLAVE_PARAMETRO_ALERTA_SALIDA },
      select: { valor: true },
    });
    const configurado = Number(guardado?.valor);
    return Number.isFinite(configurado) && configurado > 0
      ? configurado
      : HORAS_ALERTA_SALIDA_POR_DEFECTO;
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async evaluarCoberturaSalidas(): Promise<void> {
    const horas = await this.obtenerHorasAnticipacionAlerta();
    const ahora = new Date();
    const limite = new Date(ahora.getTime() + horas * 3_600_000);
    const [salidas, jefes] = await Promise.all([
      this.coberturaSalidas.consultarSalidasIncompletas(ahora, limite),
      this.coberturaSalidas.obtenerJefesOperacionesActivos(),
    ]);
    const destinatarios = [...new Set(jefes.map((jefe) => jefe.idUsuario))];

    for (const salida of salidas) {
      if (salida.completa || salida.inicioProgramado < ahora || salida.inicioProgramado > limite) continue;
      for (const idUsuario of destinatarios) {
        const claveIdempotencia = `alerta_salida_incompleta:${salida.id}:${idUsuario}`;
        await this.prisma.notificacion.upsert({
          where: { clave_idempotencia: claveIdempotencia },
          update: {},
          create: {
            id_usuario: idUsuario,
            tipo: 'alerta_salida_incompleta',
            programada_para: ahora,
            estado: 'pendiente',
            abierta: false,
            clave_idempotencia: claveIdempotencia,
          },
        });
      }
    }
  }

  async consultarAbiertasEnRango(idUsuario: string, desde: Date, hasta: Date) {
    return this.prisma.notificacion.findMany({
      where: {
        id_usuario: idUsuario,
        abierta: true,
        programada_para: { gte: desde, lt: hasta },
      },
      select: { programada_para: true },
    });
  }

  async guardarSuscripcion(dto: {
    id_usuario: string;
    endpoint: string;
    clave_p256dh: string;
    clave_auth: string;
  }): Promise<void> {
    await this.prisma.suscripcionPush.upsert({
      where: { endpoint: dto.endpoint },
      update: {
        id_usuario: dto.id_usuario,
        clave_p256dh: dto.clave_p256dh,
        clave_auth: dto.clave_auth,
      },
      create: {
        id_usuario: dto.id_usuario,
        endpoint: dto.endpoint,
        clave_p256dh: dto.clave_p256dh,
        clave_auth: dto.clave_auth,
      },
    });
  }

  async obtenerClavePublica(): Promise<{ clavePublica: string }> {
    const clavePublica = this.configService.get<string>('VAPID_PUBLIC_KEY');
    // Sin clave no hay push: mejor 503 que suscribir con una clave que el servidor no firma.
    if (!clavePublica) throw new ServiceUnavailableException('Push no configurado');
    return { clavePublica };
  }

  async marcarAbierta(idNotificacion: number, idUsuario: string): Promise<NotificacionRespuestaDto> {
    // Una notificacion ajena o inexistente responde igual: 404.
    const actualizada = await this.prisma.notificacion
      .update({
        where: { id_notificacion: idNotificacion, id_usuario: idUsuario },
        data: { abierta: true },
      })
      .catch(() => {
        throw new NotFoundException('Notificacion no encontrada');
      });
    return {
      id_notificacion: actualizada.id_notificacion,
      id_usuario: actualizada.id_usuario,
      id_plan: actualizada.id_plan,
      id_turno: actualizada.id_turno,
      tipo: actualizada.tipo,
      programada_para: actualizada.programada_para.toISOString(),
      enviada_en: actualizada.enviada_en ? actualizada.enviada_en.toISOString() : null,
      estado: actualizada.estado,
      abierta: actualizada.abierta,
    };
  }

  async encolar(dto: EncolarNotificacionDto): Promise<NotificacionRespuestaDto> {
    const nueva = await this.prisma.notificacion.create({
      data: {
        id_usuario: dto.id_usuario,
        id_plan: dto.id_plan ?? null,
        id_turno: dto.id_turno ?? null,
        tipo: dto.tipo,
        programada_para: new Date(dto.programada_para),
        estado: 'pendiente',
        abierta: false,
      },
    });
    return this.aRespuesta(nueva);
  }

  /**
   * T15 / RN09: genera una única notificación por conductor, salida y tipo.
   * La base de datos decide la carrera entre instancias mediante la clave única.
   */
  @Cron(CronExpression.EVERY_MINUTE)
  async verificarRecordatoriosAptitud(ahora = new Date()): Promise<void> {
    if (!this.recordatoriosAptitud) return;
    const turnos = await this.recordatoriosAptitud.listarTurnosConLimiteVencida(ahora);
    for (const turno of turnos) {
      try {
        await this.prisma.notificacion.create({
          data: {
            id_usuario: turno.idUsuario,
            id_turno: turno.idTurno,
            tipo: TIPO_RECORDATORIO_APTITUD,
            programada_para: ahora,
            estado: 'pendiente',
            abierta: false,
          },
        });
      } catch (error: unknown) {
        if (!this.esDuplicado(error)) throw error;
      }
    }
  }

  private aRespuesta(notificacion: {
    id_notificacion: number;
    id_usuario: string;
    id_plan: string | null;
    id_turno?: string | null;
    tipo: string;
    programada_para: Date;
    enviada_en?: Date | null;
    estado: string;
    abierta: boolean;
  }): NotificacionRespuestaDto {
    return {
      id_notificacion: notificacion.id_notificacion,
      id_usuario: notificacion.id_usuario,
      id_plan: notificacion.id_plan,
      id_turno: notificacion.id_turno ?? null,
      tipo: notificacion.tipo,
      programada_para: notificacion.programada_para.toISOString(),
      enviada_en: notificacion.enviada_en ? notificacion.enviada_en.toISOString() : null,
      estado: notificacion.estado,
      abierta: notificacion.abierta,
    };
  }

  private esDuplicado(error: unknown): boolean {
    return typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002';
  }

  @OnEvent(EVENTO_PLAN_GENERADO)
  async handlePlanGenerado(payload: PlanGeneradoEvento): Promise<void> {
    const ahora = new Date();
    // Al regenerar a mitad del día, los recordatorios ya vencidos no se envían de golpe.
    const futuros = payload.recordatorios.filter((r) => new Date(r.programadaPara) > ahora);

    // Todo o nada: si falla la creación, los pendientes previos del plan siguen vigentes.
    await this.prisma.$transaction([
      this.prisma.notificacion.updateMany({
        where: { id_plan: payload.id_plan, estado: 'pendiente' },
        data: { estado: 'cancelada' },
      }),
      this.prisma.notificacion.createMany({
        data: futuros.map((r) => ({
          id_usuario: payload.id_usuario,
          id_plan: payload.id_plan,
          tipo: r.tipo,
          programada_para: new Date(r.programadaPara),
          estado: 'pendiente',
          abierta: false,
        })),
      }),
    ]);
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async procesarNotificacionesPendientes(): Promise<void> {
    const ahora = new Date();
    await this.evaluarAvisosRelevo(ahora);
    await this.evaluarCoberturaSalidas();
    const pendientes = await this.prisma.notificacion.findMany({
      where: {
        estado: 'pendiente',
        programada_para: { lte: ahora },
      },
      take: 50,
    });

    for (const notif of pendientes) {
      try {
        const suscripciones = await this.prisma.suscripcionPush.findMany({
          where: { id_usuario: notif.id_usuario },
        });

        const esAvisoRelevo = notif.tipo === 'aviso_relevo';
        const esAlertaSalida = notif.tipo === 'alerta_salida_incompleta';
        const payloadPush = JSON.stringify({
          title: esAvisoRelevo
            ? 'Aviso de relevo preventivo'
            : esAlertaSalida
              ? 'Salida incompleta'
              : `CircaRuta (${notif.tipo})`,
          body: esAvisoRelevo
            ? 'Se aproxima el límite de conducción continua. Coordine el relevo de conducción.'
            : esAlertaSalida
              ? 'Una salida próxima requiere completar la asignación de unidad y conductores. Consulte Turnos.'
              : `Es hora de tu recordatorio preventivo: ${notif.tipo}`,
          data: { id_notificacion: notif.id_notificacion, tipo: notif.tipo },
        });

        let enviado = false;
        for (const sub of suscripciones) {
          try {
            await webPush.sendNotification(
              {
                endpoint: sub.endpoint,
                keys: {
                  p256dh: sub.clave_p256dh,
                  auth: sub.clave_auth,
                },
              },
              payloadPush,
            );
            enviado = true;
          } catch (err: unknown) {
            const errorObj = err as { statusCode?: number; message: string };
            if (errorObj.statusCode === 410 || errorObj.statusCode === 404) {
              await this.prisma.suscripcionPush.delete({
                where: { endpoint: sub.endpoint },
              });
            }
            this.logger.error(`Error enviando push a ${sub.endpoint}: ${errorObj.message}`);
          }
        }

        await this.prisma.notificacion.update({
          where: { id_notificacion: notif.id_notificacion },
          data: {
            estado: enviado ? 'enviada' : 'fallida',
            enviada_en: ahora,
          },
        });
      } catch (error: unknown) {
          const errObj = error instanceof Error ? error : new Error('Error desconocido');
        this.logger.error(`Error procesando notificación ${notif.id_notificacion}: ${errObj.message}`);
      }
    }
  }
}
