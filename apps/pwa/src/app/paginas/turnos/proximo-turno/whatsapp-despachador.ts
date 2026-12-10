export interface ContextoWhatsAppDespachador {
  salida: string | null | undefined;
  unidad: string | null | undefined;
}

export interface EstadoEnlaceWhatsApp {
  url: string | null;
  motivo: 'disponible' | 'telefono_invalido' | 'salida_no_disponible' | 'unidad_no_disponible';
}

/**
 * Construye un enlace operativo de WhatsApp. Solo acepta salida y unidad como contexto,
 * así que datos clínicos ajenos al helper no pueden terminar en el mensaje.
 */
export function crearEnlaceWhatsAppDespachador(
  telefonoConfigurado: string | null | undefined,
  contexto: ContextoWhatsAppDespachador,
): EstadoEnlaceWhatsApp {
  const telefono = telefonoConfigurado?.trim() ?? '';
  if (!/^\d{8,15}$/.test(telefono)) return { url: null, motivo: 'telefono_invalido' };

  const salida = contexto.salida?.trim();
  if (!salida) return { url: null, motivo: 'salida_no_disponible' };

  const unidad = contexto.unidad?.trim();
  if (!unidad) return { url: null, motivo: 'unidad_no_disponible' };

  const mensaje = `Consulta operativa sobre la salida ${salida} y la unidad ${unidad}.`;
  return {
    url: `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`,
    motivo: 'disponible',
  };
}
