import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Paginado, RutaDto, CrearRutaDto } from '@circadiano/contracts';
import { ESTILOS_FORMULARIO } from '../../auth/estilos-formulario';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-admin-rutas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
  styles: [
    ESTILOS_FORMULARIO,
    `
      .tabla-rutas { width: 100%; border-collapse: collapse; margin-top: 16px; margin-bottom: 24px; }
      .tabla-rutas th, .tabla-rutas td { border: 1px solid var(--color-borde); padding: 8px 12px; text-align: left; font-size: 0.9rem; }
      .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: 600; }
      .badge-activo { background: #d1e7dd; color: #0f5132; }
      .badge-inactivo { background: #f8d7da; color: #842029; }
      .badge-nocturno { background: #cfe2ff; color: #084298; }
      .formulario-card { background: var(--color-superficie-2); padding: 16px; border-radius: 8px; margin-bottom: 24px; border: 1px solid var(--color-borde); }
      .acciones-fila { display: flex; gap: 8px; }
    `,
  ],
  template: `
    <section class="pagina">
      <h1>Gestión de Rutas y Viajes (T11)</h1>
      <p>Administre las rutas interprovinciales, paradas, duración estimada y tramos nocturnos.</p>
      @if (error()) { <div class="error" role="alert">{{ error() }}</div> }
      @if (mensaje()) { <div role="status" style="color: green; margin-bottom: 12px;">{{ mensaje() }}</div> }
      <div class="formulario-card">
        <h3>{{ editandoId() ? 'Editar Ruta' : 'Registrar Nueva Ruta' }}</h3>
        <form (submit)="guardarRuta($event)">
          <label>Código <input type="text" [(ngModel)]="formCodigo" name="codigo" maxlength="50" /></label>
          <label>Origen <input type="text" [(ngModel)]="formOrigen" name="origen" required maxlength="120" /></label>
          <label>Destino <input type="text" [(ngModel)]="formDestino" name="destino" required maxlength="120" /></label>
          <label>Paradas <input type="text" [(ngModel)]="formParadas" name="paradas" /></label>
          <label>Distancia (Km) <input type="number" [(ngModel)]="formDistanciaKm" name="distanciaKm" required step="0.1" min="0.1" /></label>
          <label>Duración (h) <input type="number" [(ngModel)]="formDuracion" name="duracion" required step="0.1" min="0.1" /></label>
          <label><input type="checkbox" [(ngModel)]="formEsNocturno" name="esNocturno" /> Tramo nocturno</label>
          <button class="boton boton--fuerte" type="submit">{{ editandoId() ? 'Actualizar' : 'Crear' }}</button>
        </form>
      </div>
      <h2>Rutas ({{ total() }})</h2>
      @for (r of rutas(); track r.id) {
        <div>{{ r.origen }} → {{ r.destino }} ({{ r.distanciaKm }}km, {{ r.duracionEstimadaHoras }}h) <button (click)="editar(r)">Editar</button> <button (click)="eliminar(r.id)">Eliminar</button></div>
      }
    </section>
  `,
})
export class AdminRutasComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/rutas`;
  protected readonly rutas = signal<RutaDto[]>([]);
  protected readonly total = signal(0);
  protected readonly error = signal('');
  protected readonly mensaje = signal('');
  protected editandoId = signal<string | null>(null);
  protected formCodigo = '';
  protected formOrigen = '';
  protected formDestino = '';
  protected formParadas = '';
  protected formDistanciaKm: number = 100;
  protected formDuracion: number = 2;
  protected formEsNocturno = false;

  ngOnInit(): void { this.cargarRutas(); }
  protected cargarRutas(): void {
    this.http.get<Paginado<RutaDto>>(this.apiUrl).subscribe({
      next: (res) => { this.rutas.set(res.datos); this.total.set(res.total); },
      error: () => this.error.set('Error cargando rutas'),
    });
  }
  protected guardarRuta(e: Event): void {
    e.preventDefault();
    const dto: CrearRutaDto = {
      codigo: this.formCodigo ? this.formCodigo : undefined,
      origen: this.formOrigen,
      destino: this.formDestino,
      paradas: this.formParadas ? this.formParadas : undefined,
      distanciaKm: Number(this.formDistanciaKm),
      duracionEstimadaHoras: Number(this.formDuracion),
      esNocturno: this.formEsNocturno,
    };
    const id = this.editandoId();
    if (id) {
      this.http.put(`${this.apiUrl}/${id}`, dto).subscribe({ next: () => { this.cargarRutas(); this.cancelarEdicion(); } });
    } else {
      this.http.post(this.apiUrl, dto).subscribe({ next: () => { this.cargarRutas(); this.cancelarEdicion(); } });
    }
  }
  protected editar(r: RutaDto): void {
    this.editandoId.set(r.id);
    this.formCodigo = r.codigo || '';
    this.formOrigen = r.origen;
    this.formDestino = r.destino;
    this.formParadas = r.paradas || '';
    this.formDistanciaKm = r.distanciaKm;
    this.formDuracion = r.duracionEstimadaHoras;
    this.formEsNocturno = r.esNocturno;
  }
  protected cancelarEdicion(): void {
    this.editandoId.set(null);
    this.formCodigo = '';
    this.formOrigen = '';
    this.formDestino = '';
    this.formParadas = '';
    this.formDistanciaKm = 100;
    this.formDuracion = 2;
    this.formEsNocturno = false;
  }
  protected eliminar(id: string): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({ next: () => this.cargarRutas() });
  }
}
