<<<<<<< HEAD
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
=======
import { HttpClient } from '@angular/common/http';
>>>>>>> develop
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Paginado, UnidadDto, CrearUnidadDto, EstadoUnidad } from '@circadiano/contracts';
import { ESTILOS_FORMULARIO } from '../../auth/estilos-formulario';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-admin-unidades',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
  styles: [
    ESTILOS_FORMULARIO,
    `
      .tabla-unidades { width: 100%; border-collapse: collapse; margin-top: 16px; margin-bottom: 24px; }
      .tabla-unidades th, .tabla-unidades td { border: 1px solid var(--color-borde); padding: 8px 12px; text-align: left; font-size: 0.9rem; }
      .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: 600; }
      .badge-operativa { background: #d1e7dd; color: #0f5132; }
      .badge-mantenimiento { background: #fff3cd; color: #664d03; }
      .badge-fuera { background: #f8d7da; color: #842029; }
      .formulario-card { background: var(--color-superficie-2); padding: 16px; border-radius: 8px; margin-bottom: 24px; border: 1px solid var(--color-borde); }
      .acciones-fila { display: flex; gap: 8px; }
    `,
  ],
  template: `
    <section class="pagina">
      <h1>Gestión de Unidades de Transporte</h1>
      <p>Administre la flota vehicular, capacidad y estados operacionales.</p>
      @if (error()) { <div class="error" role="alert">{{ error() }}</div> }
      @if (mensaje()) { <div role="status" style="color: green; margin-bottom: 12px;">{{ mensaje() }}</div> }
      <div class="formulario-card">
        <h3>{{ editandoId() ? 'Editar Unidad' : 'Registrar Nueva Unidad' }}</h3>
        <form (submit)="guardarUnidad($event)">
          <label>Código interno <input type="text" [(ngModel)]="formCodigo" name="codigo" required maxlength="50" /></label>
          <label>Placa <input type="text" [(ngModel)]="formPlaca" name="placa" required maxlength="20" /></label>
          <label>Capacidad <input type="number" [(ngModel)]="formCapacidad" name="capacidad" required min="1" /></label>
          <label>Estado
            <select [(ngModel)]="formEstado" name="estado">
              <option value="operativa">Operativa</option>
              <option value="mantenimiento">Mantenimiento</option>
              <option value="fuera_de_servicio">Fuera de servicio</option>
            </select>
          </label>
          <button class="boton boton--fuerte" type="submit">{{ editandoId() ? 'Actualizar' : 'Crear' }}</button>
        </form>
      </div>
      <h2>Flota ({{ total() }})</h2>
      @for (u of unidades(); track u.id) {
        <div>{{ u.codigo }} - {{ u.placa }} - {{ u.estado }} <button (click)="editar(u)">Editar</button> <button (click)="desactivar(u.id)">Desactivar</button></div>
      }
    </section>
  `,
})
export class AdminUnidadesComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/unidades`;
  protected readonly unidades = signal<UnidadDto[]>([]);
  protected readonly total = signal(0);
  protected readonly error = signal('');
  protected readonly mensaje = signal('');
  protected editandoId = signal<string | null>(null);
  protected formCodigo = '';
  protected formPlaca = '';
<<<<<<< HEAD
  protected formCapacidad: number = 40;
=======
  protected formCapacidad = 40;
>>>>>>> develop
  protected formEstado: EstadoUnidad = 'operativa';

  ngOnInit(): void { this.cargarUnidades(); }
  protected cargarUnidades(): void {
    this.http.get<Paginado<UnidadDto>>(this.apiUrl).subscribe({
      next: (res) => { this.unidades.set(res.datos); this.total.set(res.total); },
      error: () => this.error.set('Error cargando unidades'),
    });
  }
  protected guardarUnidad(e: Event): void {
    e.preventDefault();
    const dto: CrearUnidadDto = { codigo: this.formCodigo, placa: this.formPlaca, capacidad: Number(this.formCapacidad), estado: this.formEstado };
    const id = this.editandoId();
    if (id) {
      this.http.put(`${this.apiUrl}/${id}`, dto).subscribe({ next: () => { this.cargarUnidades(); this.cancelarEdicion(); } });
    } else {
      this.http.post(this.apiUrl, dto).subscribe({ next: () => { this.cargarUnidades(); this.cancelarEdicion(); } });
    }
  }
  protected editar(u: UnidadDto): void {
    this.editandoId.set(u.id);
    this.formCodigo = u.codigo;
    this.formPlaca = u.placa;
    this.formCapacidad = u.capacidad;
    this.formEstado = u.estado;
  }
  protected cancelarEdicion(): void {
    this.editandoId.set(null);
    this.formCodigo = '';
    this.formPlaca = '';
    this.formCapacidad = 40;
    this.formEstado = 'operativa';
  }
  protected desactivar(id: string): void {
    this.http.patch(`${this.apiUrl}/${id}/desactivar`, {}).subscribe({ next: () => this.cargarUnidades() });
  }
}
