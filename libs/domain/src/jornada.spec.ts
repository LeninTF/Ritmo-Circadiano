import {
  detectarTurnoNocturno,
  validarDescansoMinimo,
  validarJornadaRN01,
  verificarAvisoRelevoRN01,
} from './jornada';

describe('validarJornadaRN01 (RN01, ventana movil de 24 h)', () => {
  // Horas de Lima explicitas (-05:00): el resultado no depende del TZ de la maquina.
  const bloque = (inicio: string, horas: number) => ({ inicio, horas });

  it('3 h + 4 h el mismo dia se acepta: 7 h en 24 h, cada bloque dentro de 5 h', () => {
    const r = validarJornadaRN01({
      nuevo: bloque('2026-10-20T14:00:00-05:00', 4),
      previos: [bloque('2026-10-20T07:00:00-05:00', 3)],
    });
    expect(r.horasVentana24h).toBe(7);
    expect(r.superaContinuo).toBe(false);
    expect(r.superaVentana).toBe(false);
  });

  it('el turno nuevo se cuenta una sola vez', () => {
    expect(validarJornadaRN01({ nuevo: bloque('2026-10-20T08:00:00-05:00', 4), previos: [] }).horasVentana24h).toBe(4);
  });

  it('ventana movil entre dos dias: 5 h + 3 h + 3 h en 24 h supera 10 h aunque cada dia calendario no', () => {
    const r = validarJornadaRN01({
      nuevo: bloque('2026-10-21T10:00:00-05:00', 3),
      previos: [bloque('2026-10-20T16:00:00-05:00', 5), bloque('2026-10-21T06:00:00-05:00', 3)],
    });
    expect(r.horasVentana24h).toBe(11);
    expect(r.superaVentana).toBe(true);
  });

  it('turnos a mas de 24 h no se suman', () => {
    const r = validarJornadaRN01({
      nuevo: bloque('2026-10-21T17:00:00-05:00', 5),
      previos: [bloque('2026-10-20T07:00:00-05:00', 5), bloque('2026-10-20T12:00:00-05:00', 5)],
    });
    expect(r.horasVentana24h).toBe(5);
    expect(r.superaVentana).toBe(false);
  });

  it('exactamente 10 h en 24 h no supera; el redondeo evita falsos 409', () => {
    const r = validarJornadaRN01({
      nuevo: bloque('2026-10-20T13:00:00-05:00', 4.9),
      previos: [bloque('2026-10-20T06:00:00-05:00', 5.1)],
    });
    expect(r.horasVentana24h).toBe(10);
    expect(r.superaVentana).toBe(false);
  });

  it('limite continuo: 5 h diurno y 4 h nocturno', () => {
    const diurno = validarJornadaRN01({ nuevo: bloque('2026-10-20T08:00:00-05:00', 5.5), previos: [] });
    expect(diurno.limiteContinuo).toBe(5);
    expect(diurno.superaContinuo).toBe(true);
    const nocturno = validarJornadaRN01({ nuevo: bloque('2026-10-20T22:00:00-05:00', 4), previos: [], esNocturno: true });
    expect(nocturno.limiteContinuo).toBe(4);
    expect(nocturno.superaContinuo).toBe(false);
    expect(validarJornadaRN01({ nuevo: bloque('2026-10-20T22:00:00-05:00', 4.5), previos: [], esNocturno: true }).superaContinuo).toBe(true);
  });
});

describe('validarDescansoMinimo', () => {
  it('es suficiente con 11 h exactas (valor por defecto)', () => {
    const r = validarDescansoMinimo('2026-10-20T06:00:00Z', '2026-10-20T17:00:00Z');
    expect(r.horasDescanso).toBe(11);
    expect(r.esSuficiente).toBe(true);
    expect(r.minRequerido).toBe(11);
  });

  it('es insuficiente con menos de 11 h', () => {
    const r = validarDescansoMinimo('2026-10-20T06:00:00Z', '2026-10-20T14:30:00Z');
    expect(r.horasDescanso).toBe(8.5);
    expect(r.esSuficiente).toBe(false);
  });

  it('acepta un minimo personalizado', () => {
    const r = validarDescansoMinimo('2026-10-20T06:00:00Z', '2026-10-20T14:00:00Z', 8);
    expect(r.esSuficiente).toBe(true);
    expect(r.minRequerido).toBe(8);
  });

  it('descanso negativo (turnos superpuestos) cuenta como 0 h', () => {
    const r = validarDescansoMinimo('2026-10-20T12:00:00Z', '2026-10-20T08:00:00Z');
    expect(r.horasDescanso).toBe(0);
    expect(r.esSuficiente).toBe(false);
  });
});

