# Graph Report - Ritmo-Circadiano  (2026-12-10)

## Corpus Check
- 358 files · ~177,643 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: (none) 10, .prisma 6, .scss 5)

## Summary
- 2431 nodes · 5264 edges · 161 communities (119 shown, 42 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 119 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `88220dc2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sync.module.ts
- rmeq.ts
- auth.controller.ts
- notificaciones.service.ts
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
- plan.component.ts
- planes.service.ts
- operaciones.controller.ts
- modulos/historial/historial.service.ts
- CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)
- compilerOptions
- development
- api-e2e/project.json
- turnos.component.ts
- Despliegue a produccion (dom 22 nov 2026)
- compilerOptions
- copy-workspace-modules
- typecheck
- pwa/tsconfig.json
- prisma-generate
- app.ts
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
- @angular/router
- ngsw-config.json
- AuthController
- environment.production.ts
- jest-preset-angular
- api/tsconfig.json
- Roles
- ubicacion.service.ts
- NotificacionesController
- overrides
- OfflineStoreService
- devDependencies
- package.json
- Constraints
- parametros.controller.ts
- DiarioRespuestaDto
- plan-hoy.component.ts
- PrismaService
- 2. Usuarios
- cafeina.ts
- Auditable
- compilerOptions
- aptitud.component.ts
- MiConsumoComponent
- domain/tsconfig.lib.json
- compilerOptions
- targets
- parametros.service.ts
- pwa/tsconfig.app.json
- contracts/tsconfig.lib.json
- pull_request_template.md
- test
- circadiano.spec.ts
- typecheck
- circadiano.ts
- .getMe
- areas.controller.ts
- test
- salud.controller.ts
- configurations
- BebidaDto
- paginas/cafeina/cafeina.service.ts
- outbox.service.spec.ts
- CircadianoController
- Staging del piloto
- operaciones-roles.e2e.spec.ts
- diario/diario.service.ts
- UsuarioJwtPayload
- MASTER — CircaRuta (Transporte Cueva S.A.C.)
- App
- ConfirmarTurnoDto
- OutboxService
- ExportacionController
- CafeinaService
- pwa-e2e/project.json
- optimization
- README.md
- plan.ts
- notificaciones.controller.ts
- JwtAuthGuard
- ProximoTurnoComponent
- Auditoría de release — 2026-10-25
- IndicadoresComponent
- SPEC.md — Slice 01: Cuenta + Registro de cafeína
- DiarioController
- UsuariosAdminController
- .crearAptitud
- jornada.ts
- offline-store.service.ts
- PRODUCT.md — CircaRuta
- contracts/src/index.ts
- trabajador.module.ts
- 1. Respaldos
- PlanService
- sync-queue.ts
- IConnectivityProvider
- ngsw-config.spec.ts
- lww-policy.ts
- AuthService
- domain/src/aptitud.ts
- mi-consumo.component.ts
- turnos.component.spec.ts
- contracts/tsconfig.spec.json
- LoginDto
- modulos/cafeina/cafeina.service.ts
- @angular/core
- exportacion.service.ts
- Escaneo OWASP ZAP baseline: 23 oct 2026
- backup-bd.sh
- restaurar-bd.sh
- PlanificadorPrueba
- PlanDiarioDto
- ConsultarTurnosDto
- AdminParametrosComponent
- .listarTurnosMe
- Smoke test del piloto (v0.9.0-piloto)
- mi-consumo.component.spec.ts
- auth.module.ts
- pwa-e2e/tsconfig.json
- Cuentas de prueba por rol (solo local y staging)
- @nestjs/common
- soporte.ts
- identidad.ts
- domain/src/index.ts
- Rol
- 6. Restricciones

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 97 edges
2. `@angular/core` - 85 edges
3. `PrismaService` - 68 edges
4. `@angular/common` - 47 edges
5. `OfflineStoreService` - 44 edges
6. `UsuarioJwtPayload` - 44 edges
7. `Roles()` - 37 edges
8. `UsuarioActual` - 35 edges
9. `@nestjs/swagger` - 35 edges
10. `@angular/router` - 33 edges

## Surprising Connections (you probably didn't know these)
- `7. Offline (RNF03)` --references--> `OutboxService`  [INFERRED]
  CLAUDE.md → apps/pwa/src/app/core/offline/outbox.service.ts
- `4. Vertical slices (dueños de código)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts
- `6. Privacidad y seguridad (obligatorio · Ley N.° 29733)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts
- `Resultado` --references--> `JwtAuthGuard`  [INFERRED]
  docs/seguridad-rnf04.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts
- `3. Convenciones` --references--> `JwtAuthGuard`  [INFERRED]
  SPEC.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts

## Import Cycles
- None detected.

## Communities (161 total, 42 thin omitted)

### Community 1 - "sync.module.ts"
Cohesion: 0.06
Nodes (26): AptitudSyncHandler, SyncController, SyncHandlerRegistry, UnknownSyncHandlerError, SyncModule, InvalidSyncBatchError, FakeHandler, SyncOrchestratorService (+18 more)

### Community 2 - "rmeq.ts"
Cohesion: 0.54
Nodes (5): Pregunta, RespuestasRmeq, clasificarCronotipo(), clasificarCronotipoDesdeRespuestas(), sumarRespuestasRmeq()

### Community 3 - "auth.controller.ts"
Cohesion: 0.12
Nodes (4): RegistroDto, RegistroService, RegistroDto, UsuarioDto

### Community 4 - "notificaciones.service.ts"
Cohesion: 0.17
Nodes (5): NotificacionesService, TurnoAsignadoNotificacionListener, PlanGeneradoEvento, @nestjs/config, web-push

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
Cohesion: 0.18
Nodes (21): CATEGORIA_RMEQ_SIN_RESPUESTA, CONDUCCION_MAX_ACUMULADA_H, CONDUCCION_MAX_DIURNA_H, CONDUCCION_MAX_NOCTURNA_H, CONDUCCION_VENTANA_H, CORTE_CAFEINA_ANTES_DORMIR_H, HORA_FIN_NOCTURNO, HORA_INICIO_NOCTURNO (+13 more)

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

### Community 18 - "plan.component.ts"
Cohesion: 0.11
Nodes (6): GuiaInstalacionIosComponent, AnfitrionComponent, PushService, ResultadoSuscripcion, AVISO_PUSH, PlanComponent

### Community 19 - "planes.service.ts"
Cohesion: 0.12
Nodes (7): MockDelegado, PlanesService, TurnoParaPlan, TurnoAsignadoListener, OperacionesService, TURNO_ASIGNADO, TurnoAsignadoEvento

### Community 21 - "operaciones.controller.ts"
Cohesion: 0.16
Nodes (3): ActualizarTurnoDto, CrearTurnoDto, GESTIONAN_TURNOS

### Community 22 - "modulos/historial/historial.service.ts"
Cohesion: 0.21
Nodes (3): HistorialService, DiarioService, HistorialRespuestaDto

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

### Community 27 - "turnos.component.ts"
Cohesion: 0.08
Nodes (15): ExcesoJornada, NOMBRES_DIA, TurnosComponent, rangoTurnoLima(), semanaDe(), sumarDias(), parametros(), TurnosService (+7 more)

### Community 28 - "Despliegue a produccion (dom 22 nov 2026)"
Cohesion: 0.24
Nodes (10): 10. Flujo Git y validación pre-PR, Arquitectura de produccion, Calendario, Despliegue a produccion (dom 22 nov 2026), Ensayo (vie 20 nov), Migraciones, Paso a paso del dia (👤), Rollback (+2 more)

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

### Community 34 - "app.ts"
Cohesion: 0.08
Nodes (14): appConfig, PreferenciaTema, Tema, AuthService, MenuCuentaComponent, NOMBRE_ROL, leerClaveMigrada(), IconoPestana (+6 more)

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

### Community 48 - "@angular/router"
Cohesion: 0.09
Nodes (23): appRoutes, autenticadoGuard(), rolGuard(), estado, ruta, authInterceptor(), conToken(), esDeLaApi() (+15 more)

### Community 49 - "ngsw-config.json"
Cohesion: 0.40
Nodes (4): assetGroups, dataGroups, index, $schema

### Community 54 - "api/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, esModuleInterop, extends, files, include, ../../tsconfig.base.json, references

### Community 56 - "ubicacion.service.ts"
Cohesion: 0.21
Nodes (3): CronotipoService, UbicacionService, EventoSolarDto

### Community 58 - "overrides"
Cohesion: 0.15
Nodes (13): vite, ajv, picomatch, js-yaml, undici, overrides, @angular/build, @angular-devkit/core@19.0.1 (+5 more)

### Community 59 - "OfflineStoreService"
Cohesion: 0.14
Nodes (6): OfflineStoreService, Diario, EventoSolar, Ingesta, Plan, Turno

### Community 60 - "devDependencies"
Cohesion: 0.03
Nodes (58): devDependencies, ajv, @angular/build, @angular/cli, @angular/compiler-cli, @angular-devkit/core, @angular-devkit/schematics, angular-eslint (+50 more)

### Community 61 - "package.json"
Cohesion: 0.04
Nodes (56): license, name, private, version, ajv, @angular/build, @angular/cli, @angular/compiler (+48 more)

### Community 62 - "Constraints"
Cohesion: 0.25
Nodes (7): Constraints, Enforced with numbers, Exceptions, Exceptions, Floor (always enforced, blocks immediately), Measured, not yet enforced, Not set up (and why)

### Community 64 - "DiarioRespuestaDto"
Cohesion: 0.12
Nodes (7): IDiarioRepository, FakeDiarioRepository, aRespuesta(), PrismaDiarioRepository, ConsultaDiarioFiltroDto, CrearActualizarDiarioDto, DiarioRespuestaDto

### Community 65 - "plan-hoy.component.ts"
Cohesion: 0.13
Nodes (9): ChipComponent, AnfitrionComponent, MicroTarjetaComponent, ALTURA_BARRA, dentro(), FORMATO_HORA, TipoBarra, tipoDeHora() (+1 more)

### Community 66 - "PrismaService"
Cohesion: 0.08
Nodes (9): UsuarioEliminadoCafeinaListener, UsuarioEliminadoCircadianoListener, UsuarioEliminadoOperacionesListener, CAMPOS_ADMIN, UsuarioEliminadoTrabajadorListener, PrismaService, USUARIO_ELIMINADO, UsuarioEliminadoEvento (+1 more)

### Community 67 - "2. Usuarios"
Cohesion: 0.67
Nodes (3): 2. Usuarios, Usuario principal: conductor (rol `trabajador`), Usuarios secundarios

### Community 68 - "cafeina.ts"
Cohesion: 0.19
Nodes (20): 9. Convenciones de nomenclatura, CafeinaActiva, calcularCafeinaActiva(), calcularHoraCorte(), ConsumoDia, residual(), resolverSemivida(), resumirConsumoPorDia() (+12 more)

### Community 69 - "Auditable"
Cohesion: 0.15
Nodes (4): AuditInterceptor, Rutas, Auditable, OpcionesAuditoria

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, module, moduleResolution, outDir, target, types, extends, files (+2 more)

### Community 71 - "aptitud.component.ts"
Cohesion: 0.07
Nodes (19): ESTILOS_FORMULARIO, IngresarComponent, CARGOS, MENSAJES, RANGOS_EDAD, RegistroComponent, SEXOS, ESTADOS (+11 more)

### Community 73 - "domain/tsconfig.lib.json"
Cohesion: 0.22
Nodes (8): compilerOptions, declaration, outDir, types, exclude, extends, include, ./tsconfig.json

### Community 74 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, outDir, types, extends, include, ./tsconfig.json

### Community 75 - "targets"
Cohesion: 0.25
Nodes (8): configurations, defaultConfiguration, executor, outputs, executor, targets, build, lint

### Community 76 - "parametros.service.ts"
Cohesion: 0.16
Nodes (5): ActualizarParametroDto, ParametroEditable, PARAMETROS_EDITABLES, ParametrosService, ActualizarParametroDto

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

### Community 81 - "circadiano.spec.ts"
Cohesion: 0.11
Nodes (13): ConfiguracionMotor, ParametrosTurno, CFG, SOLAR_ICA, TURNO_DIURNO, TURNO_NOCTURNO, DESFASE_LIMA_H, VERSION_ALGORITMO_PLAN (+5 more)

### Community 82 - "typecheck"
Cohesion: 0.29
Nodes (7): commands, parallel, typecheck, cache, executor, inputs, options

### Community 83 - "circadiano.ts"
Cohesion: 0.22
Nodes (17): calcularPlanLocal(), addH(), addMin(), aIso(), aPlanDiarioDto(), calcularCorteCafeina(), DELTA_CRONOTIPO_MIN, derivarRecordatorios() (+9 more)

### Community 85 - "areas.controller.ts"
Cohesion: 0.18
Nodes (3): AreasController, AreasService, AreaDto

### Community 86 - "test"
Cohesion: 0.33
Nodes (6): jestConfig, tsConfig, test, executor, options, outputs

### Community 87 - "salud.controller.ts"
Cohesion: 0.13
Nodes (5): PrismaHealthIndicator, SaludController, SaludModule, @nestjs/terminus, @nestjs/throttler

### Community 88 - "configurations"
Cohesion: 0.40
Nodes (5): development, production, buildTarget, buildTarget, configurations

### Community 89 - "BebidaDto"
Cohesion: 0.16
Nodes (3): CafeinaComponent, BEBIDAS, BebidaDto

### Community 90 - "paginas/cafeina/cafeina.service.ts"
Cohesion: 0.14
Nodes (17): Icono, ICONOS, aFechaReciente(), aItemLocal(), errorRegistro(), esperarConTope(), fechaLima(), FORMATO_HORA (+9 more)

### Community 94 - "outbox.service.spec.ts"
Cohesion: 0.17
Nodes (16): CONNECTIVITY_PROVIDER_TOKEN, CLOCK_TOKEN, IClock, OUTBOX_RETRY_POLICY_TOKEN, OUTBOX_RETRY_SCHEDULER_TOKEN, OutboxRetryPolicy, EnqueueOutboxInput, fechaInicial (+8 more)

### Community 95 - "CircadianoController"
Cohesion: 0.05
Nodes (11): CircadianoController, ConsultarEventosSolaresDto, ConsultarFechaDto, CrearPerfilCronotipoDto, CrearUbicacionDto, GeoService, PlanHoyComponent, PerfilCronotipoDto (+3 more)

### Community 96 - "Staging del piloto"
Cohesion: 0.29
Nodes (6): Pasos que requieren una persona (cuentas), Pendiente conocido, Resumen, Rollback, Staging del piloto, Verificacion (despues del despliegue)

### Community 97 - "operaciones-roles.e2e.spec.ts"
Cohesion: 0.14
Nodes (8): IndicadoresController, AdherenciaRow, CafeinaRow, DescansoRow, IndicadoresPanelData, IndicadoresService, UniqueUserRow, RespuestaAgregada

### Community 98 - "diario/diario.service.ts"
Cohesion: 0.17
Nodes (7): DiarioComponent, aPayloadDiario(), DiarioService, EstadoGuardadoDiario, FormularioDiario, FORMULARIO, DiarioSyncPayload

### Community 99 - "UsuarioJwtPayload"
Cohesion: 0.30
Nodes (7): SECRETO, ES_PUBLICA, ROLES_PERMITIDOS, SolicitudAutenticada, UsuarioJwtPayload, CODIGOS_ERROR, ErrorApiDto

### Community 100 - "MASTER — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.17
Nodes (12): 1. Principios, 2. Referencias y qué tomamos de cada una, 3.1 Tema claro (igual a §14, con dos correcciones de contraste), 3.2 Modo nocturno de bajo brillo **Δ §14**, 3. Color, 4. Tipografía, 5. Espaciado, forma y tamaño táctil, 6. Patrones clave (+4 more)

### Community 107 - "pwa-e2e/project.json"
Cohesion: 0.14
Nodes (14): executor, options, implicitDependencies, name, command, projectType, $schema, sourceRoot (+6 more)

### Community 108 - "optimization"
Cohesion: 0.33
Nodes (6): fonts, scripts, styles, optimization, inlineCritical, minify

### Community 110 - "plan.ts"
Cohesion: 0.15
Nodes (9): RmeqComponent, CategoriaCronotipo, EVENTO_PLAN_GENERADO, RecordatorioDelPlan, TipoRecordatorioPlan, TipoTurnoPlan, VentanaTemporalDto, ResultadoPlan (+1 more)

### Community 111 - "notificaciones.controller.ts"
Cohesion: 0.24
Nodes (3): CrearSuscripcionPushDto, EncolarNotificacionDto, NotificacionRespuestaDto

### Community 112 - "JwtAuthGuard"
Cohesion: 0.16
Nodes (11): tokens, RefrescoPayload, SECRETO, JwtAuthGuard, RolesGuard, contexto(), argon2, @nestjs/core (+3 more)

### Community 114 - "Auditoría de release — 2026-10-25"
Cohesion: 0.17
Nodes (10): 6. Privacidad y seguridad (obligatorio · Ley N.° 29733), 1. Módulos y dueños, 2–4. Matriz de requerimientos y diagnóstico, 3. Verificación técnica, 5–6. Operaciones Notion aplicadas, Auditoría de release — 2026-10-25, Deuda técnica transversal, Pendientes manuales (+2 more)

### Community 116 - "SPEC.md — Slice 01: Cuenta + Registro de cafeína"
Cohesion: 0.18
Nodes (11): 0. Cómo usar este documento, 10. Pruebas, 11. Estado y Definición de terminado, 1. Objetivo, 2. Alcance, 3. Convenciones, 4. Catálogos, 5. Modelo de datos (+3 more)

### Community 118 - "UsuariosAdminController"
Cohesion: 0.14
Nodes (3): UsuariosAdminController, UsuarioAdminDto, Paginado

### Community 120 - "jornada.ts"
Cohesion: 0.27
Nodes (9): BloqueConduccion, detectarTurnoNocturno(), horaLima(), horasEnVentana(), ValidacionDescansoResultado, ValidacionJornadaInput, ValidacionJornadaResultado, validarDescansoMinimo() (+1 more)

### Community 121 - "offline-store.service.ts"
Cohesion: 0.14
Nodes (14): decodificarJwt(), DEFAULT_DB_NAME, DexieDb, DEXIE_DB_TOKEN, MockSessionProvider, crearSesionOffline(), crearTransporteSync(), ESTADO_POR_RESULTADO (+6 more)

### Community 122 - "PRODUCT.md — CircaRuta"
Cohesion: 0.17
Nodes (12): 1. Propósito, 3. Contexto de uso, 4. Tareas clave (por orden de importancia), 5. Voz y tono, 7. Gestión del proyecto, 8. Evidencia y supuestos, 9. Cómo saber si funciona `[POR CONFIRMAR metas]`, Evidence on Hand (+4 more)

### Community 123 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (11): AptitudService, CrearAptitudDto, ConsultaAptitud, USUARIOS, calcularHorasSuenoEnVentana(), GenerarPlanDto, ConsultarDespachoResponse, GenerarPlanDto (+3 more)

### Community 124 - "trabajador.module.ts"
Cohesion: 0.29
Nodes (4): HistorialModule, NotificacionesModule, DIARIO_REPOSITORY, TrabajadorModule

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

### Community 132 - "domain/src/aptitud.ts"
Cohesion: 0.06
Nodes (28): FilaAptitud, AptitudComponent, mensajeError(), EvaluacionDespacho, IAptitud, MotivoAptitud, ColorSemaforo, AptitudPresalidaInvalidaError (+20 more)

### Community 133 - "mi-consumo.component.ts"
Cohesion: 0.29
Nodes (5): horaLima(), mensajeCafeinaActiva(), MiConsumo, INICIAL_DIA, NOMBRE_DIA

### Community 135 - "contracts/tsconfig.spec.json"
Cohesion: 0.25
Nodes (7): compilerOptions, module, outDir, types, extends, include, ./tsconfig.json

### Community 137 - "modulos/cafeina/cafeina.service.ts"
Cohesion: 0.06
Nodes (14): BebidasController, CafeinaController, CafeinaService, ConsultarResumenCafeinaDto, CrearIngestaCafeinaBodyDto, IngestaSyncHandler, PruebaController, UsuarioActual (+6 more)

### Community 138 - "@angular/core"
Cohesion: 0.12
Nodes (17): RUTA_POR_TIPO, mockOutboxService, AptitudService, fechaLocal(), AHORA, NOMBRE_CATEGORIA, PREGUNTAS_RMEQ, IndicadoresService (+9 more)

### Community 139 - "exportacion.service.ts"
Cohesion: 0.11
Nodes (13): aCsv(), celda(), COLUMNAS_SQL, ExportacionService, FilaExportacion, FORMATO, filas(), CODIGOS_INDICADOR (+5 more)

### Community 140 - "Escaneo OWASP ZAP baseline: 23 oct 2026"
Cohesion: 0.40
Nodes (4): API: `https://ritmo-circadiano.onrender.com`, Escaneo OWASP ZAP baseline: 23 oct 2026, Pendiente, PWA: `https://ritmo-circadiano-pwa.lenin7777-lt.workers.dev`

### Community 146 - "PlanDiarioDto"
Cohesion: 0.24
Nodes (6): aFecha(), aIso(), diaIso(), 4. Vertical slices (dueños de código), PlanDiarioDto, IngestaCafeina

### Community 150 - "Smoke test del piloto (v0.9.0-piloto)"
Cohesion: 0.22
Nodes (8): 0. Previo, 1. Instalacion, 2. Recorrido (RF01 → RF11), 3. Offline (RNF03), 4. Notificaciones (RF10), 5. Seguridad minima, Resultado y release, Smoke test del piloto (v0.9.0-piloto)

### Community 153 - "mi-consumo.component.spec.ts"
Cohesion: 0.40
Nodes (5): resumenLocal(), AHORA, conConsumo(), EN_COLA, ENVIADO

### Community 155 - "auth.module.ts"
Cohesion: 0.13
Nodes (9): Entorno, SEGUNDOS_POR_UNIDAD, segundosDeExpira(), BASE, validarEntorno(), AuthModule, Checklist de seguridad RNF04, Como repetir la revision (+1 more)

### Community 158 - "pwa-e2e/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, types, extends, include, ../../tsconfig.base.json

### Community 163 - "Cuentas de prueba por rol (solo local y staging)"
Cohesion: 0.50
Nodes (3): Cuentas de prueba por rol (solo local y staging), Permisos esperados (verificados contra la API), Staging (Render)

### Community 166 - "@nestjs/common"
Cohesion: 0.09
Nodes (13): AppModule, AptitudModule, CafeinaModule, CircadianoModule, IndicadoresModule, OperacionesModule, PlataformaModule, CuentaController (+5 more)

### Community 167 - "soporte.ts"
Cohesion: 0.20
Nodes (12): contarOutbox(), crearCuentaEIngresar(), generarFechasLima(), leerOutbox(), obtenerAccessToken(), OperacionOutbox, claveDe(), correoDe() (+4 more)

### Community 171 - "identidad.ts"
Cohesion: 0.19
Nodes (11): AREAS, crearSiNoExiste(), CuentaDemo, CUENTAS_DEMO, Rol, sembrarAdministrador(), sembrarCuentasDemo(), sembrarIdentidad() (+3 more)

### Community 174 - "domain/src/index.ts"
Cohesion: 0.13
Nodes (13): OrigenPlan, planServidor, turno, TURNO, EstadoVistaTurno, MENSAJE_POR_ESTADO, ProximoTurnoService, ConfirmacionTurnoPayload (+5 more)

### Community 177 - "Rol"
Cohesion: 0.14
Nodes (8): RefrescarTokenDto, ActualizarUsuarioAdminDto, ActualizarUsuarioAdminDto, ESTADOS_USUARIO, EstadoUsuario, RefrescarTokenDto, Rol, ROLES

### Community 179 - "6. Restricciones"
Cohesion: 0.40
Nodes (5): 6. Restricciones, Accesibilidad, Calendario, Privacidad, Técnicas

## Knowledge Gaps
- **66 isolated node(s):** `../../tsconfig.base.json`, `./tsconfig.json`, `./tsconfig.json`, `../../tsconfig.base.json`, `./tsconfig.json` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1136 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `@angular/core` to `BebidaDto`, `plan-hoy.component.ts`, `app.ts`, `mi-consumo.component.spec.ts`, `diario/diario.service.ts`, `mi-consumo.component.ts`, `turnos.component.spec.ts`, `aptitud.component.ts`, `historial.component.ts`, `domain/src/index.ts`, `@angular/router`, `plan.component.ts`, `offline-store.service.ts`, `paginas/cafeina/cafeina.service.ts`, `turnos.component.ts`, `package.json`, `outbox.service.spec.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `./tsconfig.json`, `./tsconfig.json` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sync.module.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06169772256728778 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/common` to `sync.module.ts`, `auth.controller.ts`, `notificaciones.service.ts`, `modulos/cafeina/cafeina.service.ts`, `exportacion.service.ts`, `planes.service.ts`, `operaciones.controller.ts`, `modulos/historial/historial.service.ts`, `auth.module.ts`, `ubicacion.service.ts`, `package.json`, `DiarioRespuestaDto`, `PrismaService`, `Auditable`, `parametros.service.ts`, `areas.controller.ts`, `salud.controller.ts`, `operaciones-roles.e2e.spec.ts`, `UsuarioJwtPayload`, `notificaciones.controller.ts`, `JwtAuthGuard`, `contracts/src/index.ts`, `trabajador.module.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `auth.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11857707509881422 - nodes in this community are weakly interconnected._
- **Why does `SPEC.md — Slice 01: Cuenta + Registro de cafeína` connect `SPEC.md — Slice 01: Cuenta + Registro de cafeína` to `6. Historias de usuario y criterios de aceptación`, `SPEC.md`, `cafeina.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._