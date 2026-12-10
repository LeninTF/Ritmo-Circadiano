# Graph Report - Ritmo-Circadiano  (2026-12-10)

## Corpus Check
- 372 files · ~180,027 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: (none) 10, .prisma 6, .scss 5)

## Summary
- 2561 nodes · 5576 edges · 171 communities (125 shown, 46 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 129 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b1ff06c8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- unidades.controller.ts
- sync.controller.ts
- CategoriaCronotipo
- RutaDto
- api/src/main.ts
- dependencies
- compilerOptions
- nx.json
- 6. Historias de usuario y criterios de aceptación
- scripts
- @nx/jest
- eslint.config.mjs
- engines
- constantes.ts
- domain/project.json
- compilerOptions
- compilerOptions
- contracts/project.json
- push.service.ts
- AuthController
- @nestjs/swagger
- contracts/src/index.ts
- CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)
- compilerOptions
- development
- api-e2e/project.json
- TurnosService
- UsuariosService
- compilerOptions
- copy-workspace-modules
- typecheck
- pwa/tsconfig.json
- prisma-generate
- sesion.service.ts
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
- TurnosComponent
- ngsw-config.json
- notificaciones.service.ts
- environment.production.ts
- jest-preset-angular
- api/tsconfig.json
- Roles
- rutas.controller.ts
- NotificacionesController
- overrides
- OfflineStoreService
- devDependencies
- package.json
- Constraints
- parametros.controller.ts
- jornada.ts
- PlanHoyComponent
- prisma.service.ts
- 2. Usuarios
- modulos/cafeina/cafeina.service.ts
- AuditInterceptor
- compilerOptions
- DespachoAptitudComponent
- PlanDiarioDto
- domain/tsconfig.lib.json
- compilerOptions
- targets
- Despliegue a produccion (dom 22 nov 2026)
- pwa/tsconfig.app.json
- contracts/tsconfig.lib.json
- pull_request_template.md
- test
- solar.ts
- typecheck
- circadiano.ts
- .getMe
- ColorSemaforo
- test
- salud.controller.ts
- configurations
- BebidaDto
- paginas/cafeina/cafeina.service.ts
- outbox.service.spec.ts
- UsuarioActual
- Staging del piloto
- modulos/indicadores/indicadores.service.ts
- diario/diario.service.ts
- Plan: Sistema de diseño del Figma en la PWA
- MASTER — CircaRuta (Transporte Cueva S.A.C.)
- App
- Auditable
- OutboxService
- modulos/aptitud/aptitud.service.ts
- plan-hoy.component.ts
- pwa-e2e/project.json
- optimization
- README.md
- PrismaService
- domain/src/aptitud.ts
- aptitud-cp12.e2e.spec.ts
- ProximoTurnoComponent
- CrearRutaDto
- IndicadoresComponent
- SPEC.md — Slice 01: Cuenta + Registro de cafeína
- DiarioController
- AdminRutasComponent
- .crearAptitud
- IngestaCafeinaRespuestaDto
- offline/offline-store.service.ts
- PRODUCT.md — CircaRuta
- plan.ts
- .eliminar
- 1. Respaldos
- diario.component.ts
- sync-queue.ts
- Auditoría de release — 2026-10-25
- ngsw-config.spec.ts
- lww-policy.ts
- AuthService
- AptitudComponent
- CafeinaService
- aptitud.component.ts
- contracts/tsconfig.spec.json
- ConsultarResumenCafeinaDto
- CafeinaController
- @angular/core
- Entorno
- Escaneo OWASP ZAP baseline: 23 oct 2026
- backup-bd.sh
- restaurar-bd.sh
- CrearAptitudDto
- LoginDto
- OperacionesService
- exportacion.service.ts
- CrearIngestaCafeinaBodyDto
- RefrescarTokenDto
- Smoke test del piloto (v0.9.0-piloto)
- RegistroService
- areas.controller.ts
- modulos/cafeina/cafeina.service.ts
- PlanificadorPrueba
- plataforma/auth/auth.service.ts
- assertKAnonymity
- pwa-e2e/tsconfig.json
- turnos.component.spec.ts
- mi-consumo.component.spec.ts
- RegistroDto
- PlanService
- Cuentas de prueba por rol (solo local y staging)
- Tareas: Sistema de diseño PWA
- app.module.ts
- soporte.ts
- identidad.ts
- domain/src/index.ts
- auth.ts
- 6. Restricciones

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 104 edges
2. `@angular/core` - 87 edges
3. `PrismaService` - 74 edges
4. `@angular/common` - 49 edges
5. `OfflineStoreService` - 44 edges
6. `UsuarioJwtPayload` - 44 edges
7. `Roles()` - 41 edges
8. `@nestjs/swagger` - 41 edges
9. `UsuarioActual` - 35 edges
10. `environment` - 33 edges

