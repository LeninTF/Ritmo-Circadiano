import { Injectable, computed, signal } from '@angular/core';
import type { Rol, SesionAcceso, UsuarioJwtPayload } from '@circadiano/contracts';

const CLAVE_SESION = 'circaruta-sesion';
const CLAVE_SESION_ANTERIOR = 'gestor-circadiano-sesion';

/**
 * DV06: lo unico que se guarda en el dispositivo. No es un secreto ni sirve para llamar a la API:
 * solo recuerda quien es y hasta cuando vale la cookie HttpOnly de refresco, para que la PWA
 * abra sin red (RNF03).
 */
interface MarcadorSesion {
  rol: Rol;
  codigoParticipante: string;
  vigenteHastaMs: number;
}

type PayloadJwt = Partial<UsuarioJwtPayload> & { exp?: number };

/** Lee el payload sin verificar la firma: solo sirve para la interfaz, el servidor decide. */
export function decodificarJwt(token: string): PayloadJwt | null {
  try {
    const cuerpo = token.split('.')[1];
    if (!cuerpo) return null;
    const base64 = cuerpo.replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as PayloadJwt;
  } catch {
    return null;
  }
}

/**
 * DV06: el token de acceso vive solo en memoria y el de refresco en una cookie HttpOnly que
 * JavaScript no puede leer. En el almacenamiento local queda un marcador sin secretos para que
 * la sesion sobreviva a una recarga sin conexion; el acceso se pide con la cookie al volver la red.
 */
@Injectable({ providedIn: 'root' })
export class SesionService {
  private readonly acceso = signal<string | null>(null);
  private readonly marcador = signal<MarcadorSesion | null>(this.leer());

  readonly accessToken = computed(() => this.acceso());
  readonly rol = computed<Rol | null>(() => this.marcador()?.rol ?? null);
  readonly codigoParticipante = computed(() => this.marcador()?.codigoParticipante ?? null);

  /** Hay sesion mientras la cookie de refresco siga vigente; no exige red. */
  estaAutenticada(ahoraMs = Date.now()): boolean {
    const m = this.marcador();
    return m !== null && m.vigenteHastaMs > ahoraMs;
  }

  /** Hay una sesion recordada pero falta el acceso en memoria (recarga): conviene renovarlo. */
  necesitaRenovar(): boolean {
    return this.estaAutenticada() && this.acceso() === null;
  }

  iniciar(respuesta: SesionAcceso, ahoraMs = Date.now()): void {
    const payload = decodificarJwt(respuesta.accessToken);
    const nuevo: MarcadorSesion = {
      rol: payload?.rol ?? this.marcador()?.rol ?? 'trabajador',
      codigoParticipante: payload?.codigoParticipante ?? this.marcador()?.codigoParticipante ?? '',
      vigenteHastaMs: ahoraMs + respuesta.refrescoExpiraEnSegundos * 1000,
    };
    this.acceso.set(respuesta.accessToken);
    this.marcador.set(nuevo);
    this.escribir(nuevo);
  }

  cerrar(): void {
    this.acceso.set(null);
    this.marcador.set(null);
    this.escribir(null);
  }

  private leer(): MarcadorSesion | null {
    try {
      // Versiones anteriores guardaban los tokens aqui: se purgan y se pide ingresar de nuevo.
      localStorage.removeItem(CLAVE_SESION_ANTERIOR);
      const crudo = localStorage.getItem(CLAVE_SESION);
      if (!crudo) return null;
      const datos = JSON.parse(crudo) as Partial<MarcadorSesion> & { accessToken?: unknown };
      if ('accessToken' in datos) {
        localStorage.removeItem(CLAVE_SESION);
        return null;
      }
      return typeof datos.rol === 'string' &&
        typeof datos.codigoParticipante === 'string' &&
        typeof datos.vigenteHastaMs === 'number'
        ? { rol: datos.rol, codigoParticipante: datos.codigoParticipante, vigenteHastaMs: datos.vigenteHastaMs }
        : null;
    } catch {
      return null;
    }
  }

  private escribir(marcador: MarcadorSesion | null): void {
    try {
      if (marcador) localStorage.setItem(CLAVE_SESION, JSON.stringify(marcador));
      else localStorage.removeItem(CLAVE_SESION);
    } catch {
      // Sin almacenamiento local la sesion dura lo que dure la pestana.
    }
  }
}
