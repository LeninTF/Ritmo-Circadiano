# Graph Report - Ritmo-Circadiano  (2026-12-10)

## Corpus Check
- 443 files · ~203,168 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: (none) 10, .prisma 6, .scss 5)

## Summary
- 2682 nodes · 5816 edges · 186 communities (113 shown, 73 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 137 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d1b8aa1a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActualizarUnidadDto
- sync.controller.ts
- CategoriaCronotipo
- RegistroService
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
- offline-store.service.ts
- sync-lote.dto.ts
- modulos/cafeina/cafeina.service.ts
- CLAUDE.md — Gestor Web Circadiano (Transporte Cueva S.A.C.)
- compilerOptions
- development
- api-e2e/project.json
- operaciones.dto.ts
- ColorSemaforo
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
- CrearRetenDto
- ngsw-config.json
- AuthService
- environment.production.ts
- jest-preset-angular
- api/tsconfig.json
- CrearTurnoDto
- ubicacion.service.ts
- NotificacionesController
- overrides
- OfflineStoreService
- devDependencies
- package.json
- Constraints
- parametros.controller.ts
- plan.ts
- plan-hoy.component.ts
- contracts/src/index.ts
- 2. Usuarios
- cafeina.ts
- Auditable
- compilerOptions
- UnidadesController
- UnidadDto
- domain/tsconfig.lib.json
- compilerOptions
- targets
- circadiano.controller.ts
- pwa/tsconfig.app.json
- contracts/tsconfig.lib.json
- pull_request_template.md
- test
- Publica
- typecheck
- circadiano.ts
- .getMe
- TurnosComponent
- test
- auth.e2e.spec.ts
- configurations
- BebidasController
- paginas/cafeina/cafeina.service.ts
- outbox.service.spec.ts
- UsuarioActual
- Staging del piloto
- modulos/indicadores/indicadores.service.ts
- Plan: Sistema de diseño del Figma en la PWA
- MASTER — CircaRuta (Transporte Cueva S.A.C.)
- App
- CrearAptitudDto
- OutboxService
- rutas.controller.ts
- circadiano.spec.ts
- pwa-e2e/project.json
- optimization
- README.md
- CrearUnidadDto
- domain/src/aptitud.ts
- UsuarioJwtPayload
- ProximoTurnoComponent
- operaciones.module.ts
- AuthService
- SPEC.md — Slice 01: Cuenta + Registro de cafeína
- DiarioController
- CrearRutaDto
- .crearAptitud
- DiarioService
- jornada.ts
- PRODUCT.md — CircaRuta
- @nestjs/common
- areas.controller.ts
- 1. Respaldos
- RetenService
- sync-queue.ts
- Auditoría de release — 2026-10-25
- ngsw-config.spec.ts
- lww-policy.ts
- SalidasService
- AptitudComponent
- CrearPerfilCronotipoDto
- UsuarioEliminadoCircadianoListener
- contracts/tsconfig.spec.json
- LoginDto
- CafeinaController
- turnos.component.spec.ts
- exportacion.service.ts
- Escaneo OWASP ZAP baseline: 23 oct 2026
- backup-bd.sh
- restaurar-bd.sh
- Tareas: Sistema de diseño PWA
- Resultado
- planes.service.ts
- dotenv
- RutasService
- Smoke test del piloto (v0.9.0-piloto)
- PlanHoyComponent
- .soloJefe
- AdminParametrosComponent
- DespachoAptitudComponent
- Entorno
- turnos.component.ts
- pwa-e2e/tsconfig.json
- AdminRutasComponent
- RegistroDto
- Cuentas de prueba por rol (solo local y staging)
- app.module.ts
- soporte.ts
- AdminUnidadesComponent
- CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)
- @angular/core
- auth.ts
- 6. Restricciones
- IndicadoresComponent

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 112 edges
2. `@angular/core` - 87 edges
3. `PrismaService` - 80 edges
4. `@angular/common` - 49 edges
5. `Roles()` - 48 edges
6. `@nestjs/swagger` - 45 edges
7. `OfflineStoreService` - 44 edges
8. `UsuarioJwtPayload` - 44 edges
9. `UsuarioActual` - 35 edges
10. `environment` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Fase 2 — Componentes compartidos (dueño I4)` --references--> `ColorSemaforo`  [INFERRED]
  tasks/plan.md → libs/contracts/src/semaforo.ts
- `Fase 2 — Componentes compartidos` --references--> `ColorSemaforo`  [INFERRED]
  tasks/todo.md → libs/contracts/src/semaforo.ts
- `2–4. Matriz de requerimientos y diagnóstico` --references--> `assertKAnonymity()`  [INFERRED]
  contexto/auditoria-2026-10-25.md → libs/domain/src/k-anonymity.ts
- `4. Vertical slices (dueños de código)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts
- `6. Privacidad y seguridad (obligatorio · Ley N.° 29733)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts

## Import Cycles
- None detected.

## Communities (186 total, 73 thin omitted)

### Community 0 - "ActualizarUnidadDto"
Cohesion: 0.18
Nodes (4): ActualizarUnidadDto, ActualizarUnidadDto, CrearUnidadDto, EstadoUnidad

### Community 1 - "sync.controller.ts"
Cohesion: 0.12
Nodes (14): IngestaSyncHandler, SyncHandlerRegistry, UnknownSyncHandlerError, InvalidSyncBatchError, FakeHandler, SyncOrchestratorService, SYNC_DOMAIN_IDEMPOTENCY, SyncDomainIdempotency (+6 more)

### Community 2 - "CategoriaCronotipo"
Cohesion: 0.17
Nodes (9): CronotipoService, Pregunta, RmeqComponent, CategoriaCronotipo, PerfilCronotipoDto, RespuestasRmeq, clasificarCronotipo(), clasificarCronotipoDesdeRespuestas() (+1 more)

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
Cohesion: 0.16
Nodes (23): CATEGORIA_RMEQ_SIN_RESPUESTA, CONDUCCION_MAX_ACUMULADA_H, CONDUCCION_MAX_DIURNA_H, CONDUCCION_MAX_NOCTURNA_H, CONDUCCION_VENTANA_H, CORTE_CAFEINA_ANTES_DORMIR_H, HORA_FIN_NOCTURNO, HORA_INICIO_NOCTURNO (+15 more)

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

### Community 19 - "offline-store.service.ts"
Cohesion: 0.10
Nodes (13): AuthService, CARGOS, MENSAJES, RANGOS_EDAD, RegistroComponent, SEXOS, DEFAULT_DB_NAME, DexieDb (+5 more)

### Community 21 - "sync-lote.dto.ts"
Cohesion: 0.11
Nodes (10): SyncController, SyncEstadoOperacion, syncLoteDesdeWire(), SyncLoteResultadoWireDto, SyncLoteWireDto, syncOperacionDesdeWire(), SyncOperacionWireDto, syncResultadoAFormaWire() (+2 more)

### Community 22 - "modulos/cafeina/cafeina.service.ts"
Cohesion: 0.18
Nodes (5): CafeinaService, HistorialService, NotificacionesService, HistorialRespuestaDto, IngestaCafeina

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
Cohesion: 0.08
Nodes (19): parametros(), TurnosService, 9. Convenciones de nomenclatura, ActualizarTurnoDto, ALERTA_AVISO_RELEVO, AsignacionSalidaDto, AsignarSalidaDto, AvisoRelevoEvento (+11 more)

### Community 28 - "ColorSemaforo"
Cohesion: 0.20
Nodes (10): FilaAptitud, ConsultarDespachoRequest, ConsultarDespachoResponse, CrearAptitudRequest, CrearAptitudResponse, EvaluacionDespacho, IAptitud, MotivoAptitud (+2 more)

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
Cohesion: 0.06
Nodes (36): appConfig, PreferenciaTema, appRoutes, Tema, autenticadoGuard(), rolGuard(), estado, ruta (+28 more)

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
Cohesion: 0.29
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

### Community 49 - "ngsw-config.json"
Cohesion: 0.40
Nodes (4): assetGroups, dataGroups, index, $schema

### Community 54 - "api/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, esModuleInterop, extends, files, include, ../../tsconfig.base.json, references

### Community 55 - "CrearTurnoDto"
Cohesion: 0.06
Nodes (5): ConfirmarTurnoDto, ConsultarTurnosDto, CrearTurnoDto, OperacionesController, EstadoConfirmacionContrato

### Community 56 - "ubicacion.service.ts"
Cohesion: 0.19
Nodes (7): UbicacionService, GeoService, CrearUbicacionDto, EventoSolarDto, SedeEmpresa, UbicacionDto, calcularEventosSolares()

### Community 57 - "NotificacionesController"
Cohesion: 0.10
Nodes (4): NotificacionesController, CrearSuscripcionPushDto, EncolarNotificacionDto, NotificacionRespuestaDto

### Community 58 - "overrides"
Cohesion: 0.15
Nodes (13): vite, ajv, picomatch, js-yaml, undici, overrides, @angular/build, @angular-devkit/core@19.0.1 (+5 more)

### Community 59 - "OfflineStoreService"
Cohesion: 0.10
Nodes (9): MenuCuentaComponent, NOMBRE_ROL, OfflineStoreService, Diario, EventoSolar, Ingesta, OutboxStatus, Plan (+1 more)

### Community 60 - "devDependencies"
Cohesion: 0.03
Nodes (58): devDependencies, ajv, @angular/build, @angular/cli, @angular/compiler-cli, @angular-devkit/core, @angular-devkit/schematics, angular-eslint (+50 more)

### Community 61 - "package.json"
Cohesion: 0.04
Nodes (56): license, name, private, version, ajv, @angular/build, @angular/cli, @angular/compiler (+48 more)

### Community 62 - "Constraints"
Cohesion: 0.25
Nodes (7): Constraints, Enforced with numbers, Exceptions, Exceptions, Floor (always enforced, blocks immediately), Measured, not yet enforced, Not set up (and why)

### Community 63 - "parametros.controller.ts"
Cohesion: 0.11
Nodes (4): ActualizarParametroDto, ParametrosController, ActualizarParametroDto, ParametroSistemaDto

### Community 64 - "plan.ts"
Cohesion: 0.20
Nodes (7): EVENTO_PLAN_GENERADO, PlanGeneradoEvento, RecordatorioDelPlan, TipoRecordatorioPlan, TipoTurnoPlan, VentanaTemporalDto, ResultadoPlan

### Community 65 - "plan-hoy.component.ts"
Cohesion: 0.11
Nodes (10): ChipComponent, AnfitrionComponent, MicroTarjetaComponent, ALTURA_BARRA, dentro(), FORMATO_HORA, TipoBarra, tipoDeHora() (+2 more)

### Community 66 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (16): AptitudService, UsuarioEliminadoCafeinaListener, ActualizarTurnoDto, GESTIONAN_TURNOS, UsuarioEliminadoOperacionesListener, ParametroEditable, PARAMETROS_EDITABLES, ParametrosService (+8 more)

### Community 67 - "2. Usuarios"
Cohesion: 0.67
Nodes (3): 2. Usuarios, Usuario principal: conductor (rol `trabajador`), Usuarios secundarios

### Community 68 - "cafeina.ts"
Cohesion: 0.18
Nodes (20): 4. Vertical slices (dueños de código), CafeinaActiva, calcularCafeinaActiva(), calcularHoraCorte(), ConsumoDia, residual(), resolverSemivida(), resumirConsumoPorDia() (+12 more)

### Community 69 - "Auditable"
Cohesion: 0.16
Nodes (4): AuditInterceptor, Rutas, Auditable, OpcionesAuditoria

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, module, moduleResolution, outDir, target, types, extends, files (+2 more)

### Community 71 - "UnidadesController"
Cohesion: 0.23
Nodes (3): RetenController, SalidasController, UnidadesController

### Community 73 - "domain/tsconfig.lib.json"
Cohesion: 0.22
Nodes (8): compilerOptions, declaration, outDir, types, exclude, extends, include, ./tsconfig.json

### Community 74 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, outDir, types, extends, include, ./tsconfig.json

### Community 75 - "targets"
Cohesion: 0.25
Nodes (8): configurations, defaultConfiguration, executor, outputs, executor, targets, build, lint

### Community 76 - "circadiano.controller.ts"
Cohesion: 0.11
Nodes (5): ConsultarEventosSolaresDto, ConsultarFechaDto, CrearUbicacionDto, GenerarPlanDto, GenerarPlanDto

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

### Community 82 - "typecheck"
Cohesion: 0.29
Nodes (7): commands, parallel, typecheck, cache, executor, inputs, options

### Community 83 - "circadiano.ts"
Cohesion: 0.22
Nodes (17): calcularPlanLocal(), addH(), addMin(), aIso(), aPlanDiarioDto(), calcularCorteCafeina(), DELTA_CRONOTIPO_MIN, derivarRecordatorios() (+9 more)

### Community 86 - "test"
Cohesion: 0.33
Nodes (6): jestConfig, tsConfig, test, executor, options, outputs

### Community 87 - "auth.e2e.spec.ts"
Cohesion: 0.18
Nodes (5): PrismaHealthIndicator, SaludController, SaludModule, @nestjs/terminus, @nestjs/throttler

### Community 88 - "configurations"
Cohesion: 0.40
Nodes (5): development, production, buildTarget, buildTarget, configurations

### Community 90 - "paginas/cafeina/cafeina.service.ts"
Cohesion: 0.06
Nodes (36): CafeinaComponent, Icono, ICONOS, BEBIDAS, aFechaReciente(), aItemLocal(), CafeinaService, ConsumoItem (+28 more)

### Community 94 - "outbox.service.spec.ts"
Cohesion: 0.09
Nodes (25): CONNECTIVITY_PROVIDER_TOKEN, IConnectivityProvider, CLOCK_TOKEN, IClock, IOutboxRetryScheduler, OUTBOX_RETRY_POLICY_TOKEN, OUTBOX_RETRY_SCHEDULER_TOKEN, OutboxRetryPolicy (+17 more)

### Community 96 - "Staging del piloto"
Cohesion: 0.29
Nodes (6): Pasos que requieren una persona (cuentas), Pendiente conocido, Resumen, Rollback, Staging del piloto, Verificacion (despues del despliegue)

### Community 97 - "modulos/indicadores/indicadores.service.ts"
Cohesion: 0.09
Nodes (10): IndicadoresController, AdherenciaRow, CafeinaRow, DescansoRow, IndicadoresPanelData, IndicadoresService, UniqueUserRow, 6. Privacidad y seguridad (obligatorio · Ley N.° 29733) (+2 more)

### Community 99 - "Plan: Sistema de diseño del Figma en la PWA"
Cohesion: 0.22
Nodes (8): Contexto, Dependencias, Fase 1 — Fundamentos, Fase 2 — Componentes compartidos (dueño I4), Fase 3 — Pantallas (en paralelo tras Checkpoint 2), Plan: Sistema de diseño del Figma en la PWA, Preguntas abiertas, Riesgos

### Community 100 - "MASTER — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.17
Nodes (12): 1. Principios, 2. Referencias y qué tomamos de cada una, 3.1 Tema claro (igual a §14, con dos correcciones de contraste), 3.2 Modo nocturno de bajo brillo **Δ §14**, 3. Color, 4. Tipografía, 5. Espaciado, forma y tamaño táctil, 6. Patrones clave (+4 more)

### Community 103 - "OutboxService"
Cohesion: 0.06
Nodes (27): OutboxService, Outbox, DiarioComponent, aPayloadDiario(), DiarioService, EstadoGuardadoDiario, FormularioDiario, FORMULARIO (+19 more)

### Community 105 - "circadiano.spec.ts"
Cohesion: 0.10
Nodes (12): ConfiguracionMotor, ParametrosTurno, CFG, SOLAR_ICA, TURNO_DIURNO, TURNO_NOCTURNO, DESFASE_LIMA_H, VERSION_ALGORITMO_PLAN (+4 more)

### Community 107 - "pwa-e2e/project.json"
Cohesion: 0.14
Nodes (14): executor, options, implicitDependencies, name, command, projectType, $schema, sourceRoot (+6 more)

### Community 108 - "optimization"
Cohesion: 0.33
Nodes (6): fonts, scripts, styles, optimization, inlineCritical, minify

### Community 111 - "domain/src/aptitud.ts"
Cohesion: 0.26
Nodes (8): AptitudPresalidaInvalidaError, calcularAptitudPresalida(), colorDivulgableAlDespachador(), EntradaAptitudPresalida, exigirFinito(), SOMNOLENCIA_MAX, SOMNOLENCIA_MIN, base

### Community 112 - "UsuarioJwtPayload"
Cohesion: 0.09
Nodes (28): MockDelegado, SEGUNDOS_POR_UNIDAD, segundosDeExpira(), BASE, validarEntorno(), ConsultaAptitud, USUARIOS, tokens (+20 more)

### Community 114 - "operaciones.module.ts"
Cohesion: 0.07
Nodes (9): OperacionesModule, GESTIONAN_RETEN, RetenModule, RutasModule, AsignarSalidaDto, GESTIONAN_SALIDAS, SalidasModule, PlataformaModule (+1 more)

### Community 116 - "SPEC.md — Slice 01: Cuenta + Registro de cafeína"
Cohesion: 0.18
Nodes (11): 0. Cómo usar este documento, 10. Pruebas, 11. Estado y Definición de terminado, 1. Objetivo, 2. Alcance, 3. Convenciones, 4. Catálogos, 5. Modelo de datos (+3 more)

### Community 120 - "DiarioService"
Cohesion: 0.08
Nodes (12): DIARIO_REPOSITORY, DiarioService, IDiarioRepository, FakeDiarioRepository, DiarioSyncHandler, aRespuesta(), PrismaDiarioRepository, ConsultaDiarioFiltroDto (+4 more)

### Community 121 - "jornada.ts"
Cohesion: 0.16
Nodes (13): AvisoRelevoInput, AvisoRelevoResultado, BloqueConduccion, detectarTurnoNocturno(), horaLima(), horasEnVentana(), LimitesJornada, ValidacionDescansoResultado (+5 more)

### Community 122 - "PRODUCT.md — CircaRuta"
Cohesion: 0.17
Nodes (12): 1. Propósito, 3. Contexto de uso, 4. Tareas clave (por orden de importancia), 5. Voz y tono, 7. Gestión del proyecto, 8. Evidencia y supuestos, 9. Cómo saber si funciona `[POR CONFIRMAR metas]`, Evidence on Hand (+4 more)

### Community 123 - "@nestjs/common"
Cohesion: 0.12
Nodes (8): Roles(), ROLES_PERMITIDOS, ESTADOS_UNIDAD, ESTADOS_UNIDAD, Paginado, class-validator, @nestjs/common, @nestjs/swagger

### Community 124 - "areas.controller.ts"
Cohesion: 0.19
Nodes (4): AreasController, AreasService, AuthModule, UnidadesModule

### Community 125 - "1. Respaldos"
Cohesion: 0.25
Nodes (7): 1. Respaldos, 2. Monitoreo, 3. Pendientes humanos, Backups y monitoreo del piloto, Prueba de restauracion (una vez por semana), Respaldo diario, Restaurar staging tras un incidente

### Community 127 - "sync-queue.ts"
Cohesion: 0.29
Nodes (8): filtrarColaPorUsuario(), MAX_QUEUE_RETRIES, QueueOperation, ReconcileQueueResult, reconciliarColaSincronizacion(), RejectedOperation, ServerBatchResponse, ServerOperationResult

### Community 128 - "Auditoría de release — 2026-10-25"
Cohesion: 0.22
Nodes (8): 1. Módulos y dueños, 2–4. Matriz de requerimientos y diagnóstico, 3. Verificación técnica, 5–6. Operaciones Notion aplicadas, Auditoría de release — 2026-10-25, Deuda técnica transversal, Pendientes manuales, Resumen ejecutivo

### Community 129 - "ngsw-config.spec.ts"
Cohesion: 0.25
Nodes (4): CompiledNgswJson, config, DataGroup, NgswConfig

### Community 130 - "lww-policy.ts"
Cohesion: 0.39
Nodes (6): LwwComparisonInput, LwwResolutionAction, LwwResolutionResult, parseTimestamp(), resolverConflictoLww(), sonPayloadsEquivalentes()

### Community 135 - "contracts/tsconfig.spec.json"
Cohesion: 0.25
Nodes (7): compilerOptions, module, outDir, types, extends, include, ./tsconfig.json

### Community 137 - "CafeinaController"
Cohesion: 0.07
Nodes (8): CafeinaController, ConsultarResumenCafeinaDto, CrearIngestaCafeinaBodyDto, 1. Arquitectura y SOLID, ConsumoDiaDto, CrearIngestaCafeinaDto, IngestaCafeinaRespuestaDto, ResidualCafeinaRespuestaDto

### Community 139 - "exportacion.service.ts"
Cohesion: 0.08
Nodes (14): ExportacionController, aCsv(), celda(), COLUMNAS_SQL, ExportacionService, FilaExportacion, FORMATO, filas() (+6 more)

### Community 140 - "Escaneo OWASP ZAP baseline: 23 oct 2026"
Cohesion: 0.40
Nodes (4): API: `https://ritmo-circadiano.onrender.com`, Escaneo OWASP ZAP baseline: 23 oct 2026, Pendiente, PWA: `https://ritmo-circadiano-pwa.lenin7777-lt.workers.dev`

