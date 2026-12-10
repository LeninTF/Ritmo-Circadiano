import {
  CONDUCCION_MAX_DIURNA_H,
  CONDUCCION_MAX_NOCTURNA_H,
  CONDUCCION_MAX_ACUMULADA_H,
  CONDUCCION_VENTANA_H,
  HORA_INICIO_NOCTURNO,
  HORA_FIN_NOCTURNO,
  DESFASE_LIMA_H,
  DESCANSO_MIN_H_DEFECTO,
} from './constantes';

/** Hora del reloj en America/Lima, sin depender de la zona horaria del servidor. */
export function horaLima(fecha: Date): number {
  return (fecha.getUTCHours() + DESFASE_LIMA_H + 24) % 24;
}

/** Bloque continuo de conduccion: empieza en `inicio` (ISO) y dura `horas` (RN01). */
export interface BloqueConduccion {
  inicio: string;
  horas: number;
}

/** Limites RN01 inyectables (claves rnat_* de parametro_sistema). Sin valor => constante por defecto. */
export interface LimitesJornada {
  maxDiurnaH?: number;
  maxNocturnaH?: number;
  maxAcumuladaH?: number;
}

export interface ValidacionJornadaInput {
  limites?: LimitesJornada;
  nuevo: BloqueConduccion;
  /** Otros turnos del trabajador (sin el nuevo): solo cuentan los que caen cerca. */
  previos: BloqueConduccion[];
  esNocturno?: boolean;
}

export interface ValidacionJornadaResultado {
  superaContinuo: boolean;
  superaVentana: boolean;
  limiteContinuo: number;
  limiteVentana: number;
  /** Maximo de horas conducidas en cualquier ventana de 24 h que toque el turno nuevo. */
  horasVentana24h: number;
}

const MS_H = 3_600_000;

function horasEnVentana(bloques: { ini: number; fin: number }[], desde: number): number {
  const hasta = desde + CONDUCCION_VENTANA_H * MS_H;
  return bloques.reduce((acc, b) => acc + Math.max(0, Math.min(b.fin, hasta) - Math.max(b.ini, desde)), 0) / MS_H;
}

/**
 * RN01: max. 4 h continuas si el tramo es nocturno, 5 h si es diurno, y max. 10 h
 * en cualquier ventana movil de 24 h (no por dia calendario).
 */
export function validarJornadaRN01(input: ValidacionJornadaInput): ValidacionJornadaResultado {
  const maxDiurnaH = input.limites?.maxDiurnaH ?? CONDUCCION_MAX_DIURNA_H;
  const maxNocturnaH = input.limites?.maxNocturnaH ?? CONDUCCION_MAX_NOCTURNA_H;
  const maxAcumuladaH = input.limites?.maxAcumuladaH ?? CONDUCCION_MAX_ACUMULADA_H;
  const limiteContinuo = input.esNocturno ? maxNocturnaH : maxDiurnaH;
  const aBloque = (b: BloqueConduccion) => {
    const ini = Date.parse(b.inicio);
    return { ini, fin: ini + b.horas * MS_H };
  };
  const nuevo = aBloque(input.nuevo);
  const bloques = [nuevo, ...input.previos.map(aBloque)];
  const ventanaMs = CONDUCCION_VENTANA_H * MS_H;
  // La suma es lineal por tramos: su maximo cae cuando la ventana empieza en un inicio
  // de bloque o termina en un fin de bloque. Solo importan las ventanas que tocan el nuevo.
  const candidatos = bloques
    .flatMap((b) => [b.ini, b.fin - ventanaMs])
    .filter((s) => s < nuevo.fin && s + ventanaMs > nuevo.ini);
  const maximo = Math.max(0, ...candidatos.map((s) => horasEnVentana(bloques, s)));
  // Redondeo a centesimas: 3.1 + 6.9 no debe salir 10.000000001 y disparar un 409.
  const horasVentana24h = Math.round(maximo * 100) / 100;

  return {
    superaContinuo: input.nuevo.horas > limiteContinuo,
    superaVentana: horasVentana24h > maxAcumuladaH,
    limiteContinuo,
    limiteVentana: maxAcumuladaH,
    horasVentana24h,
  };
}

