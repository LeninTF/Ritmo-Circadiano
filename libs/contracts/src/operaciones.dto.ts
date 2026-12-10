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
export type EstadoSalida = 'programada' | 'en_curso' | 'completada' | 'cancelada';
export type RolConductorSalida = 'piloto' | 'copiloto';

export interface AsignacionSalidaDto {
  id: string;
  idSalida: string;
  idUsuario: string;
  rol: RolConductorSalida;
  usuario?: {
    id: string;
    codigoParticipante: string;
    cargo?: string | null;
  };
  creadoEn?: string;
  actualizadoEn?: string;
}

export interface SalidaDto {
  id: string;
  idRuta: string;
  idUnidad: string;
  fechaProgramada: string;
  inicioProgramado: string;
  finProgramado: string;
  estado: EstadoSalida;
  completa: boolean;
  ruta?: RutaDto;
  unidad?: any;
  asignaciones?: AsignacionSalidaDto[];
  creadoEn?: string;
  actualizadoEn?: string;
}

export interface CrearSalidaDto {
  idRuta: string;
  idUnidad: string;
  fechaProgramada: string;
  inicioProgramado: string;
  finProgramado: string;
  estado?: EstadoSalida;
}

export interface AsignarSalidaDto {
  idUsuarioPiloto: string;
  idUsuarioCopiloto: string;
}
export const ALERTA_AVISO_RELEVO = 'AlertaAvisoRelevo';

export interface AvisoRelevoEvento {
  idSalida: string;
  idPiloto: string;
  idCopiloto: string;
  horasConduccionActuales: number;
  minutosRestantes: number;
  esNocturno: boolean;
}

export interface RetenDto {
  id: string;
  fecha: string;
  idUsuario: string;
  prioridad: number;
  usuario?: {
    id: string;
    codigoParticipante: string;
    cargo?: string | null;
  };
  creadoEn?: string;
  actualizadoEn?: string;
}

export interface CrearRetenDto {
  fecha: string;
  idUsuario: string;
  prioridad?: number;
}

export type EstadoReasignacion = 'propuesta' | 'aprobada' | 'rechazada' | 'por_reten';

export interface ReasignacionDto {
  id: string;
  idSalida: string;
  idUsuarioSaliente: string;
  rol: RolConductorSalida;
  idUsuarioPropuesto?: string | null;
  idUsuarioAsignado?: string | null;
  estado: EstadoReasignacion;
  plazoRespuesta: string;
  idUsuarioPropuso: string;
  idUsuarioResolvio?: string | null;
  creadoEn?: string;
  actualizadoEn?: string;
}

export interface CrearReasignacionDto {
  idSalida: string;
  idUsuarioSaliente: string;
  rol: RolConductorSalida;
  idUsuarioPropuesto?: string;
}

export interface ResolverReasignacionDto {
  accion: 'aprobar' | 'rechazar';
}


