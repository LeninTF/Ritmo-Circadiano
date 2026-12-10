# Graph Report - Ritmo-Circadiano  (2026-12-10)

## Corpus Check
- 372 files · ~180,027 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: (none) 10, .prisma 6, .scss 5)

## Summary
- 2565 nodes · 5558 edges · 171 communities (123 shown, 48 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 129 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ebd9d2a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- unidades.controller.ts
- sync.controller.ts
- rmeq.ts
- rutas.controller.ts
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
- operaciones.controller.ts
- CafeinaService
- CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)
- compilerOptions
- development
- api-e2e/project.json
- turnos.component.ts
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
- outbox.service.ts
- ngsw-config.json
- trabajador.module.ts
- environment.production.ts
- jest-preset-angular
- api/tsconfig.json
- Roles
- registro.component.ts
- NotificacionesController
- overrides
- OfflineStoreService
- devDependencies
- package.json
- Constraints
- parametros.controller.ts
- CrearActualizarDiarioDto
- PlanHoyComponent
- planes.service.ts
- 2. Usuarios
- modulos/cafeina/cafeina.service.ts
- @nestjs/common
- compilerOptions
- aptitud.component.ts
- MiConsumoComponent
- domain/tsconfig.lib.json
- compilerOptions
- targets
- ConsultarEventosSolaresDto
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
- ConfirmarTurnoDto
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
- .obtenerPanel
- IndicadoresComponent
- SPEC.md — Slice 01: Cuenta + Registro de cafeína
- DiarioController
- AdminRutasComponent
- .crearAptitud
- IngestaCafeinaRespuestaDto
- offline/offline-store.service.ts
- PRODUCT.md — CircaRuta
- contracts/src/index.ts
- .registrarUbicacion
- 1. Respaldos
- diario.component.ts
- sync-queue.ts
- Auditoría de release — 2026-10-25
- ngsw-config.spec.ts
- lww-policy.ts
- AuthService
- AptitudComponent
- CrearPerfilCronotipoDto
- @angular/router
- contracts/tsconfig.spec.json
- chip.component.spec.ts
- CafeinaController
- @angular/core
- Entorno
- Escaneo OWASP ZAP baseline: 23 oct 2026
- backup-bd.sh
- restaurar-bd.sh
- CrearAptitudDto
- LoginDto
- PlanDiarioDto
- exportacion.service.ts
- CrearIngestaCafeinaBodyDto
- RefrescarTokenDto
- Smoke test del piloto (v0.9.0-piloto)
- ActualizarParametroDto
- areas.controller.ts
- bebidas.controller.ts
- micro-tarjeta.component.ts
- plataforma/auth/auth.service.ts
- RmeqComponent
- assertKAnonymity
- pwa-e2e/tsconfig.json
- turnos.component.spec.ts
- auth.controller.ts
- auth.interceptor.ts
- Cuentas de prueba por rol (solo local y staging)
- dotenv
- UsuarioJwtPayload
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
10. `@angular/router` - 33 edges

## Surprising Connections (you probably didn't know these)
- `7. Offline (RNF03)` --references--> `OutboxService`  [INFERRED]
  CLAUDE.md → apps/pwa/src/app/core/offline/outbox.service.ts
- `Fase 2 — Componentes compartidos (dueño I4)` --references--> `ColorSemaforo`  [INFERRED]
  tasks/plan.md → libs/contracts/src/semaforo.ts