### Community 144 - "Tareas: Sistema de diseño PWA"
Cohesion: 0.40
Nodes (4): Fase 1 — Fundamentos, Fase 2 — Componentes compartidos, Fase 3 — Pantallas, Tareas: Sistema de diseño PWA

### Community 146 - "planes.service.ts"
Cohesion: 0.11
Nodes (11): CircadianoModule, aFecha(), aIso(), diaIso(), PlanesService, TurnoParaPlan, TurnoAsignadoListener, OperacionesService (+3 more)

### Community 150 - "Smoke test del piloto (v0.9.0-piloto)"
Cohesion: 0.22
Nodes (8): 0. Previo, 1. Instalacion, 2. Recorrido (RF01 → RF11), 3. Offline (RNF03), 4. Notificaciones (RF10), 5. Seguridad minima, Resultado y release, Smoke test del piloto (v0.9.0-piloto)

### Community 157 - "turnos.component.ts"
Cohesion: 0.90
Nodes (3): rangoTurnoLima(), semanaDe(), sumarDias()

### Community 158 - "pwa-e2e/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, types, extends, include, ../../tsconfig.base.json

### Community 163 - "Cuentas de prueba por rol (solo local y staging)"
Cohesion: 0.50
Nodes (3): Cuentas de prueba por rol (solo local y staging), Permisos esperados (verificados contra la API), Staging (Render)

