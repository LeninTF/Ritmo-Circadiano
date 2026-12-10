export const ROLES = [
  'trabajador',
  'jefe_operaciones',
  'despachador',
  'rrhh', // PROPUESTO · SC-11 (I-05): solo constancia de participacion (T16)
  'administrador',
] as const;

export type Rol = (typeof ROLES)[number];
