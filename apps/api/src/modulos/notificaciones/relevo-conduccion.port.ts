import { Injectable } from '@nestjs/common';

export const RELEVO_CONDUCCION_PORT = Symbol('RELEVO_CONDUCCION_PORT');

export interface TramoConduccionActivo {
  idTramo: string;
  idSalida: string;
  idPiloto: string;
  idCopiloto?: string | null;
  inicioConduccionContinua: Date;
  esNocturno: boolean;
}

export interface RelevoConduccionPort {
  listarTramosActivos(ahora: Date): Promise<readonly TramoConduccionActivo[]>;
}

/** Adaptador seguro mientras I2 publica el seguimiento de tramos activos. */
@Injectable()
export class RelevoConduccionNoDisponibleAdapter implements RelevoConduccionPort {
  async listarTramosActivos(): Promise<readonly TramoConduccionActivo[]> {
    return [];
  }
}
