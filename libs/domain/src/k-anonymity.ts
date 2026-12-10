/**
 * Valida la regla de k-anonymity (RN10).
 * @param n Número de registros o participantes únicos evaluados.
 * @param k Umbral mínimo (por defecto 5).
 */
export function assertKAnonymity(n: number, k = 5): boolean {
  return n >= k;
}

/** Corte de un agregado (p. ej. por sede o por turno) con su numero de participantes distintos. */
export interface CorteAgregado<T> {
  clave: string;
  participantes: number;
  datos: T;
}

export type ResultadoCorte<T> = { suficiente: false } | { suficiente: true; datos: T };

/**
 * Aplica k-anonymity a cada corte por separado (RN10, WU-22): un corte con menos de k
 * participantes distintos devuelve solo `{ suficiente: false }`, sin datos ni conteo.
 */
export function aplicarKAnonimatoPorCorte<T>(
  cortes: readonly CorteAgregado<T>[],
  k = 5,
): Record<string, ResultadoCorte<T>> {
  const salida: Record<string, ResultadoCorte<T>> = {};
  for (const corte of cortes) {
    salida[corte.clave] = assertKAnonymity(corte.participantes, k)
      ? { suficiente: true, datos: corte.datos }
      : { suficiente: false };
  }
  return salida;
}