- `4. Vertical slices (dueños de código)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts
- `6. Privacidad y seguridad (obligatorio · Ley N.° 29733)` --references--> `JwtAuthGuard`  [INFERRED]
  CLAUDE.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts
- `Resultado` --references--> `JwtAuthGuard`  [INFERRED]
  docs/seguridad-rnf04.md → apps/api/src/modulos/plataforma/auth/jwt-auth.guard.ts

## Import Cycles
- None detected.

## Communities (171 total, 48 thin omitted)

### Community 0 - "unidades.controller.ts"
Cohesion: 0.06
Nodes (11): ActualizarUnidadDto, CrearUnidadDto, ESTADOS_UNIDAD, UnidadesController, UnidadesService, AdminUnidadesComponent, Paginado, ActualizarUnidadDto (+3 more)

### Community 1 - "sync.controller.ts"
Cohesion: 0.06
Nodes (26): IngestaSyncHandler, SyncController, SyncHandlerRegistry, UnknownSyncHandlerError, SyncModule, InvalidSyncBatchError, FakeHandler, SyncOrchestratorService (+18 more)

### Community 2 - "rmeq.ts"
Cohesion: 0.35
Nodes (6): Pregunta, PerfilCronotipoDto, RespuestasRmeq, clasificarCronotipo(), clasificarCronotipoDesdeRespuestas(), sumarRespuestasRmeq()

### Community 3 - "rutas.controller.ts"
Cohesion: 0.06
Nodes (5): ActualizarRutaDto, CrearRutaDto, RutasController, RutasModule, RutasService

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
Cohesion: 0.10
Nodes (28): CATEGORIA_RMEQ_SIN_RESPUESTA, CONDUCCION_MAX_ACUMULADA_H, CONDUCCION_MAX_DIURNA_H, CONDUCCION_MAX_NOCTURNA_H, CONDUCCION_VENTANA_H, DESFASE_LIMA_H, HORA_FIN_NOCTURNO, HORA_INICIO_NOCTURNO (+20 more)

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

### Community 21 - "operaciones.controller.ts"
Cohesion: 0.11
Nodes (4): ActualizarTurnoDto, ConsultarTurnosDto, CrearTurnoDto, GESTIONAN_TURNOS

### Community 22 - "CafeinaService"
Cohesion: 0.11
Nodes (11): CafeinaService, HistorialService, NotificacionesService, DIARIO_REPOSITORY, DiarioService, IDiarioRepository, FakeDiarioRepository, DiarioRespuestaDto (+3 more)

### Community 23 - "CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.18
Nodes (10): 0. Carga de contexto bajo demanda (no precargar), 12. CONSTRAINTS.md (límites duros), 13. graphify, 14. Sistema de diseño (fuente: Figma "Gestor Circadiano — Prototipo PWA"), 2. Stack, 3. Comandos, 5. Reglas de negocio (implementar exactamente así), 7. Offline (RNF03) (+2 more)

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
Cohesion: 0.07
Nodes (18): ExcesoJornada, NOMBRES_DIA, TurnosComponent, rangoTurnoLima(), semanaDe(), sumarDias(), parametros(), TurnosService (+10 more)

### Community 28 - "UsuariosService"
Cohesion: 0.08
Nodes (4): CuentaController, UsuariosAdminController, UsuariosService, UsuarioAdminDto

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
Cohesion: 0.09
Nodes (15): PreferenciaTema, Tema, AuthService, PayloadJwt, SesionService, TokensGuardados, MenuCuentaComponent, NOMBRE_ROL (+7 more)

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

### Community 48 - "outbox.service.ts"
Cohesion: 0.22
Nodes (14): decodificarJwt(), estaVigente(), EnqueueOutboxInput, crearSesionOffline(), crearTransporteSync(), ESTADO_POR_RESULTADO, proveerOffline(), OPERACION (+6 more)

### Community 49 - "ngsw-config.json"
Cohesion: 0.40
Nodes (4): assetGroups, dataGroups, index, $schema

### Community 50 - "trabajador.module.ts"
Cohesion: 0.16
Nodes (5): HistorialModule, NotificacionesModule, TrabajadorModule, TurnoAsignadoNotificacionListener, TurnoAsignadoEvento

### Community 54 - "api/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, esModuleInterop, extends, files, include, ../../tsconfig.base.json, references

### Community 55 - "Roles"
Cohesion: 0.13
Nodes (3): OperacionesController, rangoFechas(), Roles()

### Community 56 - "registro.component.ts"
Cohesion: 0.14
Nodes (7): CARGOS, MENSAJES, RANGOS_EDAD, RegistroComponent, SEXOS, AnfitrionComponent, TarjetaComponent

### Community 57 - "NotificacionesController"
Cohesion: 0.11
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
Nodes (56): license, name, private, version, ajv, @angular/build, @angular/cli, @angular/compiler (+48 more)

### Community 62 - "Constraints"
Cohesion: 0.25
Nodes (7): Constraints, Enforced with numbers, Exceptions, Exceptions, Floor (always enforced, blocks immediately), Measured, not yet enforced, Not set up (and why)

### Community 63 - "parametros.controller.ts"
Cohesion: 0.11
Nodes (5): ParametrosController, ParametroEditable, PARAMETROS_EDITABLES, ParametrosService, ParametroSistemaDto

### Community 64 - "CrearActualizarDiarioDto"
Cohesion: 0.17
Nodes (3): aRespuesta(), PrismaDiarioRepository, CrearActualizarDiarioDto

### Community 66 - "planes.service.ts"
Cohesion: 0.12
Nodes (6): CronotipoService, TurnoParaPlan, TurnoAsignadoListener, UbicacionService, OperacionesService, TURNO_ASIGNADO

### Community 67 - "2. Usuarios"
Cohesion: 0.67
Nodes (3): 2. Usuarios, Usuario principal: conductor (rol `trabajador`), Usuarios secundarios

### Community 68 - "modulos/cafeina/cafeina.service.ts"
Cohesion: 0.15
Nodes (26): 4. Vertical slices (dueños de código), ResidualCafeinaRespuestaDto, ResumenCafeinaDto, CafeinaActiva, calcularCafeinaActiva(), calcularHoraCorte(), ConsumoDia, IngestaCafeina (+18 more)

### Community 69 - "@nestjs/common"
Cohesion: 0.18
Nodes (6): AuditInterceptor, Rutas, Auditable, OpcionesAuditoria, UnidadesModule, @nestjs/common

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, module, moduleResolution, outDir, target, types, extends, files (+2 more)

### Community 71 - "aptitud.component.ts"
Cohesion: 0.10
Nodes (15): ESTADOS, SemaforoAptitudComponent, IdPaso, MENSAJE_POR_ESTADO, Paso, PASOS, TEXTO_MOTIVO, AptitudService (+7 more)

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

### Community 81 - "solar.ts"
Cohesion: 0.19
Nodes (6): calcularPlanLocal(), PlanService, calcularEventosSolares(), EventosSolares, fechaLima(), suncalc

### Community 82 - "typecheck"
Cohesion: 0.29
Nodes (7): commands, parallel, typecheck, cache, executor, inputs, options

### Community 83 - "circadiano.ts"
Cohesion: 0.11
Nodes (26): TipoTurnoPlan, addH(), addMin(), aIso(), aPlanDiarioDto(), calcularCorteCafeina(), ConfiguracionMotor, DELTA_CRONOTIPO_MIN (+18 more)

### Community 85 - "ColorSemaforo"
Cohesion: 0.24
Nodes (8): FilaAptitud, EvaluacionDespacho, IAptitud, ColorSemaforo, Fase 1 — Fundamentos, Fase 2 — Componentes compartidos, Fase 3 — Pantallas, Tareas: Sistema de diseño PWA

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
Cohesion: 0.08
Nodes (29): Icono, ICONOS, aFechaReciente(), aItemLocal(), CafeinaService, ConsumoItem, errorRegistro(), esperarConTope() (+21 more)

### Community 94 - "outbox.service.spec.ts"
Cohesion: 0.10
Nodes (13): CONNECTIVITY_PROVIDER_TOKEN, IConnectivityProvider, CLOCK_TOKEN, IClock, IOutboxRetryScheduler, OUTBOX_RETRY_POLICY_TOKEN, OUTBOX_RETRY_SCHEDULER_TOKEN, OutboxRetryPolicy (+5 more)

### Community 96 - "Staging del piloto"
Cohesion: 0.29
Nodes (6): Pasos que requieren una persona (cuentas), Pendiente conocido, Resumen, Rollback, Staging del piloto, Verificacion (despues del despliegue)

### Community 97 - "modulos/indicadores/indicadores.service.ts"
Cohesion: 0.15
Nodes (7): IndicadoresController, AdherenciaRow, CafeinaRow, DescansoRow, IndicadoresPanelData, IndicadoresService, UniqueUserRow

### Community 98 - "diario/diario.service.ts"
Cohesion: 0.29
Nodes (6): aPayloadDiario(), DiarioService, EstadoGuardadoDiario, FormularioDiario, FORMULARIO, DiarioSyncPayload

### Community 99 - "Plan: Sistema de diseño del Figma en la PWA"
Cohesion: 0.22
Nodes (8): Contexto, Dependencias, Fase 1 — Fundamentos, Fase 2 — Componentes compartidos (dueño I4), Fase 3 — Pantallas (en paralelo tras Checkpoint 2), Plan: Sistema de diseño del Figma en la PWA, Preguntas abiertas, Riesgos

### Community 100 - "MASTER — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.17
Nodes (12): 1. Principios, 2. Referencias y qué tomamos de cada una, 3.1 Tema claro (igual a §14, con dos correcciones de contraste), 3.2 Modo nocturno de bajo brillo **Δ §14**, 3. Color, 4. Tipografía, 5. Espaciado, forma y tamaño táctil, 6. Patrones clave (+4 more)

### Community 104 - "modulos/aptitud/aptitud.service.ts"
Cohesion: 0.29
Nodes (3): AptitudModule, AptitudService, ConsultarDespachoResponse

### Community 105 - "plan-hoy.component.ts"
Cohesion: 0.25
Nodes (8): ALTURA_BARRA, dentro(), Estado, FORMATO_HORA, TipoBarra, tipoDeHora(), PlanDelDia, 11. Protocolo MCP de Notion (estado vivo)

### Community 107 - "pwa-e2e/project.json"
Cohesion: 0.14
Nodes (14): executor, options, implicitDependencies, name, command, projectType, $schema, sourceRoot (+6 more)

### Community 108 - "optimization"
Cohesion: 0.33
Nodes (6): fonts, scripts, styles, optimization, inlineCritical, minify

### Community 110 - "PrismaService"
Cohesion: 0.09
Nodes (9): UsuarioEliminadoCafeinaListener, UsuarioEliminadoCircadianoListener, UsuarioEliminadoOperacionesListener, CAMPOS_ADMIN, UsuarioEliminadoTrabajadorListener, PrismaService, USUARIO_ELIMINADO, UsuarioEliminadoEvento (+1 more)

### Community 111 - "domain/src/aptitud.ts"
Cohesion: 0.24
Nodes (10): MotivoAptitud, AptitudPresalidaInvalidaError, calcularAptitudPresalida(), colorDivulgableAlDespachador(), EntradaAptitudPresalida, exigirFinito(), ResultadoAptitudPresalida, SOMNOLENCIA_MAX (+2 more)

### Community 112 - "aptitud-cp12.e2e.spec.ts"
Cohesion: 0.16
Nodes (14): MockDelegado, ConsultaAptitud, USUARIOS, tokens, SECRETO, SECRETO, JwtAuthGuard, RolesGuard (+6 more)

### Community 116 - "SPEC.md — Slice 01: Cuenta + Registro de cafeína"
Cohesion: 0.18
Nodes (11): 0. Cómo usar este documento, 10. Pruebas, 11. Estado y Definición de terminado, 1. Objetivo, 2. Alcance, 3. Convenciones, 4. Catálogos, 5. Modelo de datos (+3 more)

### Community 120 - "IngestaCafeinaRespuestaDto"
Cohesion: 0.39
Nodes (5): 1. Arquitectura y SOLID, CafeinaActivaDto, ConsumoDiaDto, CrearIngestaCafeinaDto, IngestaCafeinaRespuestaDto

### Community 121 - "offline/offline-store.service.ts"
Cohesion: 0.18
Nodes (8): DEFAULT_DB_NAME, DexieDb, DEXIE_DB_TOKEN, MockSessionProvider, SesionPrueba, ISessionProvider, SESSION_PROVIDER_TOKEN, dexie

### Community 122 - "PRODUCT.md — CircaRuta"
Cohesion: 0.17
Nodes (12): 1. Propósito, 3. Contexto de uso, 4. Tareas clave (por orden de importancia), 5. Voz y tono, 7. Gestión del proyecto, 8. Evidencia y supuestos, 9. Cómo saber si funciona `[POR CONFIRMAR metas]`, Evidence on Hand (+4 more)

### Community 123 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (11): ConsultarResumenCafeinaDto, CrearUbicacionDto, GenerarPlanDto, ESTADOS_UNIDAD, EstadoConfirmacionContrato, ConsultaDiarioFiltroDto, ErrorApiDto, GenerarPlanDto (+3 more)

### Community 124 - ".registrarUbicacion"
Cohesion: 0.39
Nodes (3): GeoService, CrearUbicacionDto, UbicacionDto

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

### Community 134 - "@angular/router"
Cohesion: 0.11
Nodes (14): autenticadoGuard(), rolGuard(), estado, ruta, ConsentimientoComponent, consentimientoGuard(), FlujoRegistroService, IngresarComponent (+6 more)

### Community 135 - "contracts/tsconfig.spec.json"
Cohesion: 0.25
Nodes (7): compilerOptions, module, outDir, types, extends, include, ./tsconfig.json

### Community 138 - "@angular/core"
Cohesion: 0.17
Nodes (10): ESTILOS_FORMULARIO, AdminParametrosComponent, NOMBRE_CATEGORIA, PREGUNTAS_RMEQ, IndicadoresService, PanelIndicadoresResponse, environment, @angular/common (+2 more)

### Community 140 - "Escaneo OWASP ZAP baseline: 23 oct 2026"
Cohesion: 0.40
Nodes (4): API: `https://ritmo-circadiano.onrender.com`, Escaneo OWASP ZAP baseline: 23 oct 2026, Pendiente, PWA: `https://ritmo-circadiano-pwa.lenin7777-lt.workers.dev`