### Community 166 - "app.module.ts"
Cohesion: 0.14
Nodes (9): AptitudModule, CafeinaModule, HistorialModule, IndicadoresModule, NotificacionesModule, SyncModule, TrabajadorModule, TurnoAsignadoNotificacionListener (+1 more)

### Community 167 - "soporte.ts"
Cohesion: 0.20
Nodes (12): contarOutbox(), crearCuentaEIngresar(), generarFechasLima(), leerOutbox(), obtenerAccessToken(), OperacionOutbox, claveDe(), correoDe() (+4 more)

### Community 171 - "CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.13
Nodes (19): 10. Flujo Git y validación pre-PR, Arquitectura de produccion, Calendario, Despliegue a produccion (dom 22 nov 2026), Ensayo (vie 20 nov), Migraciones, Paso a paso del dia (👤), Rollback (+11 more)

### Community 174 - "@angular/core"
Cohesion: 0.07
Nodes (35): ESTILOS_FORMULARIO, ESTADOS, SemaforoAptitudComponent, AnfitrionComponent, TarjetaComponent, IdPaso, MENSAJE_POR_ESTADO, Paso (+27 more)

### Community 177 - "auth.ts"
Cohesion: 0.06
Nodes (11): CuentaController, ActualizarUsuarioAdminDto, UsuariosAdminController, UsuariosService, ActualizarUsuarioAdminDto, ESTADOS_USUARIO, EstadoUsuario, LoginDto (+3 more)

