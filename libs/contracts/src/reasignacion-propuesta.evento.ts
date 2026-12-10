import type { MotivoReasignacion } from './despacho.dto';

export const REASIGNACION_PROPUESTA = 'ReasignacionPropuesta';

/**
 * I1 lo emite al proponer una reasignacion operativa (RN12 / SC-07).
 * Permite a I2 reaccionar sin que I1 acople tablas ni logica interna de turnos o reten.
 */
export interface ReasignacionPropuestaEvento {
  idPropuesta: string;
  idDespachador: string;
  idTrabajadorOriginal: string;
  idTrabajadorReten: string;
  idTurno: string;
  motivo: MotivoReasignacion;
  creadaEn: string;
}
