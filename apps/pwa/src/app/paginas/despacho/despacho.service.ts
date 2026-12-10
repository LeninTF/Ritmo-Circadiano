import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type {
  ConsultarEstadoOperativoResponse,
  ProponerReasignacionDto,
  PropuestaReasignacionDto,
} from '@circadiano/contracts';
import { environment } from '../../../environments/environment';

/** Servicio de despacho operativo (Slice I1 · T02 / SC-07 / RN12). */
@Injectable({ providedIn: 'root' })
export class DespachoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/despacho`;

  consultarEstadoOperativo(
    fecha: string,
    codigo?: string,
  ): Observable<ConsultarEstadoOperativoResponse> {
    return this.http.get<ConsultarEstadoOperativoResponse>(`${this.url}/estado-operativo`, {
      params: codigo ? { fecha, codigo } : { fecha },
    });
  }

  proponerReasignacion(dto: ProponerReasignacionDto): Observable<PropuestaReasignacionDto> {
    return this.http.post<PropuestaReasignacionDto>(`${this.url}/reasignaciones`, dto);
  }
}
