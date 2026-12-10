import type { RegistroOperativoFuente } from '@circadiano/contracts';
import {
  construirEnlaceOperativoWa,
  etiquetarSemaforoOperativo,
  generalizarCuasiIdentificador,
  proyectarEstadoOperativoDespachador,
  proyectarListaGuardiaDespachador,
} from './privacidad';

describe('generalizarCuasiIdentificador (RN10)', () => {
  const filas = [
    ...Array.from({ length: 5 }, (_, i) => ({ codigo: `P0${i + 1}`, area: 'Operaciones' })),
    { codigo: 'P06', area: 'Finanzas' },
    { codigo: 'P07', area: 'Finanzas' },
  ];

  it('conserva los valores con >= k participantes y reemplaza los demas', () => {
    const r = generalizarCuasiIdentificador(filas, 'area', 'Otras');
    expect(r.filter((f) => f.area === 'Operaciones')).toHaveLength(5);
    expect(r.filter((f) => f.area === 'Otras').map((f) => f.codigo)).toEqual(['P06', 'P07']);
  });

  it('no modifica las filas de entrada y respeta k personalizado', () => {
    const r = generalizarCuasiIdentificador(filas, 'area', 'Otras', 2);
    expect(r.every((f) => f.area !== 'Otras')).toBe(true);
    expect(filas[5].area).toBe('Finanzas');
  });
});

describe('proyeccion operativa para despachador (T02 / SC-07 / RN10)', () => {
  it('elimina campos clinicos y PII aunque vengan en el objeto fuente', () => {
    const entrada = {
      idUsuario: 'u-1',
      codigo: 'P01',
      color: 'rojo',
      compartido: true,
      enGuardiaReten: false,
      telefonoOperativo: '+51 999-888-777',
      horasSueno24h: 3.5,
      somnolencia: 5,
      kss: 8,
      epworth: 14,
      cafeina: 250,
      notas: 'insomnio',
      diagnostico: 'apnea',
      correo: 'p01@ejemplo.pe',
    } as unknown as RegistroOperativoFuente;

    const salida = proyectarEstadoOperativoDespachador(entrada);
    expect(salida).toEqual({
      idUsuario: 'u-1',
      codigo: 'P01',
      registroDelDia: 'Sí',
      color: 'rojo',
      semaforoAptitud: 'Rojo',
      enlaceOperativo: 'https://wa.me/51999888777',
    });
    expect(JSON.stringify(salida)).not.toMatch(/horasSueno|somnolencia|kss|epworth|cafeina|notas|diagnostico|correo/);
  });

  it('muestra el color aunque compartido=false (PROPUESTO · D-06: compartido forzado a true)', () => {
    const salida = proyectarEstadoOperativoDespachador({
      idUsuario: 'u-2',
      codigo: 'P02',
      color: 'rojo',
      compartido: false,
      enGuardiaReten: false,
    });
    expect(salida.registroDelDia).toBe('Sí');
    expect(salida.color).toBe('rojo');
    expect(salida.semaforoAptitud).toBe('Rojo');
  });

  it('sin registro del dia: registroDelDia=No y color null', () => {
    const salida = proyectarEstadoOperativoDespachador({
      idUsuario: 'u-4',
      codigo: 'P04',
      color: null,
      compartido: false,
      enGuardiaReten: false,
    });
    expect(salida.registroDelDia).toBe('No');
    expect(salida.color).toBeNull();
  });

  it('construye enlace wa.me sin parametros clinicos y proyecta lista de guardia', () => {
    expect(construirEnlaceOperativoWa('+51 987 654 321')).toBe('https://wa.me/51987654321');
    expect(construirEnlaceOperativoWa('123')).toBe('');
    expect(etiquetarSemaforoOperativo('ambar')).toBe('Ámbar');

    const guardia = proyectarListaGuardiaDespachador([
      { idUsuario: 'u-3', codigo: 'P03', color: null, compartido: false, enGuardiaReten: true, disponibleReten: true, telefonoOperativo: '51900111222' },
      { idUsuario: 'u-1', codigo: 'P01', color: 'verde', compartido: true, enGuardiaReten: false },
      { idUsuario: 'u-2', codigo: 'P02', color: null, compartido: false, enGuardiaReten: true, disponibleReten: false },
    ]);
    expect(guardia).toEqual([
      { idUsuario: 'u-2', codigo: 'P02', disponible: false, enlaceOperativo: '' },
      { idUsuario: 'u-3', codigo: 'P03', disponible: true, enlaceOperativo: 'https://wa.me/51900111222' },
    ]);
  });
});