### Community 146 - "PlanDiarioDto"
Cohesion: 0.12
Nodes (13): aFecha(), aIso(), diaIso(), PlanesService, CategoriaCronotipo, EVENTO_PLAN_GENERADO, EventoSolarDto, PlanDiarioDto (+5 more)

### Community 147 - "exportacion.service.ts"
Cohesion: 0.08
Nodes (14): ExportacionController, aCsv(), celda(), COLUMNAS_SQL, ExportacionService, FilaExportacion, FORMATO, filas() (+6 more)

### Community 150 - "Smoke test del piloto (v0.9.0-piloto)"
Cohesion: 0.22
Nodes (8): 0. Previo, 1. Instalacion, 2. Recorrido (RF01 → RF11), 3. Offline (RNF03), 4. Notificaciones (RF10), 5. Seguridad minima, Resultado y release, Smoke test del piloto (v0.9.0-piloto)

### Community 152 - "areas.controller.ts"
Cohesion: 0.18
Nodes (3): AreasController, AreasService, AreaDto

### Community 155 - "plataforma/auth/auth.service.ts"
Cohesion: 0.18
Nodes (10): SEGUNDOS_POR_UNIDAD, segundosDeExpira(), BASE, validarEntorno(), AuthModule, RefrescoPayload, Checklist de seguridad RNF04, Como repetir la revision (+2 more)

