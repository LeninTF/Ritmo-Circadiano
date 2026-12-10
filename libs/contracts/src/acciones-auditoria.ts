/** Acciones de audit_log de reasignacion (Fase H, T08). La columna accion es VARCHAR(60) libre. */
export const ACCIONES_AUDITORIA_REASIGNACION = [
  'reasignacion_propuesta',
  'reasignacion_aprobada',
  'reasignacion_rechazada',
  'reasignacion_por_reten',
] as const;

export type AccionAuditoriaReasignacion = (typeof ACCIONES_AUDITORIA_REASIGNACION)[number];
