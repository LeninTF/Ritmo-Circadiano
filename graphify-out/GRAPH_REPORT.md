# Graph Report - Ritmo-Circadiano  (2026-12-10)

## Corpus Check
- 450 files · ~205,029 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 28 file(s) not represented in the graph (top: (none) 11, .prisma 6, .scss 5)

## Summary
- 2784 nodes · 6045 edges · 201 communities (131 shown, 70 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 141 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d8417bde`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- unidades.controller.ts
- sync.controller.ts
- CategoriaCronotipo
- @nestjs/common
- api/src/main.ts
- dependencies
- compilerOptions
- nx.json
- 6. Historias de usuario y criterios de aceptación
- scripts
- @nx/jest
- eslint.config.mjs
- engines
- Component
- domain/project.json
- compilerOptions
- compilerOptions
- contracts/project.json
- push.service.ts
- AuthService
- operaciones.controller.ts
- modulos/historial/historial.service.ts
- RutaDto
- compilerOptions
- development
- api-e2e/project.json
- operaciones.dto.ts
- @nestjs/common
- compilerOptions
- copy-workspace-modules
- typecheck
- pwa/tsconfig.json
- prisma-generate
- @angular/router
- serve
- pwa/project.json
- api/project.json
- targets
- compilerOptions
- prune-lockfile
- registro-sueno-contrato.spec.ts
- historial.component.ts
- options
- api-e2e/tsconfig.json
- options
- production
- Roles
- ngsw-config.json
- AuthService
- environment.production.ts
- jest-preset-angular
- api/tsconfig.json
- CrearTurnoDto
- paginas-auth.spec.ts
- NotificacionesController
- overrides
- OfflineStoreService
- devDependencies
- package.json
- Constraints
- parametros.controller.ts
- NotificacionesService
- plan-hoy.component.ts
- planes.service.ts
- 2. Usuarios
- cafeina.ts
- Rutas
- compilerOptions
- aptitud.component.ts
- PrismaService
- domain/tsconfig.lib.json
- compilerOptions
- targets
- ConsultarEventosSolaresDto
- pwa/tsconfig.app.json
- contracts/tsconfig.lib.json
- pull_request_template.md
- test
- Publica
- typecheck
- offline-store.service.ts
- paginas/cafeina/cafeina.service.ts
- aptitud.component.ts
- test
- auth.e2e.spec.ts
- configurations
- cafeina.component.ts
- outbox.service.spec.ts
- UsuarioActual
- Staging del piloto
- modulos/indicadores/indicadores.service.ts
- diario/diario.service.ts
- CrearRetenDto
- MASTER — CircaRuta (Transporte Cueva S.A.C.)
- PlanDiarioDto
- CrearAptitudDto
- OutboxService
- app.module.ts
- notificaciones.service.ts
- pwa-e2e/project.json
- optimization
- README.md
- CrearUnidadDto
- offline-store.service.ts
- UsuarioJwtPayload
- ProximoTurnoComponent
- .getMe
- Paginado
- SPEC.md — Slice 01: Cuenta + Registro de cafeína
- reasignacion.controller.ts
- CrearUbicacionDto
- .crearAptitud
- salidas.controller.ts
- sesion.service.ts
- PRODUCT.md — CircaRuta
- contracts/src/index.ts
- plataforma.module.ts
- 1. Respaldos
- reten.controller.ts
- sync-queue.ts
- DiarioController
- ngsw-config.spec.ts
- lww-policy.ts
- CrearUnidadDto
- domain/src/aptitud.ts
- CrearPerfilCronotipoDto
- app.routes.ts
- contracts/tsconfig.spec.json
- LoginDto
- CafeinaController
- @angular/core
- identidad.ts
- Escaneo OWASP ZAP baseline: 23 oct 2026
- backup-bd.sh
- restaurar-bd.sh
- .crearAptitud
- auth.interceptor.ts
- planes.service.ts
- dotenv
- RutasService
- operaciones.service.ts
- Smoke test del piloto (v0.9.0-piloto)
- Despliegue a produccion (dom 22 nov 2026)
- AreasService
- ReasignacionService
- outbox.service.ts
- Entorno
- auth.controller.ts
- .registrarIngesta
- pwa-e2e/tsconfig.json
- CrearIngestaCafeinaBodyDto
- Plan: Sistema de diseño del Figma en la PWA
- .obtenerPanel
- parametros.controller.ts
- Cuentas de prueba por rol (solo local y staging)
- plan.ts
- AdminUnidadesComponent
- operaciones.module.ts
- soporte.ts
- CafeinaService
- Auditoría de release — 2026-10-25
- ConsultarResumenCafeinaDto
- CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)
- turnos.component.spec.ts
- 15. Gobernanza, alcance, riesgos y registro de cambios (T07 · v1.1)
- @angular/core
- mi-consumo.component.spec.ts
- usuarios-admin.controller.ts
- 6. Restricciones
- PlanService
- assertKAnonymity
- .soloJefe
- AdminParametrosComponent
- DespachoAptitudComponent
- Checklist de seguridad RNF04

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 117 edges
2. `@angular/core` - 87 edges
3. `PrismaService` - 83 edges
4. `Roles()` - 52 edges
5. `@angular/common` - 49 edges
6. `@nestjs/swagger` - 48 edges
7. `OfflineStoreService` - 44 edges
8. `UsuarioJwtPayload` - 44 edges
9. `UsuarioActual` - 37 edges
10. `Auditable` - 35 edges

## Surprising Connections (you probably didn't know these)
- `7. Offline (RNF03)` --references--> `OutboxService`  [INFERRED]
  CLAUDE.md → apps/pwa/src/app/core/offline/outbox.service.ts
- `Matriz de riesgos` --references--> `OutboxService`  [INFERRED]
  CLAUDE.md → apps/pwa/src/app/core/offline/outbox.service.ts
- `Fase 2 — Componentes compartidos (dueño I4)` --references--> `ColorSemaforo`  [INFERRED]
  tasks/plan.md → libs/contracts/src/semaforo.ts
- `Fase 2 — Componentes compartidos` --references--> `ColorSemaforo`  [INFERRED]
  tasks/todo.md → libs/contracts/src/semaforo.ts
- `4. Vertical slices (dueños de código)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts

## Import Cycles
- None detected.

## Communities (201 total, 70 thin omitted)

### Community 0 - "unidades.controller.ts"
Cohesion: 0.08
Nodes (6): ActualizarUnidadDto, UnidadesController, UnidadesModule, UnidadesService, Paginado, UnidadDto

### Community 1 - "sync.controller.ts"
Cohesion: 0.07
Nodes (23): SyncController, SyncHandlerRegistry, UnknownSyncHandlerError, InvalidSyncBatchError, FakeHandler, SyncOrchestratorService, SYNC_DOMAIN_IDEMPOTENCY, SyncDomainIdempotency (+15 more)

### Community 2 - "CategoriaCronotipo"
Cohesion: 0.26
Nodes (6): Pregunta, RmeqComponent, RespuestasRmeq, clasificarCronotipo(), clasificarCronotipoDesdeRespuestas(), sumarRespuestasRmeq()

### Community 3 - "@nestjs/common"
Cohesion: 0.25
Nodes (5): BebidasController, CafeinaService, IngestaSyncHandler, ResidualCafeinaRespuestaDto, @nestjs/common

### Community 4 - "api/src/main.ts"
Cohesion: 0.33
Nodes (3): AppModule, helmet, @nestjs/platform-express

### Community 5 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, @angular/common, @angular/compiler, @angular/core, @angular/forms, @angular/platform-browser, @angular/platform-browser-dynamic, @angular/router (+25 more)

### Community 6 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compileOnSave, compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, importHelpers, lib, module (+15 more)

### Community 7 - "nx.json"
Cohesion: 0.06
Nodes (31): analytics, cache, dependsOn, inputs, dependsOn, ci, codeCoverage, ci (+23 more)

### Community 8 - "6. Historias de usuario y criterios de aceptación"
Cohesion: 0.33
Nodes (6): 6. Historias de usuario y criterios de aceptación, HU-01 · Crear cuenta (I1, existente), HU-02 · Iniciar y cerrar sesión (I1, existente), HU-03 · Registrar consumo (`/cafeina/nuevo`), HU-04 · Ver mi consumo (`/cafeina`, pestaña Cafeína), HU-05 · Eliminar un registro

### Community 9 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, check:coverage-domain, check:lint, check:secrets, check:types, db:setup

### Community 13 - "Component"
Cohesion: 0.17
Nodes (22): CATEGORIA_RMEQ_SIN_RESPUESTA, CONDUCCION_MAX_ACUMULADA_H, CONDUCCION_MAX_DIURNA_H, CONDUCCION_MAX_NOCTURNA_H, CONDUCCION_VENTANA_H, CORTE_CAFEINA_ANTES_DORMIR_H, HORA_FIN_NOCTURNO, HORA_INICIO_NOCTURNO (+14 more)

### Community 14 - "domain/project.json"
Cohesion: 0.11
Nodes (18): name, commands, jestConfig, parallel, projectType, $schema, sourceRoot, tags (+10 more)

### Community 15 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+6 more)

### Community 16 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+6 more)

### Community 17 - "contracts/project.json"
Cohesion: 0.09
Nodes (22): executor, options, name, command, commands, jestConfig, parallel, projectType (+14 more)

### Community 18 - "push.service.ts"
Cohesion: 0.08
Nodes (15): AuthService, CARGOS, MENSAJES, RANGOS_EDAD, SEXOS, GuiaInstalacionIosComponent, AnfitrionComponent, PushService (+7 more)

### Community 19 - "AuthService"
Cohesion: 0.06
Nodes (7): AuthController, AuthService, LoginDto, RegistroDto, Publica(), AuthTokens, LoginDto

### Community 21 - "operaciones.controller.ts"
Cohesion: 0.11
Nodes (4): ActualizarTurnoDto, ConsultarTurnosDto, CrearTurnoDto, GESTIONAN_TURNOS

### Community 22 - "modulos/historial/historial.service.ts"
Cohesion: 0.09
Nodes (12): HistorialService, DIARIO_REPOSITORY, DiarioService, IDiarioRepository, FakeDiarioRepository, DiarioSyncHandler, aRespuesta(), PrismaDiarioRepository (+4 more)

### Community 23 - "RutaDto"
Cohesion: 0.06
Nodes (9): ActualizarRutaDto, CrearRutaDto, RutasController, RutasModule, RutasService, AdminRutasComponent, ActualizarRutaDto, CrearRutaDto (+1 more)

### Community 24 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+4 more)

### Community 25 - "development"
Cohesion: 0.20
Nodes (10): development, buildTarget, extractLicenses, optimization, sourceMap, configurations, continuous, defaultConfiguration (+2 more)

### Community 26 - "api-e2e/project.json"
Cohesion: 0.14
Nodes (13): dependsOn, executor, options, outputs, implicitDependencies, name, jestConfig, passWithNoTests (+5 more)

### Community 27 - "operaciones.dto.ts"
Cohesion: 0.05
Nodes (29): ExcesoJornada, NOMBRES_DIA, TurnosComponent, rangoTurnoLima(), semanaDe(), sumarDias(), parametros(), TurnosService (+21 more)

### Community 28 - "@nestjs/common"
Cohesion: 0.22
Nodes (17): calcularPlanLocal(), addH(), addMin(), aIso(), aPlanDiarioDto(), calcularCorteCafeina(), DELTA_CRONOTIPO_MIN, derivarRecordatorios() (+9 more)

### Community 29 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, outDir, types, extends, include, ./tsconfig.json

### Community 30 - "copy-workspace-modules"
Cohesion: 0.25
Nodes (8): cache, dependsOn, executor, options, outputs, buildTarget, options, copy-workspace-modules

### Community 31 - "typecheck"
Cohesion: 0.25
Nodes (8): commands, parallel, typecheck, cache, dependsOn, executor, inputs, options

### Community 32 - "pwa/tsconfig.json"
Cohesion: 0.12
Nodes (16): angularCompilerOptions, enableI18nLegacyMessageIdFormat, strictInjectionParameters, strictInputAccessModifiers, strictTemplates, compilerOptions, emitDecoratorMetadata, isolatedModules (+8 more)

### Community 33 - "prisma-generate"
Cohesion: 0.29
Nodes (7): command, cache, executor, inputs, options, outputs, prisma-generate

### Community 34 - "@angular/router"
Cohesion: 0.20
Nodes (7): IngresarComponent, IconoPestana, INICIO_POR_ROL, Pestana, PESTANAS_POR_ROL, PESTANAS_TRABAJADOR, pestanasDe()

### Community 35 - "serve"
Cohesion: 0.29
Nodes (7): runBuildTargetDependencies, continuous, defaultConfiguration, dependsOn, executor, options, serve

### Community 36 - "pwa/project.json"
Cohesion: 0.29
Nodes (6): name, prefix, projectType, $schema, sourceRoot, tags

### Community 37 - "api/project.json"
Cohesion: 0.33
Nodes (5): name, projectType, $schema, sourceRoot, tags

### Community 38 - "targets"
Cohesion: 0.33
Nodes (6): dependsOn, dependsOn, executor, targets, build, prune

### Community 39 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, outDir, types, extends, include, ./tsconfig.json

### Community 40 - "prune-lockfile"
Cohesion: 0.40
Nodes (5): cache, dependsOn, executor, outputs, prune-lockfile

### Community 41 - "registro-sueno-contrato.spec.ts"
Cohesion: 0.50
Nodes (3): { join }, { NxAppWebpackPlugin }, @nx/webpack

### Community 42 - "historial.component.ts"
Cohesion: 0.12
Nodes (8): HistorialComponent, dia, fechaCivil(), HistorialGraficoComponent, HistorialService, PeriodoHistorial, HistorialDiaDto, chart.js

### Community 44 - "options"
Cohesion: 0.29
Nodes (7): buildTarget, spa, staticFilePath, continuous, executor, options, serve-static

### Community 45 - "api-e2e/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, esModuleInterop, extends, files, include, ../../tsconfig.base.json, references

### Community 46 - "options"
Cohesion: 0.33
Nodes (6): options, assets, browser, inlineStyleLanguage, outputPath, styles

### Community 47 - "production"
Cohesion: 0.33
Nodes (6): production, budgets, buildTarget, fileReplacements, outputHashing, serviceWorker

### Community 48 - "Roles"
Cohesion: 0.21
Nodes (5): ReasignacionController, RetenController, SalidasController, Auditable, Roles()

### Community 49 - "ngsw-config.json"
Cohesion: 0.40
Nodes (4): assetGroups, dataGroups, index, $schema

### Community 54 - "api/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, esModuleInterop, extends, files, include, ../../tsconfig.base.json, references

### Community 56 - "paginas-auth.spec.ts"
Cohesion: 0.13
Nodes (7): ConsentimientoComponent, escribir(), obtener(), RegistroComponent, crearJwtPrueba(), PlataformaComponent, montar()

### Community 58 - "overrides"
Cohesion: 0.15
Nodes (13): vite, ajv, picomatch, js-yaml, undici, overrides, @angular/build, @angular-devkit/core@19.0.1 (+5 more)

### Community 59 - "OfflineStoreService"
Cohesion: 0.14
Nodes (7): OfflineStoreService, Diario, EventoSolar, Ingesta, Outbox, Plan, Turno

### Community 60 - "devDependencies"
Cohesion: 0.03
Nodes (58): devDependencies, ajv, @angular/build, @angular/cli, @angular/compiler-cli, @angular-devkit/core, @angular-devkit/schematics, angular-eslint (+50 more)

### Community 61 - "package.json"
Cohesion: 0.04
Nodes (55): license, name, private, version, ajv, @angular/build, @angular/cli, @angular/compiler (+47 more)

### Community 62 - "Constraints"
Cohesion: 0.25
Nodes (7): Constraints, Enforced with numbers, Exceptions, Exceptions, Floor (always enforced, blocks immediately), Measured, not yet enforced, Not set up (and why)

### Community 64 - "NotificacionesService"
Cohesion: 0.14
Nodes (13): AvisoRelevoInput, AvisoRelevoResultado, BloqueConduccion, detectarTurnoNocturno(), horaLima(), horasEnVentana(), LimitesJornada, ValidacionDescansoResultado (+5 more)

### Community 65 - "plan-hoy.component.ts"
Cohesion: 0.13
Nodes (10): ChipComponent, AnfitrionComponent, MicroTarjetaComponent, ALTURA_BARRA, dentro(), FORMATO_HORA, TipoBarra, tipoDeHora() (+2 more)

### Community 66 - "planes.service.ts"
Cohesion: 0.17
Nodes (8): CircadianoModule, CronotipoService, aFecha(), aIso(), diaIso(), PlanesService, TurnoParaPlan, UbicacionService

### Community 67 - "2. Usuarios"
Cohesion: 0.67
Nodes (3): 2. Usuarios, Usuario principal: conductor (rol `trabajador`), Usuarios secundarios

### Community 68 - "cafeina.ts"
Cohesion: 0.18
Nodes (20): 4. Vertical slices (dueños de código), CafeinaActiva, calcularCafeinaActiva(), calcularHoraCorte(), ConsumoDia, residual(), resolverSemivida(), resumirConsumoPorDia() (+12 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, module, moduleResolution, outDir, target, types, extends, files (+2 more)

### Community 71 - "aptitud.component.ts"
Cohesion: 0.10
Nodes (10): ESTILOS_FORMULARIO, ESTADOS, SemaforoAptitudComponent, AnfitrionComponent, TarjetaComponent, IdPaso, MENSAJE_POR_ESTADO, Paso (+2 more)

### Community 72 - "PrismaService"
Cohesion: 0.12
Nodes (4): ParametroEditable, PARAMETROS_EDITABLES, ParametrosService, PrismaService

### Community 73 - "domain/tsconfig.lib.json"
Cohesion: 0.22
Nodes (8): compilerOptions, declaration, outDir, types, exclude, extends, include, ./tsconfig.json

### Community 74 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, outDir, types, extends, include, ./tsconfig.json

### Community 75 - "targets"
Cohesion: 0.25
Nodes (8): configurations, defaultConfiguration, executor, outputs, executor, targets, build, lint

### Community 77 - "pwa/tsconfig.app.json"
Cohesion: 0.25
Nodes (7): compilerOptions, outDir, types, exclude, extends, include, ./tsconfig.json

### Community 78 - "contracts/tsconfig.lib.json"
Cohesion: 0.25
Nodes (7): compilerOptions, declaration, outDir, types, extends, include, ./tsconfig.json

### Community 79 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Checklist de Verificación y Calidad, Descripción, Notas Adicionales / Evidencias, Tipo de Cambio

### Community 80 - "test"
Cohesion: 0.29
Nodes (7): jestConfig, passWithNoTests, test, dependsOn, executor, options, outputs

### Community 81 - "Publica"
Cohesion: 0.11
Nodes (13): ConfiguracionMotor, ParametrosTurno, CFG, SOLAR_ICA, TURNO_DIURNO, TURNO_NOCTURNO, DESFASE_LIMA_H, VERSION_ALGORITMO_PLAN (+5 more)

### Community 82 - "typecheck"
Cohesion: 0.29
Nodes (7): commands, parallel, typecheck, cache, executor, inputs, options

### Community 83 - "offline-store.service.ts"
Cohesion: 0.18
Nodes (8): DEFAULT_DB_NAME, DexieDb, DEXIE_DB_TOKEN, MockSessionProvider, SesionPrueba, ISessionProvider, SESSION_PROVIDER_TOKEN, dexie

### Community 84 - "paginas/cafeina/cafeina.service.ts"
Cohesion: 0.16
Nodes (15): aFechaReciente(), aItemLocal(), esperarConTope(), fechaLima(), FORMATO_HORA, IngestaLocal, IngestaLocalConFecha, MiConsumo (+7 more)

### Community 85 - "aptitud.component.ts"
Cohesion: 0.22
Nodes (8): FilaAptitud, ConsultarDespachoRequest, ConsultarDespachoResponse, EvaluacionDespacho, IAptitud, MotivoAptitud, ColorSemaforo, ResultadoAptitudPresalida

### Community 86 - "test"
Cohesion: 0.33
Nodes (6): jestConfig, tsConfig, test, executor, options, outputs

### Community 87 - "auth.e2e.spec.ts"
Cohesion: 0.22
Nodes (5): SECRETO, PrismaHealthIndicator, SaludController, SaludModule, @nestjs/terminus

### Community 88 - "configurations"
Cohesion: 0.40
Nodes (5): development, production, buildTarget, buildTarget, configurations

### Community 89 - "cafeina.component.ts"
Cohesion: 0.12
Nodes (7): CafeinaComponent, Icono, ICONOS, BEBIDAS, errorRegistro(), RegistroCafeina, BebidaDto

### Community 94 - "outbox.service.spec.ts"
Cohesion: 0.11
Nodes (12): CONNECTIVITY_PROVIDER_TOKEN, IConnectivityProvider, CLOCK_TOKEN, IClock, IOutboxRetryScheduler, OUTBOX_RETRY_POLICY_TOKEN, OUTBOX_RETRY_SCHEDULER_TOKEN, OutboxRetryPolicy (+4 more)

### Community 95 - "UsuarioActual"
Cohesion: 0.19
Nodes (4): CircadianoController, UsuarioActual, PerfilCronotipoDto, EventoSolarDto

### Community 96 - "Staging del piloto"
Cohesion: 0.29
Nodes (6): Pasos que requieren una persona (cuentas), Pendiente conocido, Resumen, Rollback, Staging del piloto, Verificacion (despues del despliegue)

### Community 97 - "modulos/indicadores/indicadores.service.ts"
Cohesion: 0.14
Nodes (8): IndicadoresController, IndicadoresModule, AdherenciaRow, CafeinaRow, DescansoRow, IndicadoresPanelData, IndicadoresService, UniqueUserRow

### Community 98 - "diario/diario.service.ts"
Cohesion: 0.17
Nodes (7): DiarioComponent, aPayloadDiario(), DiarioService, EstadoGuardadoDiario, FormularioDiario, FORMULARIO, DiarioSyncPayload

### Community 99 - "CrearRetenDto"
Cohesion: 0.09
Nodes (9): CrearReasignacionDto, CrearRetenDto, CrearSalidaDto, CrearSuscripcionPushDto, EncolarNotificacionDto, NotificacionRespuestaDto, TIPO_RECORDATORIO_APTITUD, TipoNotificacion (+1 more)

### Community 100 - "MASTER — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.17
Nodes (12): 1. Principios, 2. Referencias y qué tomamos de cada una, 3.1 Tema claro (igual a §14, con dos correcciones de contraste), 3.2 Modo nocturno de bajo brillo **Δ §14**, 3. Color, 4. Tipografía, 5. Espaciado, forma y tamaño táctil, 6. Patrones clave (+4 more)

### Community 101 - "PlanDiarioDto"
Cohesion: 0.18
Nodes (7): ConsumoItem, horaLima(), mensajeCafeinaActiva(), INICIAL_DIA, MiConsumoComponent, NOMBRE_DIA, PlanDiarioDto

### Community 104 - "app.module.ts"
Cohesion: 0.24
Nodes (6): CafeinaModule, HistorialModule, NotificacionesModule, SyncModule, TrabajadorModule, @nestjs/schedule

### Community 105 - "notificaciones.service.ts"
Cohesion: 0.09
Nodes (7): NotificacionesService, RELEVO_CONDUCCION_PORT, RelevoConduccionNoDisponibleAdapter, RelevoConduccionPort, TramoConduccionActivo, TurnoAsignadoNotificacionListener, web-push

### Community 107 - "pwa-e2e/project.json"
Cohesion: 0.14
Nodes (14): executor, options, implicitDependencies, name, command, projectType, $schema, sourceRoot (+6 more)

### Community 108 - "optimization"
Cohesion: 0.33
Nodes (6): fonts, scripts, styles, optimization, inlineCritical, minify

### Community 110 - "CrearUnidadDto"
Cohesion: 0.11
Nodes (8): UsuarioEliminadoCafeinaListener, UsuarioEliminadoCircadianoListener, CAMPOS_ADMIN, UsuariosService, UsuarioEliminadoTrabajadorListener, USUARIO_ELIMINADO, UsuarioEliminadoEvento, @nestjs/event-emitter

### Community 111 - "offline-store.service.ts"
Cohesion: 0.29
Nodes (8): AptitudPresalidaInvalidaError, calcularAptitudPresalida(), colorDivulgableAlDespachador(), EntradaAptitudPresalida, exigirFinito(), SOMNOLENCIA_MAX, SOMNOLENCIA_MIN, base

### Community 112 - "UsuarioJwtPayload"
Cohesion: 0.12
Nodes (19): MockDelegado, ConsultaAptitud, USUARIOS, OpcionesAuditoria, tokens, JwtAuthGuard, ES_PUBLICA, ROLES_PERMITIDOS (+11 more)

### Community 116 - "SPEC.md — Slice 01: Cuenta + Registro de cafeína"
Cohesion: 0.18
Nodes (11): 0. Cómo usar este documento, 10. Pruebas, 11. Estado y Definición de terminado, 1. Objetivo, 2. Alcance, 3. Convenciones, 4. Catálogos, 5. Modelo de datos (+3 more)

### Community 118 - "CrearUbicacionDto"
Cohesion: 0.18
Nodes (4): CrearUbicacionDto, GeoService, CrearUbicacionDto, UbicacionDto

### Community 120 - "salidas.controller.ts"
Cohesion: 0.11
Nodes (4): AsignarSalidaDto, GESTIONAN_SALIDAS, SalidasModule, SalidasService

### Community 121 - "sesion.service.ts"
Cohesion: 0.09
Nodes (11): App, PreferenciaTema, Tema, decodificarJwt(), estaVigente(), PayloadJwt, SesionService, TokensGuardados (+3 more)

### Community 122 - "PRODUCT.md — CircaRuta"
Cohesion: 0.17
Nodes (12): 1. Propósito, 3. Contexto de uso, 4. Tareas clave (por orden de importancia), 5. Voz y tono, 7. Gestión del proyecto, 8. Evidencia y supuestos, 9. Cómo saber si funciona `[POR CONFIRMAR metas]`, Evidence on Hand (+4 more)

### Community 123 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (12): GenerarPlanDto, ESTADOS_UNIDAD, ESTADOS_UNIDAD, ConsultaDiarioFiltroDto, ErrorApiDto, GenerarPlanDto, ActualizarUnidadDto, CrearUnidadDto (+4 more)

### Community 125 - "1. Respaldos"
Cohesion: 0.25
Nodes (7): 1. Respaldos, 2. Monitoreo, 3. Pendientes humanos, Backups y monitoreo del piloto, Prueba de restauracion (una vez por semana), Respaldo diario, Restaurar staging tras un incidente

### Community 127 - "sync-queue.ts"
Cohesion: 0.29
Nodes (8): filtrarColaPorUsuario(), MAX_QUEUE_RETRIES, QueueOperation, ReconcileQueueResult, reconciliarColaSincronizacion(), RejectedOperation, ServerBatchResponse, ServerOperationResult

### Community 129 - "ngsw-config.spec.ts"
Cohesion: 0.25
Nodes (4): CompiledNgswJson, config, DataGroup, NgswConfig

### Community 130 - "lww-policy.ts"
Cohesion: 0.39
Nodes (6): LwwComparisonInput, LwwResolutionAction, LwwResolutionResult, parseTimestamp(), resolverConflictoLww(), sonPayloadsEquivalentes()

### Community 134 - "app.routes.ts"
Cohesion: 0.35
Nodes (6): autenticadoGuard(), rolGuard(), estado, ruta, consentimientoGuard(), FlujoRegistroService

### Community 135 - "contracts/tsconfig.spec.json"
Cohesion: 0.25
Nodes (7): compilerOptions, module, outDir, types, extends, include, ./tsconfig.json

### Community 138 - "@angular/core"
Cohesion: 0.12
Nodes (19): crearSesionOffline(), crearTransporteSync(), ESTADO_POR_RESULTADO, proveerOffline(), OPERACION, AptitudService, fechaLocal(), AHORA (+11 more)

### Community 139 - "identidad.ts"
Cohesion: 0.26
Nodes (9): AREAS, crearSiNoExiste(), CuentaDemo, CUENTAS_DEMO, Rol, sembrarAdministrador(), sembrarCuentasDemo(), sembrarIdentidad() (+1 more)

### Community 140 - "Escaneo OWASP ZAP baseline: 23 oct 2026"
Cohesion: 0.40
Nodes (4): API: `https://ritmo-circadiano.onrender.com`, Escaneo OWASP ZAP baseline: 23 oct 2026, Pendiente, PWA: `https://ritmo-circadiano-pwa.lenin7777-lt.workers.dev`

### Community 145 - "auth.interceptor.ts"
Cohesion: 0.26
Nodes (8): appConfig, appRoutes, authInterceptor(), conToken(), esDeLaApi(), esPublica(), RUTAS_PUBLICAS, @angular/platform-browser

### Community 146 - "planes.service.ts"
Cohesion: 0.15
Nodes (9): CategoriaCronotipo, EVENTO_PLAN_GENERADO, PlanGeneradoEvento, RecordatorioDelPlan, TipoRecordatorioPlan, TipoTurnoPlan, VentanaTemporalDto, ResultadoPlan (+1 more)

### Community 147 - "dotenv"
Cohesion: 0.07
Nodes (14): ExportacionController, aCsv(), celda(), COLUMNAS_SQL, ExportacionService, FilaExportacion, FORMATO, filas() (+6 more)

### Community 148 - "RutasService"
Cohesion: 0.40
Nodes (4): Fase 1 — Fundamentos, Fase 2 — Componentes compartidos, Fase 3 — Pantallas, Tareas: Sistema de diseño PWA

### Community 149 - "operaciones.service.ts"
Cohesion: 0.10
Nodes (9): AptitudModule, AptitudService, calcularHorasSuenoEnVentana(), TurnoAsignadoListener, OperacionesModule, OperacionesService, rangoFechas(), TURNO_ASIGNADO (+1 more)

### Community 150 - "Smoke test del piloto (v0.9.0-piloto)"
Cohesion: 0.22
Nodes (8): 0. Previo, 1. Instalacion, 2. Recorrido (RF01 → RF11), 3. Offline (RNF03), 4. Notificaciones (RF10), 5. Seguridad minima, Resultado y release, Smoke test del piloto (v0.9.0-piloto)

### Community 151 - "Despliegue a produccion (dom 22 nov 2026)"
Cohesion: 0.24
Nodes (10): 10. Flujo Git y validación pre-PR, Arquitectura de produccion, Calendario, Despliegue a produccion (dom 22 nov 2026), Ensayo (vie 20 nov), Migraciones, Paso a paso del dia (👤), Rollback (+2 more)

### Community 152 - "AreasService"
Cohesion: 0.18
Nodes (3): AreasController, AreasService, AreaDto

### Community 154 - "outbox.service.ts"
Cohesion: 0.47
Nodes (7): EnqueueOutboxInput, SYNC_TRANSPORT_TOKEN, SyncTransportRequest, SyncTransportResponse, OutboxOperation, OutboxPayload, OutboxStatus

### Community 156 - "auth.controller.ts"
Cohesion: 0.14
Nodes (12): SEGUNDOS_POR_UNIDAD, segundosDeExpira(), BASE, validarEntorno(), RefrescoPayload, SECRETO, RegistroService, RegistroDto (+4 more)

### Community 157 - ".registrarIngesta"
Cohesion: 0.33
Nodes (3): 1. Arquitectura y SOLID, CrearIngestaCafeinaDto, IngestaCafeinaRespuestaDto

### Community 158 - "pwa-e2e/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, types, extends, include, ../../tsconfig.base.json

### Community 160 - "Plan: Sistema de diseño del Figma en la PWA"
Cohesion: 0.22
Nodes (8): Contexto, Dependencias, Fase 1 — Fundamentos, Fase 2 — Componentes compartidos (dueño I4), Fase 3 — Pantallas (en paralelo tras Checkpoint 2), Plan: Sistema de diseño del Figma en la PWA, Preguntas abiertas, Riesgos

### Community 162 - "parametros.controller.ts"
Cohesion: 0.32
Nodes (3): ActualizarParametroDto, ActualizarParametroDto, ParametroSistemaDto

### Community 163 - "Cuentas de prueba por rol (solo local y staging)"
Cohesion: 0.50
Nodes (3): Cuentas de prueba por rol (solo local y staging), Permisos esperados (verificados contra la API), Staging (Render)

### Community 166 - "operaciones.module.ts"
Cohesion: 0.17
Nodes (5): ReasignacionModule, RetenModule, UsuarioEliminadoOperacionesListener, PlataformaModule, PrismaModule

### Community 167 - "soporte.ts"
Cohesion: 0.20
Nodes (12): contarOutbox(), crearCuentaEIngresar(), generarFechasLima(), leerOutbox(), obtenerAccessToken(), OperacionOutbox, claveDe(), correoDe() (+4 more)

### Community 169 - "Auditoría de release — 2026-10-25"
Cohesion: 0.25
Nodes (7): 1. Módulos y dueños, 3. Verificación técnica, 5–6. Operaciones Notion aplicadas, Auditoría de release — 2026-10-25, Deuda técnica transversal, Pendientes manuales, Resumen ejecutivo

### Community 171 - "CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.15
Nodes (12): Estado, 0. Carga de contexto bajo demanda (no precargar), 11. Protocolo MCP de Notion (estado vivo), 12. CONSTRAINTS.md (límites duros), 13. graphify, 14. Sistema de diseño (fuente: Figma "Gestor Circadiano — Prototipo PWA"), 2. Stack, 3. Comandos (+4 more)

### Community 173 - "15. Gobernanza, alcance, riesgos y registro de cambios (T07 · v1.1)"
Cohesion: 0.29
Nodes (7): 15. Gobernanza, alcance, riesgos y registro de cambios (T07 · v1.1), Fuera de alcance, Matriz de riesgos, Modelo de datos ERD07+ (SC-07 a SC-10), Registro de cambios (Changelog), Reglas actualizadas y nuevas (T02–T06, SC-07–SC-10), Roles operativos y visibilidad (T02 / SC-07)

### Community 174 - "@angular/core"
Cohesion: 0.14
Nodes (12): OrigenPlan, planServidor, turno, TURNO, EstadoVistaTurno, MENSAJE_POR_ESTADO, ProximoTurnoService, ConfirmacionTurnoPayload (+4 more)

### Community 175 - "mi-consumo.component.spec.ts"
Cohesion: 0.40
Nodes (5): resumenLocal(), AHORA, conConsumo(), EN_COLA, ENVIADO

### Community 177 - "usuarios-admin.controller.ts"
Cohesion: 0.09
Nodes (8): ActualizarUsuarioAdminDto, UsuariosAdminController, ActualizarUsuarioAdminDto, ESTADOS_USUARIO, EstadoUsuario, RefrescarTokenDto, UsuarioAdminDto, ROLES

### Community 179 - "6. Restricciones"
Cohesion: 0.40
Nodes (5): 6. Restricciones, Accesibilidad, Calendario, Privacidad, Técnicas

### Community 193 - "assertKAnonymity"
Cohesion: 0.50
Nodes (3): 6. Privacidad y seguridad (obligatorio · Ley N.° 29733), 2–4. Matriz de requerimientos y diagnóstico, assertKAnonymity()

## Knowledge Gaps
- **66 isolated node(s):** `./tsconfig.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json`, `./tsconfig.json` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1308 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **70 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `@angular/core` to `app.routes.ts`, `auth.interceptor.ts`, `push.service.ts`, `outbox.service.ts`, `operaciones.dto.ts`, `@angular/router`, `historial.component.ts`, `turnos.component.spec.ts`, `@angular/core`, `mi-consumo.component.spec.ts`, `paginas-auth.spec.ts`, `package.json`, `plan-hoy.component.ts`, `aptitud.component.ts`, `offline-store.service.ts`, `paginas/cafeina/cafeina.service.ts`, `cafeina.component.ts`, `outbox.service.spec.ts`, `diario/diario.service.ts`, `PlanDiarioDto`, `sesion.service.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **What connects `./tsconfig.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `unidades.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08305647840531562 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/common` to `unidades.controller.ts`, `sync.controller.ts`, `api/src/main.ts`, `dotenv`, `operaciones.service.ts`, `modulos/historial/historial.service.ts`, `RutaDto`, `operaciones.controller.ts`, `auth.controller.ts`, `parametros.controller.ts`, `operaciones.module.ts`, `usuarios-admin.controller.ts`, `package.json`, `planes.service.ts`, `PrismaService`, `auth.e2e.spec.ts`, `modulos/indicadores/indicadores.service.ts`, `app.module.ts`, `notificaciones.service.ts`, `CrearUnidadDto`, `UsuarioJwtPayload`, `reasignacion.controller.ts`, `salidas.controller.ts`, `contracts/src/index.ts`, `plataforma.module.ts`, `reten.controller.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `sync.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07199032062915911 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `Roles` to `DiarioController`, `sync.controller.ts`, `unidades.controller.ts`, `@nestjs/common`, `CafeinaController`, `dotenv`, `operaciones.controller.ts`, `modulos/historial/historial.service.ts`, `RutaDto`, `.obtenerPanel`, `parametros.controller.ts`, `usuarios-admin.controller.ts`, `CrearTurnoDto`, `NotificacionesController`, `parametros.controller.ts`, `planes.service.ts`, `.soloJefe`, `auth.e2e.spec.ts`, `UsuarioActual`, `modulos/indicadores/indicadores.service.ts`, `notificaciones.service.ts`, `UsuarioJwtPayload`, `.getMe`, `.crearAptitud`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._