### Community 157 - "assertKAnonymity"
Cohesion: 0.50
Nodes (3): 6. Privacidad y seguridad (obligatorio · Ley N.° 29733), 2–4. Matriz de requerimientos y diagnóstico, assertKAnonymity()

### Community 158 - "pwa-e2e/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, types, extends, include, ../../tsconfig.base.json

### Community 161 - "auth.controller.ts"
Cohesion: 0.12
Nodes (5): RegistroDto, RegistroService, RegistroDto, UsuarioDto, argon2

### Community 162 - "auth.interceptor.ts"
Cohesion: 0.26
Nodes (8): appConfig, appRoutes, authInterceptor(), conToken(), esDeLaApi(), esPublica(), RUTAS_PUBLICAS, @angular/platform-browser

### Community 163 - "Cuentas de prueba por rol (solo local y staging)"
Cohesion: 0.50
Nodes (3): Cuentas de prueba por rol (solo local y staging), Permisos esperados (verificados contra la API), Staging (Render)

### Community 165 - "UsuarioJwtPayload"
Cohesion: 0.22
Nodes (6): PruebaController, ES_PUBLICA, ROLES_PERMITIDOS, SolicitudAutenticada, UsuarioJwtPayload, CODIGOS_ERROR

### Community 166 - "app.module.ts"
Cohesion: 0.20
Nodes (6): CafeinaModule, CircadianoModule, IndicadoresModule, OperacionesModule, PlataformaModule, PrismaModule

