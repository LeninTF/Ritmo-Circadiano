import type { Rol } from './rol';

/** Nunca incluye correo ni hash_clave (CLAUDE.md §6). */
export interface UsuarioDto {
  id: string;
  codigoParticipante: string;
  rol: Rol;
  idArea: string;
  cargo: string | null;
  consentimiento: boolean;
  semividaH: number;
  fuma: boolean;
}

export const ESTADOS_USUARIO = ['activo', 'retirado'] as const;
export type EstadoUsuario = (typeof ESTADOS_USUARIO)[number];

/** Vista del administrador: sin correo ni datos de salud. */
export interface UsuarioAdminDto {
  id: string;
  codigoParticipante: string;
  rol: Rol;
  estado: EstadoUsuario;
  idArea: string;
  cargo: string | null;
}

export interface ActualizarUsuarioAdminDto {
  rol?: Rol;
  estado?: EstadoUsuario;
  idArea?: string;
  cargo?: string;
}

export interface RegistroDto {
  correo: string;
  clave: string;
  idArea: string;
  cargo?: string;
  rangoEdad?: string;
  sexo?: string;
  consentimiento: boolean;
}

export interface LoginDto {
  correo: string;
  clave: string;
}

/**
 * Respuesta publica de login y refresh (DV06): el token de refresco viaja solo en la cookie
 * HttpOnly `circaruta_refresh`, nunca en el cuerpo. El de acceso vive en memoria del cliente.
 */
export interface SesionAcceso {
  accessToken: string;
  expiraEnSegundos: number;
  /** Segundos de vida de la cookie de refresco: la PWA lo usa para el marcador sin conexion. */
  refrescoExpiraEnSegundos: number;
}

/** Tokens que emite el servicio de auth; el controlador separa el refresco hacia la cookie. */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiraEnSegundos: number;
}

export interface UsuarioJwtPayload {
  sub: string;
  rol: Rol;
  codigoParticipante: string;
}

/** Area de la empresa para el formulario de registro (Tabla 5). */
export interface AreaDto {
  id: string;
  nombre: string;
}
