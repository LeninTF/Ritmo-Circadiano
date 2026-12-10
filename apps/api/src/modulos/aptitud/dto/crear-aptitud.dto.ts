import { IsInt, Min, Max, IsBoolean, IsOptional, IsISO8601 } from 'class-validator';
import type { CrearAptitudRequest } from '@circadiano/contracts';

/**
 * DTO para la autoevaluación de aptitud pre‑salida.
 *
 * `somnolencia` debe estar en la escala 1‑5.
 * `compartido` indica si el trabajador permite compartir la evaluación.
 * `capturadoEn` es el timestamp real del dispositivo (ISO 8601).
 */
export class CrearAptitudDto implements CrearAptitudRequest {
  /**
   * Escala de somnolencia.
   * 1 → muy vigilante
   * 5 → muy somnoliento
   */
  @IsInt()
  @Min(1)
  @Max(5)
  somnolencia!: number;

  /**
   * Consentimiento explícito para compartir la evaluación.
   * Cuando se omite se asume `false`.
   */
  @IsOptional()
  @IsBoolean()
  compartido?: boolean;

  /**
   * Timestamp real del dispositivo al registrar (ISO 8601).
   * Ejemplo: "2026-10-12T14:30:00.000Z"
   */
  @IsISO8601()
  capturadoEn!: string;
}
