import type {
  ColorSemaforo,
  EstadoOperativoTrabajadorDto,
  EtiquetaSemaforoOperativo,
  GuardiaRetenDto,
  RegistroOperativoFuente,
} from '@circadiano/contracts';

const ETIQUETAS_SEMAFORO: Record<ColorSemaforo, EtiquetaSemaforoOperativo> = {
  verde: 'Verde',
  ambar: 'Ámbar',
  rojo: 'Rojo',
};

/**
 * RN10 en microdatos: un valor de cuasi-identificador (area, cargo) que comparten
 * menos de k participantes se reemplaza para que la fila no identifique a nadie.
 */
export function generalizarCuasiIdentificador<T extends Record<string, unknown>>(
  filas: readonly T[],
  campo: keyof T,
  reemplazo: T[keyof T],
  k = 5,
): T[] {
  const conteo = new Map<unknown, number>();
  for (const fila of filas) conteo.set(fila[campo], (conteo.get(fila[campo]) ?? 0) + 1);
  return filas.map((fila) =>
    (conteo.get(fila[campo]) ?? 0) < k ? { ...fila, [campo]: reemplazo } : fila,
  );
}

/** Traduce el color del semaforo a la etiqueta operativa de T02. */
export function etiquetarSemaforoOperativo(
  color: ColorSemaforo | null,
): EtiquetaSemaforoOperativo | null {
  return color ? ETIQUETAS_SEMAFORO[color] : null;
}

/** Construye enlace wa.me operativo sin texto clinico ni parametros de salud (T02). */
export function construirEnlaceOperativoWa(telefono?: string | null): string {
  if (!telefono) return '';
  const digitos = telefono.replace(/\D/g, '');
  return digitos.length >= 6 ? `https://wa.me/${digitos}` : '';
}

/**
 * Proyecta un registro operativo hacia la vista estricta del despachador (T02 / SC-07 / RN10).
 * Nunca incluye horas de sueno, somnolencia, cafeina, notas, diagnosticos ni PII.
 */
export function proyectarEstadoOperativoDespachador(
  fuente: RegistroOperativoFuente,
): EstadoOperativoTrabajadorDto {
  // PROPUESTO · D-06: el color es visible siempre para el despachador; `compartido` se fuerza a true
  // (reversible: basta volver a exigir fuente.compartido === true). RN10 modificada, SC-11.
  const colorVisible = fuente.color ?? null;
  return {
    idUsuario: fuente.idUsuario,
    codigo: fuente.codigo,
    registroDelDia: colorVisible ? 'Sí' : 'No',
    color: colorVisible,
    semaforoAptitud: etiquetarSemaforoOperativo(colorVisible),
    enlaceOperativo: construirEnlaceOperativoWa(fuente.telefonoOperativo),
    ...(fuente.idTurno ? { idTurno: fuente.idTurno } : {}),
  };
}

/** Extrae y ordena la lista de guardia (reten) visible para el despachador (T02 / SC-07). */
export function proyectarListaGuardiaDespachador(
  fuentes: readonly RegistroOperativoFuente[],
): GuardiaRetenDto[] {
  return fuentes
    .filter((f) => f.enGuardiaReten)
    .map((f) => ({
      idUsuario: f.idUsuario,
      codigo: f.codigo,
      disponible: f.disponibleReten ?? true,
      enlaceOperativo: construirEnlaceOperativoWa(f.telefonoOperativo),
    }))
    .sort((a, b) => a.codigo.localeCompare(b.codigo));
}