### Community 179 - "6. Restricciones"
Cohesion: 0.40
Nodes (5): 6. Restricciones, Accesibilidad, Calendario, Privacidad, Técnicas

## Knowledge Gaps
- **66 isolated node(s):** `./tsconfig.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json`, `./tsconfig.json` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1248 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **73 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `@angular/core` to `plan-hoy.component.ts`, `@angular/router`, `OutboxService`, `historial.component.ts`, `turnos.component.spec.ts`, `push.service.ts`, `offline-store.service.ts`, `paginas/cafeina/cafeina.service.ts`, `OfflineStoreService`, `package.json`, `outbox.service.spec.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `./tsconfig.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sync.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12063492063492064 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/common` to `modulos/indicadores/indicadores.service.ts`, `contracts/src/index.ts`, `CategoriaCronotipo`, `api/src/main.ts`, `Auditable`, `app.module.ts`, `sync.controller.ts`, `exportacion.service.ts`, `circadiano.controller.ts`, `DiarioService`, `UsuarioJwtPayload`, `planes.service.ts`, `operaciones.module.ts`, `modulos/cafeina/cafeina.service.ts`, `auth.e2e.spec.ts`, `ubicacion.service.ts`, `areas.controller.ts`, `package.json`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/common` to `CafeinaController`, `exportacion.service.ts`, `sync-lote.dto.ts`, `CLAUDE.md — Gestor Web Circadiano (Transporte Cueva S.A.C.)`, `.soloJefe`, `auth.ts`, `CrearTurnoDto`, `NotificacionesController`, `parametros.controller.ts`, `contracts/src/index.ts`, `Auditable`, `UnidadesController`, `circadiano.controller.ts`, `.getMe`, `BebidasController`, `UsuarioActual`, `modulos/indicadores/indicadores.service.ts`, `ApiOperation`, `UsuarioJwtPayload`, `DiarioController`, `.crearAptitud`, `RetenService`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._