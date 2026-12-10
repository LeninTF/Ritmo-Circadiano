import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export const TIPO_RECORDATORIO_APTITUD = 'recordatorio_aptitud' as const;
export type TipoNotificacion =
  | 'luz'
  | 'corte_cafeina'
  | 'relajacion'
  | 'dormir'
  | 'turno'
  | typeof TIPO_RECORDATORIO_APTITUD;

/** Cuerpo de POST /push/suscripciones. El dueño sale del token (RNF04). */
export class CrearSuscripcionPushDto {
  @ApiProperty({ description: 'Endpoint único de Web Push' })
  @IsString()
  @IsNotEmpty()
  endpoint!: string;

  @ApiProperty({ description: 'Clave pública P256DH' })
  @IsString()
  @IsNotEmpty()
  clave_p256dh!: string;

  @ApiProperty({ description: 'Clave de autenticación Auth' })
  @IsString()
  @IsNotEmpty()
  clave_auth!: string;
}

export const TIPOS_NOTIFICACION = ['luz', 'corte_cafeina', 'relajacion', 'dormir', 'turno', 'alerta_salida_incompleta'] as const;
export type TipoNotificacion = (typeof TIPOS_NOTIFICACION)[number];

export class EncolarNotificacionDto {
  @ApiProperty({ description: 'ID del usuario destinatario' })
  @IsString()
  @IsNotEmpty()
  id_usuario!: string;

  @ApiPropertyOptional({ description: 'ID opcional del plan circadiano asociado' })
  @IsOptional()
  @IsString()
  id_plan?: string;

  @ApiProperty({ description: 'Tipo operativo de notificación', enum: TIPOS_NOTIFICACION })
  @IsString()
  @IsNotEmpty()
  tipo!: TipoNotificacion | string;

  @ApiPropertyOptional({ description: 'Referencia de entidad asociada, como una salida' })
  @IsOptional()
  @IsString()
  referencia_entidad?: string;

  @ApiPropertyOptional({ description: 'Clave única para evitar notificaciones duplicadas' })
  @IsOptional()
  @IsString()
  clave_idempotencia?: string;
  @ApiPropertyOptional({ description: 'ID opcional del turno/salida asociado' })
  @IsOptional()
  @IsString()
  id_turno?: string;

  @ApiProperty({ description: 'Tipo de notificación operativa o preventiva' })
  @IsString()
  @IsNotEmpty()
  tipo!: TipoNotificacion | string;

  @ApiProperty({ description: 'Fecha y hora programada en formato ISO string' })
  @IsString()
  @IsNotEmpty()
  programada_para!: string;
}

export class NotificacionRespuestaDto {
  @ApiProperty({ description: 'ID de la notificación' })
  id_notificacion!: number;

  @ApiProperty({ description: 'ID del usuario' })
  id_usuario!: string;

  @ApiPropertyOptional({ description: 'ID del plan' })
  id_plan?: string | null;

  @ApiPropertyOptional({ description: 'ID del turno/salida asociado' })
  id_turno?: string | null;

  @ApiProperty({ description: 'Tipo de notificación' })
  tipo!: string;

  @ApiProperty({ description: 'Fecha programada' })
  programada_para!: string;

  @ApiPropertyOptional({ description: 'Fecha de envío' })
  enviada_en?: string | null;

  @ApiProperty({ description: 'Estado actual (pendiente, enviada, fallida, cancelada)' })
  estado!: string;

  @ApiProperty({ description: 'Indicador de si fue abierta' })
  abierta!: boolean;
}
