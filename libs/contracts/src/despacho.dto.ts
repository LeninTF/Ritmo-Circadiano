import type { ColorSemaforo } from './semaforo';

export type IndicadorRegistroDia = 'Sí' | 'No';
export type EtiquetaSemaforoOperativo = 'Verde' | 'Ámbar' | 'Rojo';

/** Integrante de guardia (reten) visible al despachador sin datos clinicos (T02 / SC-07). */
export interface GuardiaRetenDto {
  idUsuario: string;
  codigo: string;
  disponible: boolean;
  enlaceOperativo: string;
}

/**
 * Vista operativa permitida al despachador (T02 / SC-07 / RN10 / RN11).
 * Prohibido incluir horasSueno, somnolencia, kss, epworth, cafeina, notas o diagnosticos.
 */
export interface EstadoOperativoTrabajadorDto {
  idUsuario: string;
  codigo: string;
  registroDelDia: IndicadorRegistroDia;
  color: ColorSemaforo | null;
  semaforoAptitud: EtiquetaSemaforoOperativo | null;
  enlaceOperativo: string;
  idTurno?: string;
}

/** Respuesta de GET /despacho/estado-operativo para el despachador. */
export interface ConsultarEstadoOperativoResponse {
  fecha: string;
  trabajadores: EstadoOperativoTrabajadorDto[];
  listaGuardia: GuardiaRetenDto[];
}

/**
 * PROPUESTO · D-07: el jefe solo ve un motivo generico. No hay texto libre porque podria
 * revelar datos de salud (RN10/RN11).
 */
export const MOTIVO_REASIGNACION_GENERICO = 'no_disponible' as const;
export type MotivoReasignacion = typeof MOTIVO_REASIGNACION_GENERICO;

/** Solicitud de POST /despacho/reasignaciones para proponer cobertura con reten (RN12 / SC-07). */
export interface ProponerReasignacionDto {
  idTrabajadorOriginal: string;
  idTrabajadorReten: string;
  idTurno: string;
  motivo: MotivoReasignacion;
}

/** Respuesta de una propuesta de reasignacion operativa auditada en audit_log. */
export interface PropuestaReasignacionDto {
  idPropuesta: string;
  idTrabajadorOriginal: string;
  idTrabajadorReten: string;
  idTurno: string;
  motivo: MotivoReasignacion;
  estado: 'propuesta';
  creadaEn: string;
}

/** Dato crudo de entrada que I1 recibe via puerto DIP sin acoplarse a tablas de I2 o I5. */
export interface RegistroOperativoFuente {
  idUsuario: string;
  codigo: string;
  color: ColorSemaforo | null;
  compartido: boolean;
  enGuardiaReten: boolean;
  disponibleReten?: boolean;
  idTurno?: string;
  telefonoOperativo?: string | null;
}

export const PROVEEDOR_ESTADO_OPERATIVO = 'PROVEEDOR_ESTADO_OPERATIVO';

/** Puerto DIP consumido por I1 para consultar estado operativo/reten sin tocar tablas ajenas. */
export interface ProveedorEstadoOperativo {
  obtenerFuentesOperativas(fecha: string, codigo?: string): Promise<RegistroOperativoFuente[]>;
}
