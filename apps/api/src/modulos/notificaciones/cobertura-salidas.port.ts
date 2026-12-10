import { Injectable } from '@nestjs/common';

export const COBERTURA_SALIDAS_PORT = Symbol('COBERTURA_SALIDAS_PORT');

export interface SalidaIncompleta {
  id: string;
  idRuta: string;
  origen: string;
  destino: string;
  inicioProgramado: Date;
  completa: boolean;
}

export interface DestinatarioAlertaSalida {
  idUsuario: string;
}

export interface CoberturaSalidasPort {
  consultarSalidasIncompletas(desde: Date, hasta: Date): Promise<readonly SalidaIncompleta[]>;
  obtenerJefesOperacionesActivos(): Promise<readonly DestinatarioAlertaSalida[]>;
}

/** Adaptador seguro hasta que I2 conecte el dominio de salidas y la consulta de usuarios. */
@Injectable()
export class CoberturaSalidasNoDisponibleAdapter implements CoberturaSalidasPort {
  async consultarSalidasIncompletas(): Promise<readonly SalidaIncompleta[]> {
    return [];
  }

  async obtenerJefesOperacionesActivos(): Promise<readonly DestinatarioAlertaSalida[]> {
    return [];
  }
}
