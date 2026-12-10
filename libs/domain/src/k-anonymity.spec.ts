import { assertKAnonymity } from './k-anonymity';

describe('k-anonymity (RN10)', () => {
  it('debe retornar true si n >= k (por defecto k=5)', () => {
    expect(assertKAnonymity(5)).toBe(true);
    expect(assertKAnonymity(6)).toBe(true);
  });

  it('debe retornar false si n < k (por defecto k=5)', () => {
    expect(assertKAnonymity(4)).toBe(false);
    expect(assertKAnonymity(0)).toBe(false);
  });

  it('debe permitir un valor k personalizado', () => {
    expect(assertKAnonymity(3, 3)).toBe(true);
    expect(assertKAnonymity(2, 3)).toBe(false);
  });
});

import { aplicarKAnonimatoPorCorte } from './k-anonymity';

describe('aplicarKAnonimatoPorCorte (WU-22)', () => {
  const cortes = [
    { clave: 'sede:ica', participantes: 5, datos: { media: 6.1 } },
    { clave: 'sede:nasca', participantes: 3, datos: { media: 4.2 } },
    { clave: 'turno:nocturno', participantes: 4, datos: { media: 5.0 } },
  ];

  it('suprime los cortes con menos de 5 participantes sin filtrar datos ni conteo', () => {
    const r = aplicarKAnonimatoPorCorte(cortes);
    expect(r['sede:ica']).toEqual({ suficiente: true, datos: { media: 6.1 } });
    expect(r['sede:nasca']).toEqual({ suficiente: false });
    expect(r['turno:nocturno']).toEqual({ suficiente: false });
  });

  it('con 8 conductores repartidos 4/4 ambos cortes quedan suprimidos', () => {
    const r = aplicarKAnonimatoPorCorte([
      { clave: 'a', participantes: 4, datos: 1 },
      { clave: 'b', participantes: 4, datos: 2 },
    ]);
    expect(Object.values(r)).toEqual([{ suficiente: false }, { suficiente: false }]);
  });
});
