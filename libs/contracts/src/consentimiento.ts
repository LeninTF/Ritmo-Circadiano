export const MEDIOS_CONSENTIMIENTO = ['app', 'papel'] as const;
export type MedioConsentimiento = (typeof MEDIOS_CONSENTIMIENTO)[number];

/** Clave de parametro_sistema con la version vigente (T09). */
export const CLAVE_CONSENTIMIENTO_VERSION = 'consentimiento_version_vigente';
export const CONSENTIMIENTO_VERSION_DEFECTO = '1.0';

export const MOTIVOS_CONSENTIMIENTO = [
  'sin_consentimiento',
  'revocado',
  'version_desactualizada',
] as const;
export type MotivoConsentimiento = (typeof MOTIVOS_CONSENTIMIENTO)[number];

/**
 * Respuesta de GET /me/consentimiento. Tambien es la forma que I5 guarda en
 * su cache de Dexie para decidir offline si pedir la re-aceptacion.
 */
export interface ConsentimientoEstadoDto {
  versionVigente: string;
  /** Version aceptada y no revocada; null si no hay. */
  versionAceptada: string | null;
  aceptadoEn: string | null;
  vigente: boolean;
  /** null cuando vigente es true. */
  motivo: MotivoConsentimiento | null;
}

export interface AceptarConsentimientoDto {
  /** Debe ser la version vigente. */
  version: string;
  // medio = 'papel' existe en la tabla pero no se activa aqui (PROPUESTO · D-03).
}

/** Cuerpo de details en el 400 consentimiento_requerido. */
export interface ConsentimientoRequeridoDetalleDto {
  motivo: MotivoConsentimiento;
  versionVigente: string;
}
