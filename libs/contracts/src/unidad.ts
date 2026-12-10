export type EstadoUnidad = 'operativa' | 'mantenimiento' | 'fuera_de_servicio';

export interface UnidadDto {
  id: string;
  codigo: string;
  placa: string;
  capacidad: number;
  estado: EstadoUnidad;
  creadoEn: string;
  actualizadoEn: string;
}

export interface CrearUnidadDto {
  codigo: string;
  placa: string;
  capacidad: number;
  estado?: EstadoUnidad;
}

export interface ActualizarUnidadDto {
  codigo?: string;
  placa?: string;
  capacidad?: number;
  estado?: EstadoUnidad;
}
