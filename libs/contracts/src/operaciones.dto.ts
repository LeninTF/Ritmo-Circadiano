/** GET /operaciones/trabajadores: lo minimo para asignar un turno, sin correo ni nombre (§6). */
export interface TrabajadorResumenDto {
  id: string;
  codigoParticipante: string;
  cargo: string | null;
}

export interface RutaDto {
  id: string;
  codigo?: string | null;
  origen: string;
  destino: string;
  paradas?: string | null;
  distanciaKm: number;
  duracionEstimadaHoras: number;
  esNocturno: boolean;
  activa: boolean;
  creadoEn?: string;
  actualizadoEn?: string;
}

export interface CrearRutaDto {
  codigo?: string;
  origen: string;
  destino: string;
  paradas?: string;
  distanciaKm: number;
  duracionEstimadaHoras: number;
  esNocturno?: boolean;
}

export interface ActualizarRutaDto {
  codigo?: string;
  origen?: string;
  destino?: string;
  paradas?: string;
  distanciaKm?: number;
  duracionEstimadaHoras?: number;
  esNocturno?: boolean;
  activa?: boolean;
}


export interface TurnoDto {
  id: string;
  idUsuario: string;
  idRuta: string;
  fecha: string;
  inicioProgramado: string;
  finProgramado: string;
  horasConduccion: number;
  esNocturno: boolean;
  estadoConfirmacion: 'pendiente' | 'confirmado' | 'corregido';
  horaInicioReal?: string | null;
  horaFinReal?: string | null;
  confirmarExceso?: boolean;
  motivoExceso?: string | null;
  ruta?: RutaDto;
  usuario?: {
    id: string;
    nombre: string;
    correo: string;
    cargo?: string;
  };
}

export interface CrearTurnoDto {
  idUsuario: string;
  idRuta: string;
  fecha: string;
  inicioProgramado: string;
  finProgramado: string;
  horasConduccion: number;
  esNocturno: boolean;
  estadoConfirmacion?: 'pendiente' | 'confirmado' | 'corregido';
  horaInicioReal?: string;
  horaFinReal?: string;
  confirmarExceso?: boolean;
  motivoExceso?: string;
}

export interface ActualizarTurnoDto {
  idUsuario?: string;
  idRuta?: string;
  fecha?: string;
  inicioProgramado?: string;
  finProgramado?: string;
  horasConduccion?: number;
  esNocturno?: boolean;
  estadoConfirmacion?: 'pendiente' | 'confirmado' | 'corregido';
  horaInicioReal?: string;
  horaFinReal?: string;
  confirmarExceso?: boolean;
  motivoExceso?: string;
}

export interface EliminarTurnoRespuestaDto {
  mensaje: string;
}

export interface ImportarTurnosRespuestaDto {
  importados: number;
  errores: { linea: number; motivo: string }[];
}
