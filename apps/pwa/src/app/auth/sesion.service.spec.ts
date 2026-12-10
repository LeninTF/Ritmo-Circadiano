import { TestBed } from '@angular/core/testing';
import { decodificarJwt, SesionService } from './sesion.service';
import { crearJwtPrueba } from './token-prueba';

describe('SesionService (DV06)', () => {
  const respuesta = () => ({
    accessToken: crearJwtPrueba({ sub: 'u-1', rol: 'trabajador', codigoParticipante: 'P01' }),
    expiraEnSegundos: 3600,
    refrescoExpiraEnSegundos: 86400,
  });

  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('sin marcador no hay sesion', () => {
    const sesion = TestBed.inject(SesionService);
    expect(sesion.estaAutenticada()).toBe(false);
    expect(sesion.rol()).toBeNull();
  });

  it('iniciar expone rol y codigo; el token de acceso solo vive en memoria', () => {
    const datos = respuesta();
    TestBed.inject(SesionService).iniciar(datos);
    const almacenado = JSON.stringify({ ...localStorage });
    expect(almacenado).not.toContain(datos.accessToken);
    expect(almacenado).not.toMatch(/accessToken|refreshToken/);
  });

  it('tras recargar (offline) la sesion sigue, sin token de acceso hasta renovar', () => {
    TestBed.inject(SesionService).iniciar(respuesta());
    TestBed.resetTestingModule();
    const recargada = TestBed.inject(SesionService);
    expect(recargada.estaAutenticada()).toBe(true);
    expect(recargada.rol()).toBe('trabajador');
    expect(recargada.codigoParticipante()).toBe('P01');
    expect(recargada.accessToken()).toBeNull();
    expect(recargada.necesitaRenovar()).toBe(true);
  });

  it('con la cookie de refresco vencida ya no hay sesion', () => {
    const sesion = TestBed.inject(SesionService);
    sesion.iniciar(respuesta(), Date.now() - 86_401_000);
    expect(sesion.estaAutenticada()).toBe(false);
  });

  it('cerrar borra el marcador y el acceso', () => {
    const sesion = TestBed.inject(SesionService);
    sesion.iniciar(respuesta());
    sesion.cerrar();
    expect(sesion.accessToken()).toBeNull();
    expect(localStorage.length).toBe(0);
  });

  it('purga los tokens que guardaban las versiones anteriores', () => {
    localStorage.setItem('gestor-circadiano-sesion', '{"accessToken":"a","refreshToken":"r"}');
    localStorage.setItem('circaruta-sesion', '{"accessToken":"a","refreshToken":"r"}');
    expect(TestBed.inject(SesionService).estaAutenticada()).toBe(false);
    expect(localStorage.length).toBe(0);
  });

  it('un almacenamiento corrupto se ignora', () => {
    localStorage.setItem('circaruta-sesion', '{no es json');
    expect(TestBed.inject(SesionService).estaAutenticada()).toBe(false);
  });

  it('decodificarJwt devuelve null con un token mal formado', () => {
    expect(decodificarJwt('abc')).toBeNull();
    expect(decodificarJwt('a.%%%.c')).toBeNull();
  });
});
