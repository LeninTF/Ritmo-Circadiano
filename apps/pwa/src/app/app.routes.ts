import { Route } from '@angular/router';
import { autenticadoGuard, rolGuard } from './auth/auth.guards';
import { consentimientoGuard } from './auth/flujo-registro.service';

export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', redirectTo: 'plataforma' },
  {
    path: 'plataforma',
    loadComponent: () =>
      import('./paginas/plataforma/plataforma.component').then(
        (m) => m.PlataformaComponent,
      ),
  },
  {
    path: 'consentimiento',
    loadComponent: () =>
      import('./auth/consentimiento.component').then(
        (m) => m.ConsentimientoComponent,
      ),
  },
  {
    path: 'registro',
    canActivate: [consentimientoGuard],
    loadComponent: () =>
      import('./auth/registro.component').then((m) => m.RegistroComponent),
  },
  {
    path: 'ingresar',
    loadComponent: () =>
      import('./auth/ingresar.component').then((m) => m.IngresarComponent),
  },
  {
    path: 'turnos',
    canActivate: [autenticadoGuard],
    loadComponent: () =>
      import('./paginas/turnos/turnos.component').then(
        (m) => m.TurnosComponent,
      ),
  },
  {
    path: 'indicadores',
    canActivate: [rolGuard('jefe_operaciones')],
    loadComponent: () =>
      import('./paginas/indicadores/indicadores.component').then(
        (m) => m.IndicadoresComponent,
      ),
  },
  {
    path: 'admin/parametros',
    canActivate: [rolGuard('administrador')],
    loadComponent: () =>
      import('./paginas/admin-parametros/admin-parametros.component').then(
        (m) => m.AdminParametrosComponent,
      ),
  },
  {
    path: 'admin/rutas',
    canActivate: [rolGuard('administrador')],
    loadComponent: () =>
      import('./paginas/admin-rutas/admin-rutas.component').then(
        (m) => m.AdminRutasComponent,
      ),
  },
  {
    path: 'admin/unidades',
    canActivate: [rolGuard('administrador')],
    loadComponent: () =>
      import('./paginas/admin-unidades/admin-unidades.component').then(
        (m) => m.AdminUnidadesComponent,
      ),
  },

  {
    path: 'plan',
    canActivate: [rolGuard('trabajador')],
    loadComponent: () =>
      import('./paginas/plan/plan.component').then((m) => m.PlanComponent),
  },
  {
    path: 'plan/:idTurno',
    canActivate: [rolGuard('trabajador')],
    loadComponent: () =>
      import('./paginas/plan/plan.component').then((m) => m.PlanComponent),
  },
  {
    path: 'cronotipo',
    canActivate: [rolGuard('trabajador')],
    loadComponent: () =>
      import('./paginas/circadiano/rmeq.component').then((m) => m.RmeqComponent),
  },
  {
    path: 'cafeina',
    canActivate: [rolGuard('trabajador')],
    loadComponent: () =>
      import('./paginas/cafeina/mi-consumo.component').then(
        (m) => m.MiConsumoComponent,
      ),
  },
  {
    path: 'cafeina/nuevo',
    canActivate: [rolGuard('trabajador')],
    loadComponent: () =>
      import('./paginas/cafeina/cafeina.component').then(
        (m) => m.CafeinaComponent,
      ),
  },
  {
    path: 'aptitud',
    canActivate: [rolGuard('trabajador')],
    loadComponent: () =>
      import('./paginas/aptitud/aptitud.component').then(
        (m) => m.AptitudComponent,
      ),
  },
  {
    path: 'despacho',
    canActivate: [rolGuard('despachador')],
    loadComponent: () =>
      import('./paginas/despacho/despacho-aptitud.component').then(
        (m) => m.DespachoAptitudComponent,
      ),
  },
  {
    path: 'historial',
    canActivate: [rolGuard('trabajador')],
    loadComponent: () => import('./paginas/historial/historial.component').then(m => m.HistorialComponent),
  },
  {
    path: 'diario',
    canActivate: [rolGuard('trabajador')],
    loadComponent: () =>
      import('./paginas/diario/diario.component').then(
        (m) => m.DiarioComponent,
      ),
  },
];