## Surprising Connections (you probably didn't know these)
- `7. Offline (RNF03)` --references--> `OutboxService`  [INFERRED]
  CLAUDE.md → apps/pwa/src/app/core/offline/outbox.service.ts
- `Fase 2 — Componentes compartidos (dueño I4)` --references--> `ColorSemaforo`  [INFERRED]
  tasks/plan.md → libs/contracts/src/semaforo.ts
- `Fase 2 — Componentes compartidos` --references--> `ColorSemaforo`  [INFERRED]
  tasks/todo.md → libs/contracts/src/semaforo.ts
- `4. Vertical slices (dueños de código)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts
- `6. Privacidad y seguridad (obligatorio · Ley N.° 29733)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts

## Import Cycles
- None detected.

## Communities (171 total, 46 thin omitted)

### Community 0 - "unidades.controller.ts"
Cohesion: 0.05
Nodes (12): ActualizarUnidadDto, ESTADOS_UNIDAD, CrearUnidadDto, ESTADOS_UNIDAD, UnidadesController, UnidadesModule, UnidadesService, AdminUnidadesComponent (+4 more)

### Community 1 - "sync.controller.ts"
Cohesion: 0.07
Nodes (24): IngestaSyncHandler, SyncController, SyncHandlerRegistry, UnknownSyncHandlerError, InvalidSyncBatchError, FakeHandler, SyncOrchestratorService, SYNC_DOMAIN_IDEMPOTENCY (+16 more)

### Community 2 - "CategoriaCronotipo"
Cohesion: 0.12
Nodes (9): CrearPerfilCronotipoDto, Pregunta, RmeqComponent, CategoriaCronotipo, RespuestasRmeq, RangoRmeq, clasificarCronotipo(), clasificarCronotipoDesdeRespuestas() (+1 more)

### Community 3 - "RutaDto"
Cohesion: 0.14
Nodes (3): RutasController, RutasService, RutaDto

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

### Community 13 - "constantes.ts"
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
Cohesion: 0.11
Nodes (8): GuiaInstalacionIosComponent, AnfitrionComponent, PushService, ResultadoSuscripcion, RUTA_POR_TIPO, AVISO_PUSH, PlanComponent, @angular/service-worker

### Community 21 - "@nestjs/swagger"
Cohesion: 0.09
Nodes (8): ActualizarTurnoDto, ConfirmarTurnoDto, CrearTurnoDto, GESTIONAN_TURNOS, TURNO_ASIGNADO, class-transformer, class-validator, @nestjs/swagger

### Community 22 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (10): DIARIO_REPOSITORY, DiarioService, IDiarioRepository, FakeDiarioRepository, DiarioSyncHandler, aRespuesta(), PrismaDiarioRepository, ConsultaDiarioFiltroDto (+2 more)

### Community 23 - "CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.15
Nodes (12): Estado, 0. Carga de contexto bajo demanda (no precargar), 11. Protocolo MCP de Notion (estado vivo), 12. CONSTRAINTS.md (límites duros), 13. graphify, 14. Sistema de diseño (fuente: Figma "Gestor Circadiano — Prototipo PWA"), 2. Stack, 3. Comandos (+4 more)

### Community 24 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+4 more)

### Community 25 - "development"
Cohesion: 0.20
Nodes (10): development, buildTarget, extractLicenses, optimization, sourceMap, configurations, continuous, defaultConfiguration (+2 more)

