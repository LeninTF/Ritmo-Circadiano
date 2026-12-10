import { validarJornadaRN01, validarDescansoMinimo, detectarTurnoNocturno } from './jornada';
import { CONDUCCION_MAX_ACUMULADA_H } from './constantes';

export interface AusenciaDominio {
  inicio: string | Date;
  fin: string | Date;
  motivo?: string;
}

export interface TurnoAsignadoDominio {
  inicio: string | Date;
  fin: string | Date;
  horasConduccion: number;
}

export interface ConductorDisponibilidadInput {
  idUsuario: string;
  activo: boolean;
  ausencias?: AusenciaDominio[];
  turnosAsignados?: TurnoAsignadoDominio[];
  nuevoTurno: {
    inicio: string | Date;
    fin: string | Date;
    horasConduccion: number;
    esNocturno?: boolean;
  };
  parametrosSistema?: Record<string, string | number>;
}

export interface DisponibilidadResultado {
  disponible: boolean;
  motivo?: string;
  detalles?: {
    activo: boolean;
    sinAusencia: boolean;
    sinCruceTurnos: boolean;
    jornadaRN01Valida: boolean;
    descansoMinimoValido: boolean;
    horasVentana24h?: number;
  };
}

/**
 * Evalúa la regla de disponibilidad de un conductor en `libs/domain`:
 * - Estado activo
 * - Ausencia de registros vigentes en `ausencia` (vacaciones, licencia, descanso médico)
 * - Sin cruce de turnos / salidas
 * - Reglas RN01 (jornada continua y acumulada en ventana móvil de 24h) leídas desde `parametro_sistema`
 * - Regla RN06 / descanso mínimo entre turnos y manejo de tramos nocturnos.
 */
export function evaluarDisponibilidadConductor(input: ConductorDisponibilidadInput): DisponibilidadResultado {
  const { activo, ausencias = [], turnosAsignados = [], nuevoTurno, parametrosSistema = {} } = input;

  if (!activo) {
    return {
      disponible: false,
      motivo: 'El conductor se encuentra inactivo.',
      detalles: { activo: false, sinAusencia: true, sinCruceTurnos: true, jornadaRN01Valida: true, descansoMinimoValido: true },
    };
  }

  const inicioNuevo = new Date(nuevoTurno.inicio).getTime();
  const finNuevo = new Date(nuevoTurno.fin).getTime();

  if (isNaN(inicioNuevo) || isNaN(finNuevo) || inicioNuevo >= finNuevo) {
    return {
      disponible: false,
      motivo: 'El rango horario del turno evaluado no es válido.',
      detalles: { activo: true, sinAusencia: false, sinCruceTurnos: false, jornadaRN01Valida: false, descansoMinimoValido: false },
    };
  }

  for (const ausencia of ausencias) {
    const iniAusencia = new Date(ausencia.inicio).getTime();
    const finAusencia = new Date(ausencia.fin).getTime();
    if (!isNaN(iniAusencia) && !isNaN(finAusencia)) {
      if (inicioNuevo < finAusencia && finNuevo > iniAusencia) {
        return {
          disponible: false,
          motivo: `Conductor con ausencia vigente (${ausencia.motivo || 'vacaciones/licencia/descanso médico'}) en el periodo evaluado.`,
          detalles: { activo: true, sinAusencia: false, sinCruceTurnos: true, jornadaRN01Valida: true, descansoMinimoValido: true },
        };
      }
    }
  }

  for (const turno of turnosAsignados) {
    const iniTurno = new Date(turno.inicio).getTime();
    const finTurno = new Date(turno.fin).getTime();
    if (!isNaN(iniTurno) && !isNaN(finTurno)) {
      if (inicioNuevo < finTurno && finNuevo > iniTurno) {
        return {
          disponible: false,
          motivo: 'El conductor tiene un cruce de turno u horario en el rango evaluado.',
          detalles: { activo: true, sinAusencia: true, sinCruceTurnos: false, jornadaRN01Valida: true, descansoMinimoValido: true },
        };
      }
    }
  }

  const esNocturno = nuevoTurno.esNocturno ?? detectarTurnoNocturno(
    typeof nuevoTurno.inicio === 'string' ? nuevoTurno.inicio : nuevoTurno.inicio.toISOString(),
    typeof nuevoTurno.fin === 'string' ? nuevoTurno.fin : nuevoTurno.fin.toISOString(),
  );

  const maxAcumuladaParam = Number(parametrosSistema['max_horas_conduccion_24h'] ?? parametrosSistema['umbral_jornada_acumulada_h'] ?? CONDUCCION_MAX_ACUMULADA_H);
  
  const previosBloques = turnosAsignados.map((t) => ({
    inicio: typeof t.inicio === 'string' ? t.inicio : t.inicio.toISOString(),
    horas: t.horasConduccion,
  }));

  const resRN01 = validarJornadaRN01({
    nuevo: {
      inicio: typeof nuevoTurno.inicio === 'string' ? nuevoTurno.inicio : nuevoTurno.inicio.toISOString(),
      horas: nuevoTurno.horasConduccion,
    },
    previos: previosBloques,
    esNocturno,
  });

  if (resRN01.superaContinuo) {
    return {
      disponible: false,
      motivo: `Supera el límite de conducción continua (${resRN01.limiteContinuo} h) para tramo ${esNocturno ? 'nocturno' : 'diurno'} (RN01).`,
      detalles: { activo: true, sinAusencia: true, sinCruceTurnos: true, jornadaRN01Valida: false, descansoMinimoValido: true, horasVentana24h: resRN01.horasVentana24h },
    };
  }

  if (resRN01.horasVentana24h > maxAcumuladaParam) {
    return {
      disponible: false,
      motivo: `Supera la jornada acumulada de ${maxAcumuladaParam} h en ventana móvil de 24 h (RN01 / parámetro del sistema).`,
      detalles: { activo: true, sinAusencia: true, sinCruceTurnos: true, jornadaRN01Valida: false, descansoMinimoValido: true, horasVentana24h: resRN01.horasVentana24h },
    };
  }

  let descansoValido = true;
  for (const turno of turnosAsignados) {
    const finTurno = new Date(turno.fin).getTime();
    if (finTurno <= inicioNuevo) {
      const resDescanso = validarDescansoMinimo(
        typeof turno.fin === 'string' ? turno.fin : turno.fin.toISOString(),
        typeof nuevoTurno.inicio === 'string' ? nuevoTurno.inicio : nuevoTurno.inicio.toISOString(),
        11,
      );
      if (!resDescanso.esSuficiente) {
        descansoValido = false;
        break;
      }
    }
  }

  if (!descansoValido) {
    return {
      disponible: false,
      motivo: 'No cumple con el descanso mínimo obligatorio (RN06) respecto al turno anterior.',
      detalles: { activo: true, sinAusencia: true, sinCruceTurnos: true, jornadaRN01Valida: true, descansoMinimoValido: false },
    };
  }

  return {
    disponible: true,
    motivo: 'Conductor disponible para la asignación.',
    detalles: {
      activo: true,
      sinAusencia: true,
      sinCruceTurnos: true,
      jornadaRN01Valida: true,
      descansoMinimoValido: true,
      horasVentana24h: resRN01.horasVentana24h,
    },
  };
}