### Community 167 - "soporte.ts"
Cohesion: 0.20
Nodes (12): contarOutbox(), crearCuentaEIngresar(), generarFechasLima(), leerOutbox(), obtenerAccessToken(), OperacionOutbox, claveDe(), correoDe() (+4 more)

### Community 171 - "identidad.ts"
Cohesion: 0.13
Nodes (19): 10. Flujo Git y validación pre-PR, Arquitectura de produccion, Calendario, Despliegue a produccion (dom 22 nov 2026), Ensayo (vie 20 nov), Migraciones, Paso a paso del dia (👤), Rollback (+11 more)

### Community 174 - "domain/src/index.ts"
Cohesion: 0.14
Nodes (13): OrigenPlan, planServidor, turno, TURNO, EstadoVistaTurno, MENSAJE_POR_ESTADO, ProximoTurnoService, ConfirmacionTurnoPayload (+5 more)

### Community 177 - "auth.ts"
Cohesion: 0.20
Nodes (5): ActualizarUsuarioAdminDto, ActualizarUsuarioAdminDto, ESTADOS_USUARIO, EstadoUsuario, ROLES

### Community 179 - "6. Restricciones"
Cohesion: 0.40
Nodes (5): 6. Restricciones, Accesibilidad, Calendario, Privacidad, Técnicas

