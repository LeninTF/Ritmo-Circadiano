/** T13 (PROPUESTO · SC-11): ausencias del trabajador. Solo tipo y fechas; sin diagnostico ni observacion. */
export const TIPOS_AUSENCIA = ['vacaciones', 'licencia', 'descanso_medico'] as const;
export type TipoAusencia = (typeof TIPOS_AUSENCIA)[number];

export interface CrearAusenciaDto {
  idUsuario: string;
  tipo: TipoAusencia;
  /** AAAA-MM-DD */
  desde: string;
  /** AAAA-MM-DD, mayor o igual que desde */
  hasta: string;
}

export interface AusenciaDto {
  id: string;
  codigoParticipante: string;
  tipo: TipoAusencia;
  desde: string;
  hasta: string;
}
