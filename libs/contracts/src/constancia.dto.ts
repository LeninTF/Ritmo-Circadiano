/**
 * Constancia de participacion para RR. HH. (T16 / SC-11, PROPUESTO · D-11).
 * Solo conteos por codigo_participante: sin colores, horas de sueno ni notas (RN10/RN11).
 */
export interface ConstanciaParticipanteDto {
  codigo: string;
  /** Dias distintos con aptitud pre-salida registrada (obligatorio). */
  diasObligatoriosRegistrados: number;
  /** Dias distintos con registro de sueno (voluntario). */
  diasVoluntariosRegistrados: number;
  /** Punto de integracion con T14 (I5): aun no calculado. */
  diasATiempo: number | null;
}

export interface ConstanciaMensualDto {
  /** Mes en formato AAAA-MM (hora de Lima). */
  mes: string;
  participantes: ConstanciaParticipanteDto[];
}