## Knowledge Gaps
- **66 isolated node(s):** `./tsconfig.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json`, `./tsconfig.json` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1194 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `unidades.controller.ts`, `sync.controller.ts`, `rutas.controller.ts`, `api/src/main.ts`, `exportacion.service.ts`, `operaciones.controller.ts`, `CafeinaService`, `areas.controller.ts`, `bebidas.controller.ts`, `plataforma/auth/auth.service.ts`, `auth.controller.ts`, `UsuarioJwtPayload`, `app.module.ts`, `trabajador.module.ts`, `package.json`, `parametros.controller.ts`, `planes.service.ts`, `modulos/cafeina/cafeina.service.ts`, `salud.controller.ts`, `modulos/indicadores/indicadores.service.ts`, `modulos/aptitud/aptitud.service.ts`, `PrismaService`, `aptitud-cp12.e2e.spec.ts`, `contracts/src/index.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `./tsconfig.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `unidades.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05625 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `@angular/router`, `chip.component.spec.ts`, `push.service.ts`, `micro-tarjeta.component.ts`, `turnos.component.ts`, `turnos.component.spec.ts`, `auth.interceptor.ts`, `sesion.service.ts`, `historial.component.ts`, `domain/src/index.ts`, `outbox.service.ts`, `registro.component.ts`, `package.json`, `aptitud.component.ts`, `BebidaDto`, `paginas/cafeina/cafeina.service.ts`, `outbox.service.spec.ts`, `diario/diario.service.ts`, `plan-hoy.component.ts`, `offline/offline-store.service.ts`, `diario.component.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `sync.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.061971830985915494 - nodes in this community are weakly interconnected._
- **Why does `PrismaService` connect `PrismaService` to `unidades.controller.ts`, `rutas.controller.ts`, `AuthService`, `exportacion.service.ts`, `CafeinaService`, `areas.controller.ts`, `plataforma/auth/auth.service.ts`, `UsuariosService`, `auth.controller.ts`, `app.module.ts`, `parametros.controller.ts`, `CrearActualizarDiarioDto`, `planes.service.ts`, `modulos/cafeina/cafeina.service.ts`, `@nestjs/common`, `salud.controller.ts`, `modulos/indicadores/indicadores.service.ts`, `modulos/aptitud/aptitud.service.ts`, `aptitud-cp12.e2e.spec.ts`, `IngestaCafeinaRespuestaDto`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `rutas.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05649717514124294 - nodes in this community are weakly interconnected._