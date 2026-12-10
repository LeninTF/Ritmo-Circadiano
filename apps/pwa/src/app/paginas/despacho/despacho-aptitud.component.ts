import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import type {
  EstadoOperativoTrabajadorDto,
  GuardiaRetenDto,
  ProponerReasignacionDto,
} from '@circadiano/contracts';
import { SemaforoAptitudComponent } from '../../compartido/semaforo-aptitud/semaforo-aptitud.component';
import { TarjetaComponent } from '../../compartido/tarjeta/tarjeta.component';
import { ESTILOS_FORMULARIO } from '../../auth/estilos-formulario';
import { fechaLocal } from '../aptitud/aptitud.service';
import { DespachoService } from './despacho.service';

// El 401 lo resuelve el authInterceptor (renueva o cierra la sesión).
const MENSAJE_POR_ESTADO: Record<number, string> = {
  0: 'Sin conexión. No se pudo consultar.',
  400: 'Revisa la fecha y el código.',
  403: 'Esta vista es solo para el despachador.',
};

/** T02 / SC-07 / RN10 / RN12: vista operativa estricta del despachador y propuesta de reasignación. */
@Component({
  selector: 'app-despacho-aptitud',
  imports: [ReactiveFormsModule, SemaforoAptitudComponent, TarjetaComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    ESTILOS_FORMULARIO,
    `
      .pagina { display: grid; gap: 14px; }
      .lista { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
      .fila { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; }
      .fila .participante { font-size: 0.875rem; font-weight: 600; color: var(--color-texto); }
      .meta { font-size: 0.8125rem; color: var(--color-texto-2); }
      .acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
      .enlace-wa { min-height: 44px; display: inline-flex; align-items: center; padding: 0 10px; font-size: 0.875rem; font-weight: 600; color: var(--color-primario); text-decoration: none; }
      .boton-sec { min-height: 44px; padding: 0 12px; font: inherit; font-size: 0.875rem; font-weight: 600; color: var(--color-texto); background: var(--color-superficie-2); border: 1px solid var(--color-borde); border-radius: var(--radio-boton); cursor: pointer; }
      .exito { font-size: 0.875rem; color: var(--color-ok-texto); }
    `,
  ],
  template: `
    <section class="pagina">
      <h1>Estado operativo del día</h1>
      <p>Solo muestra indicador de registro del día, color del semáforo, lista de guardia (retén) y enlace operativo wa.me, sin datos clínicos.</p>

      <app-tarjeta>
        <form [formGroup]="formulario" (ngSubmit)="consultar()">
          <label for="fecha">
            Fecha
            <input type="date" id="fecha" formControlName="fecha" />
          </label>
          <label for="codigo">
            Código de participante (P01)
            <input type="text" id="codigo" formControlName="codigo" placeholder="Todos" autocomplete="off" />
          </label>
          <button class="boton" type="submit" [disabled]="consultando() || formulario.invalid">Consultar</button>
        </form>
        @if (error()) {
          <p class="error" role="alert">{{ error() }}</p>
        }
      </app-tarjeta>

      @if (trabajadores().length > 0) {
        <app-tarjeta>
          <h2>Estado operativo</h2>
          <ul class="lista">
            @for (t of trabajadores(); track $index) {
              <li class="fila">
                <div>
                  <span class="participante">{{ t.codigo }}</span>
                  <span class="meta"> · Registro: {{ t.registroDelDia }}</span>
                </div>
                <div class="acciones">
                  @if (t.color) {
                    <app-semaforo-aptitud [color]="t.color" />
                  } @else {
                    <span class="meta">Sin evaluar</span>
                  }
                  @if (t.enlaceOperativo) {
                    <a class="enlace-wa" [href]="t.enlaceOperativo" target="_blank" rel="noopener noreferrer">wa.me</a>
                  }
                  @if (t.color === 'rojo' && listaGuardia().length > 0) {
                    <button type="button" class="boton-sec" (click)="abrirReasignacion(t)">Proponer reasignación</button>
                  }
                </div>
              </li>
            }
          </ul>
        </app-tarjeta>
      } @else if (consultado() && !error()) {
        <app-tarjeta>
          <p role="status">Nadie ha compartido su resultado para esta búsqueda.</p>
        </app-tarjeta>
      }

      <app-tarjeta>
        <h2>Lista de guardia (retén)</h2>
        @if (listaGuardia().length > 0) {
          <ul class="lista lista-guardia">
            @for (g of listaGuardia(); track g.idUsuario) {
              <li class="fila">
                <div>
                  <span class="participante">{{ g.codigo }}</span>
                  <span class="meta"> · {{ g.disponible ? 'Disponible' : 'No disponible' }}</span>
                </div>
                @if (g.enlaceOperativo) {
                  <a class="enlace-wa" [href]="g.enlaceOperativo" target="_blank" rel="noopener noreferrer">wa.me</a>
                }
              </li>
            }
          </ul>
        } @else if (consultado() && !error()) {
          <p class="meta">Sin personal de retén registrado para esta fecha.</p>
        }
      </app-tarjeta>

      @if (trabajadorSeleccionado(); as seleccionado) {
        <app-tarjeta>
          <h2>Proponer reasignación · {{ seleccionado.codigo }}</h2>
          <form [formGroup]="formReasignacion" (ngSubmit)="enviarReasignacion()">
            <label for="reten">
              Trabajador de retén
              <select id="reten" formControlName="idTrabajadorReten">
                @for (g of listaGuardia(); track g.idUsuario) {
                  <option [value]="g.idUsuario">{{ g.codigo }}</option>
                }
              </select>
            </label>
            <label for="idTurno">
              Turno (UUID)
              <input type="text" id="idTurno" formControlName="idTurno" />
            </label>
            <label for="motivo">
              Motivo operativo (RN12)
              <input type="text" id="motivo" formControlName="motivo" />
            </label>
            <div class="acciones">
              <button class="boton" type="submit" [disabled]="enviandoReasignacion() || formReasignacion.invalid">
                Enviar propuesta
              </button>
              <button type="button" class="boton-sec" (click)="cerrarReasignacion()">Cancelar</button>
            </div>
          </form>
        </app-tarjeta>
      }

      @if (avisoReasignacion()) {
        <p class="exito" role="status">{{ avisoReasignacion() }}</p>
      }
    </section>
  `,
})
export class DespachoAptitudComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly despachoService = inject(DespachoService);

  protected readonly formulario = this.fb.group({
    fecha: [fechaLocal(new Date()), [Validators.required]],
    codigo: ['', [Validators.maxLength(10)]],
  });

  protected readonly formReasignacion = this.fb.group({
    idTrabajadorReten: ['', [Validators.required]],
    idTurno: ['', [Validators.required]],
    motivo: ['Cobertura operativa por semáforo rojo (RN12)', [Validators.required, Validators.maxLength(250)]],
  });

  protected readonly trabajadores = signal<readonly EstadoOperativoTrabajadorDto[]>([]);
  protected readonly listaGuardia = signal<readonly GuardiaRetenDto[]>([]);
  protected readonly consultando = signal(false);
  protected readonly consultado = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly trabajadorSeleccionado = signal<EstadoOperativoTrabajadorDto | null>(null);
  protected readonly enviandoReasignacion = signal(false);
  protected readonly avisoReasignacion = signal<string | null>(null);

  constructor() {
    void this.consultar();
  }

  protected async consultar(): Promise<void> {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { fecha, codigo } = this.formulario.getRawValue();
    const codigoLimpio = codigo.trim().toUpperCase();

    this.consultando.set(true);
    this.error.set(null);
    try {
      const respuesta = await firstValueFrom(
        this.despachoService.consultarEstadoOperativo(fecha, codigoLimpio || undefined),
      );
      this.trabajadores.set(respuesta.trabajadores);
      this.listaGuardia.set(respuesta.listaGuardia);
    } catch (e: unknown) {
      this.trabajadores.set([]);
      this.listaGuardia.set([]);
      this.error.set(
        (e instanceof HttpErrorResponse && MENSAJE_POR_ESTADO[e.status]) || 'No se pudo consultar. Inténtalo de nuevo.',
      );
    } finally {
      this.consultando.set(false);
      this.consultado.set(true);
    }
  }

  protected abrirReasignacion(trabajador: EstadoOperativoTrabajadorDto): void {
    const primerReten = this.listaGuardia().find((g) => g.disponible) ?? this.listaGuardia()[0];
    this.trabajadorSeleccionado.set(trabajador);
    this.avisoReasignacion.set(null);
    this.formReasignacion.reset({
      idTrabajadorReten: primerReten?.idUsuario ?? '',
      idTurno: trabajador.idTurno ?? '',
      motivo: 'Cobertura operativa por semáforo rojo (RN12)',
    });
  }

  protected cerrarReasignacion(): void {
    this.trabajadorSeleccionado.set(null);
  }

  protected async enviarReasignacion(): Promise<void> {
    const seleccionado = this.trabajadorSeleccionado();
    if (!seleccionado || this.formReasignacion.invalid) {
      this.formReasignacion.markAllAsTouched();
      return;
    }
    const { idTrabajadorReten, idTurno, motivo } = this.formReasignacion.getRawValue();
    const dto: ProponerReasignacionDto = {
      idTrabajadorOriginal: seleccionado.idUsuario,
      idTrabajadorReten,
      idTurno,
      motivo: motivo.trim(),
    };

    this.enviandoReasignacion.set(true);
    this.error.set(null);
    try {
      const respuesta = await firstValueFrom(this.despachoService.proponerReasignacion(dto));
      this.avisoReasignacion.set(`Propuesta registrada (${respuesta.idPropuesta}).`);
      this.trabajadorSeleccionado.set(null);
    } catch (e: unknown) {
      this.error.set(
        (e instanceof HttpErrorResponse && MENSAJE_POR_ESTADO[e.status]) || 'No se pudo proponer la reasignación.',
      );
    } finally {
      this.enviandoReasignacion.set(false);
    }
  }
}