describe('detectarTurnoNocturno (franja 22:00-05:59)', () => {
  // Hora de Lima explicita: el resultado no depende de la zona horaria de la maquina.
  it('turno diurno no es nocturno', () => {
    expect(detectarTurnoNocturno('2026-10-20T08:00:00-05:00', '2026-10-20T12:00:00-05:00')).toBe(false);
  });

  it('inicio dentro de la franja nocturna', () => {
    expect(detectarTurnoNocturno('2026-10-20T23:00:00-05:00', '2026-10-20T23:30:00-05:00')).toBe(true);
    expect(detectarTurnoNocturno('2026-10-20T03:00:00-05:00', '2026-10-20T04:00:00-05:00')).toBe(true);
  });

  it('fin dentro de la franja nocturna', () => {
    expect(detectarTurnoNocturno('2026-10-20T18:00:00-05:00', '2026-10-20T22:00:00-05:00')).toBe(true);
  });

  it('limites: 05:59 es nocturno y 06:00 no', () => {
    expect(detectarTurnoNocturno('2026-10-20T05:59:00-05:00', '2026-10-20T05:59:30-05:00')).toBe(true);
    expect(detectarTurnoNocturno('2026-10-20T06:00:00-05:00', '2026-10-20T07:00:00-05:00')).toBe(false);
  });

  it('turno largo que atraviesa la noche aunque inicio y fin sean diurnos', () => {
    expect(detectarTurnoNocturno('2026-10-20T20:30:00-05:00', '2026-10-21T06:30:00-05:00')).toBe(true);
    expect(detectarTurnoNocturno('2026-10-20T07:00:00-05:00', '2026-10-21T08:00:00-05:00')).toBe(true);
  });

  it('usa la hora de Lima aunque la fecha llegue en UTC (servidor en UTC)', () => {
    // 14:00-20:00 Lima = 19:00-01:00 UTC: con getHours() en un servidor UTC salia nocturno.
    expect(detectarTurnoNocturno('2026-10-20T19:00:00Z', '2026-10-21T01:00:00Z')).toBe(false);
    expect(detectarTurnoNocturno('2026-10-20T19:00:00Z', '2026-10-21T04:30:00Z')).toBe(true);
  });

  it('fechas invalidas o rango invertido devuelven false', () => {
    expect(detectarTurnoNocturno('no-es-fecha', '2026-10-20T12:00:00-05:00')).toBe(false);
    expect(detectarTurnoNocturno('2026-10-20T12:00:00-05:00', 'no-es-fecha')).toBe(false);
    expect(detectarTurnoNocturno('2026-10-20T14:00:00-05:00', '2026-10-20T10:00:00-05:00')).toBe(false);
  });
});

describe('limites inyectados (parametro_sistema)', () => {
  it('con rnat_jornada_max_24h = 12 se acepta una ventana de 11 h que con 10 h se rechaza', () => {
    const entrada = {
      nuevo: { inicio: '2026-10-21T10:00:00-05:00', horas: 3 },
      previos: [
        { inicio: '2026-10-20T16:00:00-05:00', horas: 5 },
        { inicio: '2026-10-21T06:00:00-05:00', horas: 3 },
      ],
    };
    expect(validarJornadaRN01(entrada).superaVentana).toBe(true);
    const r = validarJornadaRN01({ ...entrada, limites: { maxAcumuladaH: 12 } });
    expect(r.superaVentana).toBe(false);
    expect(r.limiteVentana).toBe(12);
  });

  it('limites continuos inyectados reemplazan 4 h y 5 h', () => {
    const nuevo = { inicio: '2026-10-20T08:00:00-05:00', horas: 4.5 };
    expect(validarJornadaRN01({ nuevo, previos: [], limites: { maxDiurnaH: 4 } }).superaContinuo).toBe(true);
    expect(validarJornadaRN01({ nuevo, previos: [], esNocturno: true, limites: { maxNocturnaH: 5 } }).superaContinuo).toBe(false);
  });

  it('descanso minimo por defecto es 11 h', () => {
    expect(validarDescansoMinimo('2026-10-20T00:00:00Z', '2026-10-20T11:00:00Z').esSuficiente).toBe(true);
    expect(validarDescansoMinimo('2026-10-20T00:00:00Z', '2026-10-20T10:59:00Z').esSuficiente).toBe(false);
  });
describe('verificarAvisoRelevoRN01 (T22)', () => {
  it('tramo diurno (limite 5h): no avisa a las 4h, avisa a las 4h 45min (umbral 4.75h) y detecta superado a las 5.1h', () => {
    const r1 = verificarAvisoRelevoRN01({ horasConduccionActuales: 4.0, esNocturno: false });
    expect(r1.debeAvisar).toBe(false);
    expect(r1.superado).toBe(false);
    expect(r1.limiteContinuo).toBe(5);

    const r2 = verificarAvisoRelevoRN01({ horasConduccionActuales: 4.75, esNocturno: false });
    expect(r2.debeAvisar).toBe(true);
    expect(r2.superado).toBe(false);
    expect(r2.minutosRestantes).toBe(15);

    const r3 = verificarAvisoRelevoRN01({ horasConduccionActuales: 5.1, esNocturno: false });
    expect(r3.debeAvisar).toBe(false);
    expect(r3.superado).toBe(true);
    expect(r3.minutosRestantes).toBe(0);
  });

  it('tramo nocturno (limite 4h): no avisa a las 3h, avisa a las 3h 45min (umbral 3.75h) y detecta superado a las 4.1h', () => {
    const r1 = verificarAvisoRelevoRN01({ horasConduccionActuales: 3.0, esNocturno: true });
    expect(r1.debeAvisar).toBe(false);
    expect(r1.superado).toBe(false);
    expect(r1.limiteContinuo).toBe(4);

    const r2 = verificarAvisoRelevoRN01({ horasConduccionActuales: 3.75, esNocturno: true });
    expect(r2.debeAvisar).toBe(true);
    expect(r2.superado).toBe(false);
    expect(r2.minutosRestantes).toBe(15);
  });

  it('soporta limites inyectados', () => {
    const r = verificarAvisoRelevoRN01({
      limites: { maxDiurnaH: 6 },
      horasConduccionActuales: 5.75,
      esNocturno: false,
    });
    expect(r.limiteContinuo).toBe(6);
    expect(r.umbralAviso).toBe(5.75);
    expect(r.debeAvisar).toBe(true);
  });
});

});
