import type { Request, Response } from 'express';
import type { AuthTokens, SesionAcceso } from '@circadiano/contracts';
import { EXPIRA_REFRESCO_SEGUNDOS } from './auth.service';

export const NOMBRE_COOKIE_REFRESCO = 'circaruta_refresh';

/** Lee una cookie del encabezado sin dependencia extra (solo se necesita una). */
export function leerCookie(encabezado: string | undefined, nombre: string): string | null {
  for (const par of (encabezado ?? '').split(';')) {
    const indice = par.indexOf('=');
    if (indice > 0 && par.slice(0, indice).trim() === nombre) {
      try {
        return decodeURIComponent(par.slice(indice + 1).trim());
      } catch {
        return null;
      }
    }
  }
  return null;
}

const OPCIONES_BASE = {
  httpOnly: true,
  // Secure siempre salvo desarrollo local: localhost se trata como contexto seguro en los navegadores.
  secure: process.env['NODE_ENV'] !== 'development',
  sameSite: 'strict' as const,
  path: '/auth',
};

export function fijarCookieRefresco(res: Response, refreshToken: string): void {
  res.cookie(NOMBRE_COOKIE_REFRESCO, refreshToken, {
    ...OPCIONES_BASE,
    maxAge: EXPIRA_REFRESCO_SEGUNDOS * 1000,
  });
}

export function borrarCookieRefresco(res: Response): void {
  res.clearCookie(NOMBRE_COOKIE_REFRESCO, OPCIONES_BASE);
}

export function leerCookieRefresco(req: Request): string | null {
  return leerCookie(req.headers.cookie, NOMBRE_COOKIE_REFRESCO);
}

/** Pasa el refresco a la cookie y devuelve solo lo que puede ver JavaScript. */
export function separarRefresco(res: Response, tokens: AuthTokens): SesionAcceso {
  fijarCookieRefresco(res, tokens.refreshToken);
  return {
    accessToken: tokens.accessToken,
    expiraEnSegundos: tokens.expiraEnSegundos,
    refrescoExpiraEnSegundos: EXPIRA_REFRESCO_SEGUNDOS,
  };
}
