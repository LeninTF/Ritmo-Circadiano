import { evaluarDisponibilidadConductor } from './disponibilidad';

describe('evaluarDisponibilidadConductor (T17)', () => {
  const baseTurno = {
    inicio: '2026-10-25T08:00:00Z',
    fin: '2026-10-25T13:00:00Z',
    horasConduccion: 5,
  };

  it('debe rechazar a un conductor inactivo', () => {
    const res = evaluarDisponibilidadConductor({
      idUsuario: 'user-1',
      activo: false,
      nuevoTurno: baseTurno,
    });
    expect(res.disponible).toBe(false);
    expect(res.motivo).toContain('inactivo');
    expect(res.detalles?.activo).toBe(false);
  });

  it('debe rechazar si hay una ausencia vigente (vacaciones, licencia, descanso médico)', () => {
    const res = evaluarDisponibilidadConductor({
      idUsuario: 'user-1',
      activo: true,
      ausencias: [
        {
          inicio: '2026-10-25T00:00:00Z',
          fin: '2026-10-25T18:00:00Z',
          motivo: 'descanso médico',
        },
      ],
      nuevoTurno: baseTurno,
    });
    expect(res.disponible).toBe(false);
    expect(res.motivo).toContain('ausencia');
    expect(res.detalles?.sinAusencia).toBe(false);
  });

  it('debe rechazar si hay cruce de turnos asignados', () => {
    const res = evaluarDisponibilidadConductor({
      idUsuario: 'user-1',
      activo: true,
      turnosAsignados: [
        {
          inicio: '2026-10-25T09:00:00Z',
          fin: '2026-10-25T14:00:00Z',
          horasConduccion: 5,
        },
      ],
      nuevoTurno: baseTurno,
    });
    expect(res.disponible).toBe(false);
    expect(res.motivo).toContain('cruce de turno');
    expect(res.detalles?.sinCruceTurnos).toBe(false);
  });

  it('debe rechazar si supera el límite de conducción continua (RN01) en tramo nocturno', () => {
    const turnoNocturno = {
      inicio: '2026-10-25T23:00:00Z',
      fin: '2026-10-26T04:00:00Z',
      horasConduccion: 5, // Límite nocturno es 4 h
      esNocturno: true,
    };
    const res = evaluarDisponibilidadConductor({
      idUsuario: 'user-1',
      activo: true,
      nuevoTurno: turnoNocturno,
    });
    expect(res.disponible).toBe(false);
    expect(res.motivo).toContain('continua');
    expect(res.detalles?.jornadaRN01Valida).toBe(false);
  });

  it('debe rechazar si supera la jornada acumulada de 24h leída desde parametro_sistema', () => {
    const res = evaluarDisponibilidadConductor({
      idUsuario: 'user-1',
      activo: true,
      turnosAsignados: [
        {
          inicio: '2026-10-25T00:00:00Z',
          fin: '2026-10-25T08:00:00Z',
          horasConduccion: 8,
        },
      ],
      nuevoTurno: {
        inicio: '2026-10-25T10:00:00Z',
        fin: '2026-10-25T14:00:00Z',
        horasConduccion: 4, // 8 + 4 = 12 h > 10 h acumuladas
      },
      parametrosSistema: {
        max_horas_conduccion_24h: 10,
      },
    });
    expect(res.disponible).toBe(false);
    expect(res.motivo).toContain('jornada acumulada');
    expect(res.detalles?.jornadaRN01Valida).toBe(false);
  });

  it('debe rechazar si el rango horario del turno no es válido', () => {
    const res = evaluarDisponibilidadConductor({
      idUsuario: 'user-1',
      activo: true,
      nuevoTurno: {
        inicio: '2026-10-25T13:00:00Z',
        fin: '2026-10-25T08:00:00Z', // fin antes de inicio
        horasConduccion: 5,
      },
    });
    expect(res.disponible).toBe(false);
    expect(res.motivo).toContain('rango horario');
  });

  it('debe rechazar si no cumple con el descanso mínimo obligatorio (RN06) respecto al turno anterior', () => {
    const res = evaluarDisponibilidadConductor({
      idUsuario: 'user-1',
      activo: true,
      turnosAsignados: [
        {
          inicio: '2026-10-24T08:00:00Z',
          fin: '2026-10-24T12:00:00Z',
          horasConduccion: 4,
        },
      ],
      nuevoTurno: {
        inicio: '2026-10-24T15:00:00Z', // solo 3h de descanso entre fin (12:00) e inicio (15:00), menor a 11h
        fin: '2026-10-24T18:00:00Z',
        horasConduccion: 3,
      },
    });
    expect(res.disponible).toBe(false);
    expect(res.motivo).toContain('descanso mínimo');
  });
  it('debe aprobar la disponibilidad si cumple todas las reglas (activo, sin ausencia, sin cruce, RN01 y RN06 válidas)', () => {
    const res = evaluarDisponibilidadConductor({
      idUsuario: 'user-1',
      activo: true,
      ausencias: [],
      turnosAsignados: [],
      nuevoTurno: {
        inicio: '2026-10-25T08:00:00Z',
        fin: '2026-10-25T13:00:00Z',
        horasConduccion: 5,
        esNocturno: false,
      },
      parametrosSistema: {
        max_horas_conduccion_24h: 10,
      },
    });
    expect(res.disponible).toBe(true);
    expect(res.detalles?.activo).toBe(true);
    expect(res.detalles?.sinAusencia).toBe(true);
    expect(res.detalles?.sinCruceTurnos).toBe(true);
    expect(res.detalles?.jornadaRN01Valida).toBe(true);
  });

});
