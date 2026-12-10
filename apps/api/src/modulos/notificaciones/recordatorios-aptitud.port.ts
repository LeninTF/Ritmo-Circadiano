export const RECORDATORIOS_APTITUD_PORT = Symbol('RECORDATORIOS_APTITUD_PORT');

export interface TurnoParaRecordatorioAptitud {
  idTurno: string;
  idUsuario: string;
  inicioProgramado: Date;
  horaLimite: Date;
}

export interface RecordatoriosAptitudPort {
  listarTurnosConLimiteVencida(ahora: Date): Promise<TurnoParaRecordatorioAptitud[]>;
}