### Community 26 - "api-e2e/project.json"
Cohesion: 0.14
Nodes (13): dependsOn, executor, options, outputs, implicitDependencies, name, jestConfig, passWithNoTests (+5 more)

### Community 27 - "TurnosService"
Cohesion: 0.13
Nodes (9): parametros(), TurnosService, ActualizarTurnoDto, CrearRutaDto, CrearTurnoDto, EliminarTurnoRespuestaDto, ImportarTurnosRespuestaDto, TrabajadorResumenDto (+1 more)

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

### Community 34 - "sesion.service.ts"
Cohesion: 0.07
Nodes (23): PreferenciaTema, Tema, autenticadoGuard(), rolGuard(), estado, ruta, authInterceptor(), conToken() (+15 more)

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
Cohesion: 0.40
Nodes (3): { join }, { NxAppWebpackPlugin }, @nx/webpack

### Community 42 - "historial.component.ts"
Cohesion: 0.13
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

### Community 48 - "TurnosComponent"
Cohesion: 0.17
Nodes (4): TurnosComponent, rangoTurnoLima(), semanaDe(), sumarDias()

### Community 49 - "ngsw-config.json"
Cohesion: 0.40
Nodes (4): assetGroups, dataGroups, index, $schema

### Community 50 - "notificaciones.service.ts"
Cohesion: 0.23
Nodes (4): NotificacionesService, TurnoAsignadoNotificacionListener, @nestjs/schedule, web-push

### Community 54 - "api/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, esModuleInterop, extends, files, include, ../../tsconfig.base.json, references

### Community 55 - "Roles"
Cohesion: 0.11
Nodes (3): ConsultarTurnosDto, OperacionesController, Roles()

### Community 56 - "rutas.controller.ts"
Cohesion: 0.16
Nodes (4): ActualizarRutaDto, RutasModule, ActualizarRutaDto, Paginado

### Community 57 - "NotificacionesController"
Cohesion: 0.10
Nodes (4): NotificacionesController, CrearSuscripcionPushDto, EncolarNotificacionDto, NotificacionRespuestaDto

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

### Community 63 - "parametros.controller.ts"
Cohesion: 0.10
Nodes (7): ActualizarParametroDto, ParametrosController, ParametroEditable, PARAMETROS_EDITABLES, ParametrosService, ActualizarParametroDto, ParametroSistemaDto

### Community 64 - "jornada.ts"
Cohesion: 0.19
Nodes (9): BloqueConduccion, detectarTurnoNocturno(), horaLima(), horasEnVentana(), ValidacionDescansoResultado, ValidacionJornadaInput, ValidacionJornadaResultado, validarDescansoMinimo() (+1 more)

### Community 66 - "prisma.service.ts"
Cohesion: 0.13
Nodes (13): CircadianoModule, CronotipoService, aFecha(), aIso(), diaIso(), PlanesService, TurnoParaPlan, UbicacionService (+5 more)

### Community 67 - "2. Usuarios"
Cohesion: 0.67
Nodes (3): 2. Usuarios, Usuario principal: conductor (rol `trabajador`), Usuarios secundarios