export interface AvisoRelevoInput {
  limites?: LimitesJornada;
  horasConduccionActuales: number;
  esNocturno?: boolean;
  minutosAnticipacion?: number;
}

export interface AvisoRelevoResultado {
  limiteContinuo: number;
  umbralAviso: number;
  debeAvisar: boolean;
  minutosRestantes: number;
  superado: boolean;
}

/**
 * RN01: Aviso preventivo de relevo. Se dispara 15 minutos antes de alcanzar
 * el límite de conducción continua (4 h en tramo nocturno, 5 h en tramo diurno).
 */
export function verificarAvisoRelevoRN01(input: AvisoRelevoInput): AvisoRelevoResultado {
  const maxDiurnaH = input.limites?.maxDiurnaH ?? CONDUCCION_MAX_DIURNA_H;
  const maxNocturnaH = input.limites?.maxNocturnaH ?? CONDUCCION_MAX_NOCTURNA_H;
  const limiteContinuo = input.esNocturno ? maxNocturnaH : maxDiurnaH;
  const anticipacionHoras = (input.minutosAnticipacion ?? 15) / 60;
  const umbralAviso = limiteContinuo - anticipacionHoras;

  const horasActuales = input.horasConduccionActuales;
  const debeAvisar = horasActuales >= umbralAviso && horasActuales < limiteContinuo;
  const superado = horasActuales >= limiteContinuo;
  const minutosRestantes = Math.max(0, Math.round((limiteContinuo - horasActuales) * 60));

  return {
    limiteContinuo,
    umbralAviso,
    debeAvisar,
    minutosRestantes,
    superado,
  };
}

export interface ValidacionDescansoResultado {
  horasDescanso: number;
  esSuficiente: boolean;
  minRequerido: number;
}

/**
 * Valida el descanso mínimo obligatorio entre turnos sucesivos (RN01 / circadiano).
 */
export function validarDescansoMinimo(
  finTurnoAnteriorIso: string,
  inicioTurnoNuevoIso: string,
  minHorasDescanso = DESCANSO_MIN_H_DEFECTO,
): ValidacionDescansoResultado {
  const finAnterior = new Date(finTurnoAnteriorIso).getTime();
  const inicioNuevo = new Date(inicioTurnoNuevoIso).getTime();

  const diffMs = inicioNuevo - finAnterior;
  const horasDescanso = diffMs > 0 ? diffMs / (1000 * 60 * 60) : 0;
  const esSuficiente = horasDescanso >= minHorasDescanso;

  return {
    horasDescanso,
    esSuficiente,
    minRequerido: minHorasDescanso,
  };
}

/**
 * Detecta si un turno (por marcas temporales ISO) intersecta la franja nocturna (22:00 - 05:59).
 */
export function detectarTurnoNocturno(inicioIso: string, finIso: string): boolean {
  const inicio = new Date(inicioIso);
  const fin = new Date(finIso);

  if (isNaN(inicio.getTime()) || isNaN(fin.getTime())) {
    return false;
  }

  const horaInicio = horaLima(inicio);
  const horaFin = horaLima(fin);

  const esHoraNocturna = (h: number) => h >= HORA_INICIO_NOCTURNO || h < HORA_FIN_NOCTURNO;

  if (esHoraNocturna(horaInicio) || esHoraNocturna(horaFin)) {
    return true;
  }

  const duracionMs = fin.getTime() - inicio.getTime();
  if (duracionMs <= 0) return false;

  let current = new Date(inicio);
  while (current < fin) {
    const h = horaLima(current);
    if (esHoraNocturna(h)) {
      return true;
    }
    current = new Date(current.getTime() + 60 * 60 * 1000);
  }

  return false;
}
