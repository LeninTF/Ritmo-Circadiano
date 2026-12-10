import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';
import { fechaLocal } from '../aptitud/aptitud.service';
import { DespachoAptitudComponent } from './despacho-aptitud.component';

const URL_ESTADO_OPERATIVO = `${environment.apiUrl}/despacho/estado-operativo`;
const URL_REASIGNACIONES = `${environment.apiUrl}/despacho/reasignaciones`;

describe('DespachoAptitudComponent (T02, SC-07, RN10, RN12)', () => {
  let fixture: ComponentFixture<DespachoAptitudComponent>;
  let http: HttpTestingController;

  const pagina = () => fixture.nativeElement as HTMLElement;
  const consulta = (): TestRequest => http.expectOne((r) => r.method === 'GET' && r.url === URL_ESTADO_OPERATIVO);
  const estabilizar = async () => {
    await fixture.whenStable();
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DespachoAptitudComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(DespachoAptitudComponent);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('al abrir carga el estado operativo y lista de guardia del día local sin código', async () => {
    const req = consulta();
    expect(req.request.params.get('fecha')).toBe(fechaLocal(new Date()));
    expect(req.request.params.has('codigo')).toBe(false);
    req.flush({ fecha: fechaLocal(new Date()), trabajadores: [], listaGuardia: [] });
    await estabilizar();

    expect(pagina().querySelector<HTMLInputElement>('#fecha')?.value).toBe(fechaLocal(new Date()));
    expect(pagina().textContent).toContain('Nadie ha compartido su resultado');
    expect(pagina().textContent).toContain('Lista de guardia (retén)');
  });

  it('muestra indicador Sí/No, semáforo, wa.me y lista de guardia sin error de track', async () => {
    const avisos = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    consulta().flush({
      fecha: fechaLocal(new Date()),
      trabajadores: [
        { idUsuario: 'u-1', codigo: 'P01', registroDelDia: 'Sí', color: 'verde', semaforoAptitud: 'Verde', enlaceOperativo: 'https://wa.me/51999111222' },
        { idUsuario: 'u-1', codigo: 'P01', registroDelDia: 'Sí', color: 'rojo', semaforoAptitud: 'Rojo', enlaceOperativo: 'https://wa.me/51999111222', idTurno: 't-1' },
        { idUsuario: 'u-2', codigo: 'P02', registroDelDia: 'Sí', color: 'ambar', semaforoAptitud: 'Ámbar', enlaceOperativo: '' },
      ],
      listaGuardia: [
        { idUsuario: 'u-3', codigo: 'P03', disponible: true, enlaceOperativo: 'https://wa.me/51988777666' },
      ],
    });
    await estabilizar();

    expect(pagina().textContent).toContain('P01');
    expect(pagina().textContent).toContain('APTO');
    expect(pagina().textContent).toContain('NO APTO');
    expect(pagina().textContent).toContain('APTO CON MEDIDAS');
    expect(pagina().querySelector('.lista-guardia')?.textContent).toContain('P03');
    expect(pagina().querySelector('a[href="https://wa.me/51988777666"]')).not.toBeNull();
    expect(pagina().textContent).not.toMatch(/horasSueno|somnolencia|cafeina/i);
    expect(avisos).not.toHaveBeenCalled();
    avisos.mockRestore();
  });

  it('el filtro opcional envía el código normalizado y permite proponer reasignación', async () => {
    consulta().flush({ fecha: fechaLocal(new Date()), trabajadores: [], listaGuardia: [] });
    await estabilizar();

    const codigo = pagina().querySelector<HTMLInputElement>('#codigo') as HTMLInputElement;
    codigo.value = ' p01 ';
    codigo.dispatchEvent(new Event('input'));
    pagina().querySelector('form')?.dispatchEvent(new Event('submit'));

    const req = consulta();
    expect(req.request.params.get('codigo')).toBe('P01');
    req.flush({
      fecha: fechaLocal(new Date()),
      trabajadores: [
        { idUsuario: 'u-1', codigo: 'P01', registroDelDia: 'Sí', color: 'rojo', semaforoAptitud: 'Rojo', enlaceOperativo: '', idTurno: 't-1' },
      ],
      listaGuardia: [
        { idUsuario: 'u-3', codigo: 'P03', disponible: true, enlaceOperativo: '' },
      ],
    });
    await estabilizar();

    const btnProponer = [...pagina().querySelectorAll('button')].find((b) => b.textContent?.includes('Proponer reasignación'));
    expect(btnProponer).toBeDefined();
    btnProponer?.click();
    fixture.detectChanges();

    const formReasig = pagina().querySelectorAll('form')[1];
    formReasig?.dispatchEvent(new Event('submit'));

    const reqReasig = http.expectOne((r) => r.method === 'POST' && r.url === URL_REASIGNACIONES);
    expect(reqReasig.request.body).toEqual({
      idTrabajadorOriginal: 'u-1',
      idTrabajadorReten: 'u-3',
      idTurno: 't-1',
      motivo: 'Cobertura operativa por semáforo rojo (RN12)',
    });
    reqReasig.flush({
      idPropuesta: 'prop-1',
      idTrabajadorOriginal: 'u-1',
      idTrabajadorReten: 'u-3',
      idTurno: 't-1',
      motivo: 'Cobertura operativa por semáforo rojo (RN12)',
      estado: 'propuesta',
      creadaEn: '2026-10-24T12:00:00Z',
    });
    await estabilizar();
    expect(pagina().textContent).toContain('Propuesta registrada (prop-1)');
  });

  it('403 → mensaje del rol', async () => {
    consulta().flush(null, { status: 403, statusText: 'Forbidden' });
    await estabilizar();
    expect(pagina().textContent).toContain('Esta vista es solo para el despachador.');
  });
});