### Community 68 - "modulos/cafeina/cafeina.service.ts"
Cohesion: 0.17
Nodes (20): 4. Vertical slices (dueños de código), CafeinaActiva, calcularCafeinaActiva(), calcularHoraCorte(), ConsumoDia, residual(), resolverSemivida(), resumirConsumoPorDia() (+12 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, module, moduleResolution, outDir, target, types, extends, files (+2 more)

### Community 72 - "PlanDiarioDto"
Cohesion: 0.18
Nodes (7): ConsumoItem, horaLima(), mensajeCafeinaActiva(), INICIAL_DIA, MiConsumoComponent, NOMBRE_DIA, PlanDiarioDto

### Community 73 - "domain/tsconfig.lib.json"
Cohesion: 0.22
Nodes (8): compilerOptions, declaration, outDir, types, exclude, extends, include, ./tsconfig.json

### Community 74 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, outDir, types, extends, include, ./tsconfig.json

### Community 75 - "targets"
Cohesion: 0.25
Nodes (8): configurations, defaultConfiguration, executor, outputs, executor, targets, build, lint

### Community 76 - "Despliegue a produccion (dom 22 nov 2026)"
Cohesion: 0.24
Nodes (10): 10. Flujo Git y validación pre-PR, Arquitectura de produccion, Calendario, Despliegue a produccion (dom 22 nov 2026), Ensayo (vie 20 nov), Migraciones, Paso a paso del dia (👤), Rollback (+2 more)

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

### Community 81 - "solar.ts"
Cohesion: 0.25
Nodes (4): DESFASE_LIMA_H, EventosSolares, fechaLima(), suncalc

### Community 82 - "typecheck"
Cohesion: 0.29
Nodes (7): commands, parallel, typecheck, cache, executor, inputs, options

### Community 83 - "circadiano.ts"
Cohesion: 0.10
Nodes (28): calcularPlanLocal(), 9. Convenciones de nomenclatura, TipoTurnoPlan, addH(), addMin(), aIso(), aPlanDiarioDto(), calcularCorteCafeina() (+20 more)

### Community 84 - ".getMe"
Cohesion: 0.10
Nodes (4): ConsultarHistorialDto, HistorialController, HistorialService, HistorialRespuestaDto

### Community 85 - "ColorSemaforo"
Cohesion: 0.27
Nodes (7): FilaAptitud, ConsultarDespachoRequest, CrearAptitudRequest, CrearAptitudResponse, EvaluacionDespacho, IAptitud, ColorSemaforo

### Community 86 - "test"
Cohesion: 0.33
Nodes (6): jestConfig, tsConfig, test, executor, options, outputs

### Community 87 - "salud.controller.ts"
Cohesion: 0.22
Nodes (4): PrismaHealthIndicator, SaludController, SaludModule, @nestjs/terminus

### Community 88 - "configurations"
Cohesion: 0.40
Nodes (5): development, production, buildTarget, buildTarget, configurations

### Community 89 - "BebidaDto"
Cohesion: 0.12
Nodes (7): CafeinaComponent, Icono, ICONOS, BEBIDAS, errorRegistro(), RegistroCafeina, BebidaDto

### Community 90 - "paginas/cafeina/cafeina.service.ts"
Cohesion: 0.16
Nodes (15): aFechaReciente(), aItemLocal(), esperarConTope(), fechaLima(), FORMATO_HORA, IngestaLocal, IngestaLocalConFecha, MiConsumo (+7 more)

### Community 94 - "outbox.service.spec.ts"
Cohesion: 0.12
Nodes (18): CONNECTIVITY_PROVIDER_TOKEN, IConnectivityProvider, CLOCK_TOKEN, IClock, OUTBOX_RETRY_POLICY_TOKEN, OUTBOX_RETRY_SCHEDULER_TOKEN, OutboxRetryPolicy, EnqueueOutboxInput (+10 more)

### Community 95 - "UsuarioActual"
Cohesion: 0.12
Nodes (4): CircadianoController, ConsultarEventosSolaresDto, ConsultarFechaDto, PerfilCronotipoDto

### Community 96 - "Staging del piloto"
Cohesion: 0.29
Nodes (6): Pasos que requieren una persona (cuentas), Pendiente conocido, Resumen, Rollback, Staging del piloto, Verificacion (despues del despliegue)

### Community 97 - "modulos/indicadores/indicadores.service.ts"
Cohesion: 0.13
Nodes (8): IndicadoresController, AdherenciaRow, CafeinaRow, DescansoRow, IndicadoresPanelData, IndicadoresService, UniqueUserRow, RespuestaAgregada

### Community 98 - "diario/diario.service.ts"
Cohesion: 0.29
Nodes (6): aPayloadDiario(), DiarioService, EstadoGuardadoDiario, FormularioDiario, FORMULARIO, DiarioSyncPayload

### Community 99 - "Plan: Sistema de diseño del Figma en la PWA"
Cohesion: 0.22
Nodes (8): Contexto, Dependencias, Fase 1 — Fundamentos, Fase 2 — Componentes compartidos (dueño I4), Fase 3 — Pantallas (en paralelo tras Checkpoint 2), Plan: Sistema de diseño del Figma en la PWA, Preguntas abiertas, Riesgos

### Community 100 - "MASTER — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.17
Nodes (12): 1. Principios, 2. Referencias y qué tomamos de cada una, 3.1 Tema claro (igual a §14, con dos correcciones de contraste), 3.2 Modo nocturno de bajo brillo **Δ §14**, 3. Color, 4. Tipografía, 5. Espaciado, forma y tamaño táctil, 6. Patrones clave (+4 more)

### Community 101 - "App"
Cohesion: 0.22
Nodes (4): App, appConfig, appRoutes, @angular/platform-browser

### Community 104 - "modulos/aptitud/aptitud.service.ts"
Cohesion: 0.27
Nodes (3): AptitudModule, AptitudService, ConsultarDespachoResponse

### Community 105 - "plan-hoy.component.ts"
Cohesion: 0.13
Nodes (9): ChipComponent, AnfitrionComponent, MicroTarjetaComponent, ALTURA_BARRA, dentro(), FORMATO_HORA, TipoBarra, tipoDeHora() (+1 more)

### Community 107 - "pwa-e2e/project.json"
Cohesion: 0.14
Nodes (14): executor, options, implicitDependencies, name, command, projectType, $schema, sourceRoot (+6 more)

### Community 108 - "optimization"
Cohesion: 0.33
Nodes (6): fonts, scripts, styles, optimization, inlineCritical, minify

### Community 110 - "PrismaService"
Cohesion: 0.06
Nodes (9): UsuarioEliminadoCafeinaListener, UsuarioEliminadoCircadianoListener, UsuarioEliminadoOperacionesListener, CAMPOS_ADMIN, UsuariosService, UsuarioEliminadoTrabajadorListener, PrismaService, USUARIO_ELIMINADO (+1 more)

### Community 111 - "domain/src/aptitud.ts"
Cohesion: 0.22
Nodes (10): MotivoAptitud, AptitudPresalidaInvalidaError, calcularAptitudPresalida(), colorDivulgableAlDespachador(), EntradaAptitudPresalida, exigirFinito(), ResultadoAptitudPresalida, SOMNOLENCIA_MAX (+2 more)

### Community 112 - "aptitud-cp12.e2e.spec.ts"
Cohesion: 0.12
Nodes (19): MockDelegado, ConsultaAptitud, USUARIOS, OpcionesAuditoria, tokens, PruebaController, SECRETO, JwtAuthGuard (+11 more)

### Community 116 - "SPEC.md — Slice 01: Cuenta + Registro de cafeína"
Cohesion: 0.18
Nodes (11): 0. Cómo usar este documento, 10. Pruebas, 11. Estado y Definición de terminado, 1. Objetivo, 2. Alcance, 3. Convenciones, 4. Catálogos, 5. Modelo de datos (+3 more)

### Community 120 - "IngestaCafeinaRespuestaDto"
Cohesion: 0.33
Nodes (3): 1. Arquitectura y SOLID, CrearIngestaCafeinaDto, IngestaCafeinaRespuestaDto

### Community 121 - "offline/offline-store.service.ts"
Cohesion: 0.15
Nodes (14): decodificarJwt(), DEFAULT_DB_NAME, DexieDb, DEXIE_DB_TOKEN, MockSessionProvider, crearSesionOffline(), crearTransporteSync(), ESTADO_POR_RESULTADO (+6 more)

### Community 122 - "PRODUCT.md — CircaRuta"
Cohesion: 0.17
Nodes (12): 1. Propósito, 3. Contexto de uso, 4. Tareas clave (por orden de importancia), 5. Voz y tono, 7. Gestión del proyecto, 8. Evidencia y supuestos, 9. Cómo saber si funciona `[POR CONFIRMAR metas]`, Evidence on Hand (+4 more)

### Community 123 - "plan.ts"
Cohesion: 0.09
Nodes (11): CrearUbicacionDto, GenerarPlanDto, GeoService, CrearUbicacionDto, EVENTO_PLAN_GENERADO, GenerarPlanDto, PlanGeneradoEvento, RecordatorioDelPlan (+3 more)

### Community 125 - "1. Respaldos"
Cohesion: 0.25
Nodes (7): 1. Respaldos, 2. Monitoreo, 3. Pendientes humanos, Backups y monitoreo del piloto, Prueba de restauracion (una vez por semana), Respaldo diario, Restaurar staging tras un incidente

### Community 127 - "sync-queue.ts"
Cohesion: 0.29
Nodes (8): filtrarColaPorUsuario(), MAX_QUEUE_RETRIES, QueueOperation, ReconcileQueueResult, reconciliarColaSincronizacion(), RejectedOperation, ServerBatchResponse, ServerOperationResult

### Community 128 - "Auditoría de release — 2026-10-25"
Cohesion: 0.25
Nodes (7): 1. Módulos y dueños, 3. Verificación técnica, 5–6. Operaciones Notion aplicadas, Auditoría de release — 2026-10-25, Deuda técnica transversal, Pendientes manuales, Resumen ejecutivo

### Community 129 - "ngsw-config.spec.ts"
Cohesion: 0.25
Nodes (4): CompiledNgswJson, config, DataGroup, NgswConfig

### Community 130 - "lww-policy.ts"
Cohesion: 0.39
Nodes (6): LwwComparisonInput, LwwResolutionAction, LwwResolutionResult, parseTimestamp(), resolverConflictoLww(), sonPayloadsEquivalentes()

### Community 134 - "aptitud.component.ts"
Cohesion: 0.06
Nodes (29): ConsentimientoComponent, ESTILOS_FORMULARIO, consentimientoGuard(), FlujoRegistroService, IngresarComponent, escribir(), obtener(), CARGOS (+21 more)

### Community 135 - "contracts/tsconfig.spec.json"
Cohesion: 0.25
Nodes (7): compilerOptions, module, outDir, types, extends, include, ./tsconfig.json

### Community 138 - "@angular/core"
Cohesion: 0.14
Nodes (12): AdminParametrosComponent, AptitudService, fechaLocal(), AHORA, NOMBRE_CATEGORIA, PREGUNTAS_RMEQ, IndicadoresService, PanelIndicadoresResponse (+4 more)

### Community 140 - "Escaneo OWASP ZAP baseline: 23 oct 2026"
Cohesion: 0.40
Nodes (4): API: `https://ritmo-circadiano.onrender.com`, Escaneo OWASP ZAP baseline: 23 oct 2026, Pendiente, PWA: `https://ritmo-circadiano-pwa.lenin7777-lt.workers.dev`

### Community 146 - "OperacionesService"
Cohesion: 0.14
Nodes (4): TurnoAsignadoListener, OperacionesService, rangoFechas(), TurnoAsignadoEvento

### Community 147 - "exportacion.service.ts"
Cohesion: 0.09
Nodes (14): ExportacionController, aCsv(), celda(), COLUMNAS_SQL, ExportacionService, FilaExportacion, FORMATO, filas() (+6 more)

### Community 150 - "Smoke test del piloto (v0.9.0-piloto)"
Cohesion: 0.22
Nodes (8): 0. Previo, 1. Instalacion, 2. Recorrido (RF01 → RF11), 3. Offline (RNF03), 4. Notificaciones (RF10), 5. Seguridad minima, Resultado y release, Smoke test del piloto (v0.9.0-piloto)

### Community 152 - "areas.controller.ts"
Cohesion: 0.16
Nodes (4): AreasController, AreasService, AuthModule, AreaDto

### Community 153 - "modulos/cafeina/cafeina.service.ts"
Cohesion: 0.30
Nodes (3): BebidasController, CafeinaService, ResidualCafeinaRespuestaDto

### Community 155 - "plataforma/auth/auth.service.ts"
Cohesion: 0.13
Nodes (15): SEGUNDOS_POR_UNIDAD, segundosDeExpira(), BASE, validarEntorno(), RefrescoPayload, SECRETO, Checklist de seguridad RNF04, Como repetir la revision (+7 more)

### Community 157 - "assertKAnonymity"
Cohesion: 0.50
Nodes (3): 6. Privacidad y seguridad (obligatorio · Ley N.° 29733), 2–4. Matriz de requerimientos y diagnóstico, assertKAnonymity()

### Community 158 - "pwa-e2e/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, types, extends, include, ../../tsconfig.base.json

### Community 159 - "turnos.component.spec.ts"
Cohesion: 0.20
Nodes (4): ExcesoJornada, NOMBRES_DIA, RUTA, T01

### Community 160 - "mi-consumo.component.spec.ts"
Cohesion: 0.40
Nodes (5): resumenLocal(), AHORA, conConsumo(), EN_COLA, ENVIADO

### Community 163 - "Cuentas de prueba por rol (solo local y staging)"
Cohesion: 0.50
Nodes (3): Cuentas de prueba por rol (solo local y staging), Permisos esperados (verificados contra la API), Staging (Render)

### Community 164 - "Tareas: Sistema de diseño PWA"
Cohesion: 0.40
Nodes (4): Fase 1 — Fundamentos, Fase 2 — Componentes compartidos, Fase 3 — Pantallas, Tareas: Sistema de diseño PWA

### Community 166 - "app.module.ts"
Cohesion: 0.13
Nodes (10): CafeinaModule, HistorialModule, IndicadoresModule, NotificacionesModule, OperacionesModule, PlataformaModule, SyncModule, TrabajadorModule (+2 more)

### Community 167 - "soporte.ts"
Cohesion: 0.20
Nodes (12): contarOutbox(), crearCuentaEIngresar(), generarFechasLima(), leerOutbox(), obtenerAccessToken(), OperacionOutbox, claveDe(), correoDe() (+4 more)

### Community 171 - "identidad.ts"
Cohesion: 0.19
Nodes (11): AREAS, crearSiNoExiste(), CuentaDemo, CUENTAS_DEMO, Rol, sembrarAdministrador(), sembrarCuentasDemo(), sembrarIdentidad() (+3 more)

### Community 174 - "domain/src/index.ts"
Cohesion: 0.13
Nodes (13): OrigenPlan, planServidor, turno, TURNO, EstadoVistaTurno, MENSAJE_POR_ESTADO, ProximoTurnoService, ConfirmacionTurnoPayload (+5 more)

### Community 177 - "auth.ts"
Cohesion: 0.18
Nodes (7): ROLES_PERMITIDOS, ActualizarUsuarioAdminDto, ActualizarUsuarioAdminDto, ESTADOS_USUARIO, EstadoUsuario, Rol, ROLES

### Community 179 - "6. Restricciones"
Cohesion: 0.40
Nodes (5): 6. Restricciones, Accesibilidad, Calendario, Privacidad, Técnicas

## Knowledge Gaps
- **66 isolated node(s):** `../../tsconfig.base.json`, `./tsconfig.json`, `./tsconfig.json`, `../../tsconfig.base.json`, `./tsconfig.json` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1190 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `aptitud-cp12.e2e.spec.ts` to `unidades.controller.ts`, `sync.controller.ts`, `api/src/main.ts`, `exportacion.service.ts`, `@nestjs/swagger`, `contracts/src/index.ts`, `areas.controller.ts`, `modulos/cafeina/cafeina.service.ts`, `plataforma/auth/auth.service.ts`, `app.module.ts`, `auth.ts`, `notificaciones.service.ts`, `rutas.controller.ts`, `package.json`, `parametros.controller.ts`, `prisma.service.ts`, `salud.controller.ts`, `modulos/indicadores/indicadores.service.ts`, `modulos/aptitud/aptitud.service.ts`, `PrismaService`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `./tsconfig.json`, `./tsconfig.json` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `unidades.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.053555750658472345 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `BebidaDto`, `mi-consumo.component.spec.ts`, `sesion.service.ts`, `diario.component.ts`, `diario/diario.service.ts`, `App`, `aptitud.component.ts`, `PlanDiarioDto`, `plan-hoy.component.ts`, `historial.component.ts`, `domain/src/index.ts`, `push.service.ts`, `offline/offline-store.service.ts`, `paginas/cafeina/cafeina.service.ts`, `package.json`, `outbox.service.spec.ts`, `turnos.component.spec.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `sync.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06557377049180328 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `CategoriaCronotipo` be split into smaller, more focused modules?**
  _Cohesion score 0.12318840579710146 - nodes in this community are weakly interconnected._