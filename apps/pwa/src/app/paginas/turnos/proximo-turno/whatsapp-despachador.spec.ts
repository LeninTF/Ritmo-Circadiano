import { crearEnlaceWhatsAppDespachador } from './whatsapp-despachador';

describe('crearEnlaceWhatsAppDespachador (T21)', () => {
  it('genera wa.me con mensaje codificado que identifica salida y unidad', () => {
    const enlace = crearEnlaceWhatsAppDespachador('51987654321', {
      salida: 'Ica - Lima, 08:30',
      unidad: 'Bus 42',
    });

    expect(enlace.motivo).toBe('disponible');
    expect(enlace.url).toBe(
      `https://wa.me/51987654321?text=${encodeURIComponent('Consulta operativa sobre la salida Ica - Lima, 08:30 y la unidad Bus 42.')}`,
    );
    expect(decodeURIComponent(enlace.url?.split('?text=')[1] ?? '')).toContain('salida Ica - Lima, 08:30');
    expect(decodeURIComponent(enlace.url?.split('?text=')[1] ?? '')).toContain('unidad Bus 42');
  });

  it('el contexto de salud adicional no puede filtrarse al mensaje', () => {
    const contextoConDatosPrivados = {
      salida: 'Pisco - Ica, 09:00',
      unidad: 'Unidad 7',
      color: 'rojo',
      horasSueno: 3,
      somnolencia: 5,
      cafeina: '200 mg',
      diagnostico: 'dato reservado',
    };
    const enlace = crearEnlaceWhatsAppDespachador('51987654321', contextoConDatosPrivados);
    const mensaje = decodeURIComponent(enlace.url?.split('?text=')[1] ?? '');

    expect(mensaje).toContain('Pisco - Ica, 09:00');
    expect(mensaje).toContain('Unidad 7');
    expect(mensaje).not.toMatch(/rojo|verde|ámbar|ambar|sueño|sueno|somnolencia|cafeína|cafeina|diagnóstico|diagnostico|200 mg|dato reservado/i);
  });

  it.each([
    ['teléfono ausente', undefined, 'Salida 1', 'Unidad 1', 'telefono_invalido'],
    ['teléfono con formato inválido', '+51 987-654-321', 'Salida 1', 'Unidad 1', 'telefono_invalido'],
    ['salida ausente', '51987654321', undefined, 'Unidad 1', 'salida_no_disponible'],
    ['salida vacía', '51987654321', '   ', 'Unidad 1', 'salida_no_disponible'],
    ['unidad ausente', '51987654321', 'Salida 1', undefined, 'unidad_no_disponible'],
    ['unidad vacía', '51987654321', 'Salida 1', '  ', 'unidad_no_disponible'],
  ] as const)('%s → no genera enlace', (_caso, telefono, salida, unidad, motivo) => {
    expect(crearEnlaceWhatsAppDespachador(telefono, { salida, unidad })).toEqual({ url: null, motivo });
  });
});
