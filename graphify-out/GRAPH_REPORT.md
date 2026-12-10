# Graph Report - Ritmo-Circadiano  (2026-12-10)

## Corpus Check
- 378 files · ~181,620 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: (none) 10, .prisma 6, .scss 5)

## Summary
- 2641 nodes · 5720 edges · 192 communities (115 shown, 77 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 133 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71c90ecd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActualizarUnidadDto
- sync.controller.ts
- CategoriaCronotipo
- offline-store.service.ts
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
- @angular/core
- AuthController
- ConsultarTurnosDto
- modulos/historial/historial.service.ts
- RutasController
- compilerOptions
- development
- api-e2e/project.json
- TurnosComponent
- circadiano.ts
- compilerOptions
- copy-workspace-modules
- typecheck
- pwa/tsconfig.json
- prisma-generate
- operaciones.dto.ts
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
- RutasService
- ngsw-config.json
- PlanHoyComponent
- environment.production.ts
- jest-preset-angular
- api/tsconfig.json
- OperacionesController
- CrearRutaDto
- NotificacionesController
- overrides
- OfflineStoreService
- devDependencies
- package.json
- Constraints
- parametros.controller.ts
- jornada.ts
- plan-hoy.component.ts
- PrismaService
- 2. Usuarios
- cafeina.ts
- plataforma.module.ts
- compilerOptions
- aptitud.component.ts
- domain/tsconfig.lib.json
- compilerOptions
- targets
- ConsultarEventosSolaresDto
- pwa/tsconfig.app.json
- contracts/tsconfig.lib.json
- pull_request_template.md
- test
- plan.service.ts
- typecheck
- UsuariosAdminController
- CrearTurnoDto
- aptitud-cp12.e2e.spec.ts
- test
- SaludController
- configurations
- paginas/cafeina/cafeina.service.ts
- RefrescarTokenDto
- outbox.service.spec.ts
- UsuarioActual
- Staging del piloto
- IndicadoresController
- diario/diario.service.ts
- Plan: Sistema de diseño del Figma en la PWA
- MASTER — CircaRuta (Transporte Cueva S.A.C.)
- App
- ConfirmarTurnoDto
- OutboxService
- rutas.controller.ts
- AdminRutasComponent
- pwa-e2e/project.json
- optimization
- README.md
- operaciones.service.ts
- domain/src/aptitud.ts
- @nestjs/common
- ProximoTurnoComponent
- SalidasService
- IndicadoresComponent
- SPEC.md — Slice 01: Cuenta + Registro de cafeína
- Paginado
- CrearUbicacionDto
- .crearAptitud
- PlanificadorPrueba
- sesion.service.ts
- PRODUCT.md — CircaRuta
- contracts/src/index.ts
- plan.ts
- 1. Respaldos
- BebidaDto
- sync-queue.ts
- auth.interceptor.ts
- ngsw-config.spec.ts
- .getMe
- AuthService
- AptitudComponent
- CrearPerfilCronotipoDto
- @angular/router
- contracts/tsconfig.spec.json
- .eliminar
- .calcularResidual
- @angular/common
- DiarioController
- Escaneo OWASP ZAP baseline: 23 oct 2026
- backup-bd.sh
- restaurar-bd.sh
- modulos/aptitud/aptitud.service.ts
- LoginDto
- .generarParaTurno
- exportacion.ts
- EncolarNotificacionDto
- OperacionesService
- Smoke test del piloto (v0.9.0-piloto)
- CrearUnidadDto
- AreaDto
- UnidadesController
- salud.controller.ts
- entorno.ts
- RegistroService
- CafeinaService
- pwa-e2e/tsconfig.json
- CrearIngestaCafeinaBodyDto
- UnidadDto
- RegistroDto
- CrearSalidaDto
- Cuentas de prueba por rol (solo local y staging)
- dotenv
- notificaciones.service.ts
- app.module.ts
- soporte.ts
- IngestaCafeinaRespuestaDto
- AdminUnidadesComponent
- proximo-turno.models.ts
- CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)
- PlanService
- .soloJefe
- PlanDiarioDto
- PlataformaComponent
- Rol
- 6. Restricciones

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 108 edges
2. `@angular/core` - 87 edges
3. `PrismaService` - 77 edges
4. `@angular/common` - 49 edges
5. `Roles()` - 45 edges
6. `OfflineStoreService` - 44 edges
7. `UsuarioJwtPayload` - 44 edges
8. `@nestjs/swagger` - 44 edges
9. `UsuarioActual` - 35 edges
10. `environment` - 33 edges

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

## Communities (192 total, 77 thin omitted)

### Community 0 - "ActualizarUnidadDto"
Cohesion: 0.18
Nodes (4): ActualizarUnidadDto, ActualizarUnidadDto, CrearUnidadDto, EstadoUnidad

### Community 1 - "sync.controller.ts"
Cohesion: 0.07
Nodes (23): SyncController, SyncHandlerRegistry, UnknownSyncHandlerError, InvalidSyncBatchError, FakeHandler, SyncOrchestratorService, SYNC_DOMAIN_IDEMPOTENCY, SyncDomainIdempotency (+15 more)

### Community 2 - "CategoriaCronotipo"
Cohesion: 0.21
Nodes (8): Pregunta, RmeqComponent, CategoriaCronotipo, RespuestasRmeq, RangoRmeq, clasificarCronotipo(), clasificarCronotipoDesdeRespuestas(), sumarRespuestasRmeq()

### Community 3 - "offline-store.service.ts"
Cohesion: 0.15
Nodes (13): DEFAULT_DB_NAME, DexieDb, DEXIE_DB_TOKEN, MockSessionProvider, crearSesionOffline(), crearTransporteSync(), ESTADO_POR_RESULTADO, proveerOffline() (+5 more)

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

### Community 18 - "@angular/core"
Cohesion: 0.09
Nodes (11): GuiaInstalacionIosComponent, AnfitrionComponent, AnfitrionComponent, TarjetaComponent, PushService, ResultadoSuscripcion, RUTA_POR_TIPO, AVISO_PUSH (+3 more)

### Community 22 - "modulos/historial/historial.service.ts"
Cohesion: 0.07
Nodes (12): HistorialService, DIARIO_REPOSITORY, DiarioService, IDiarioRepository, FakeDiarioRepository, DiarioSyncHandler, aRespuesta(), PrismaDiarioRepository (+4 more)

### Community 24 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+4 more)

### Community 25 - "development"
Cohesion: 0.20
Nodes (10): development, buildTarget, extractLicenses, optimization, sourceMap, configurations, continuous, defaultConfiguration (+2 more)

### Community 26 - "api-e2e/project.json"
Cohesion: 0.14
Nodes (13): dependsOn, executor, options, outputs, implicitDependencies, name, jestConfig, passWithNoTests (+5 more)

### Community 27 - "TurnosComponent"
Cohesion: 0.17
Nodes (4): TurnosComponent, rangoTurnoLima(), semanaDe(), sumarDias()

### Community 28 - "circadiano.ts"
Cohesion: 0.12
Nodes (24): 9. Convenciones de nomenclatura, TipoTurnoPlan, addH(), addMin(), calcularCorteCafeina(), ConfiguracionMotor, DELTA_CRONOTIPO_MIN, derivarRecordatorios() (+16 more)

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

### Community 34 - "operaciones.dto.ts"
Cohesion: 0.11
Nodes (14): parametros(), TurnosService, ActualizarTurnoDto, AsignacionSalidaDto, AsignarSalidaDto, CrearRutaDto, CrearSalidaDto, CrearTurnoDto (+6 more)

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
Nodes (4): ActualizarParametroDto, ParametrosController, ActualizarParametroDto, ParametroSistemaDto

### Community 64 - "jornada.ts"
Cohesion: 0.24
Nodes (9): BloqueConduccion, detectarTurnoNocturno(), horaLima(), horasEnVentana(), ValidacionDescansoResultado, ValidacionJornadaInput, ValidacionJornadaResultado, validarDescansoMinimo() (+1 more)

### Community 65 - "plan-hoy.component.ts"
Cohesion: 0.13
Nodes (9): ChipComponent, AnfitrionComponent, MicroTarjetaComponent, ALTURA_BARRA, dentro(), FORMATO_HORA, TipoBarra, tipoDeHora() (+1 more)

### Community 66 - "PrismaService"
Cohesion: 0.07
Nodes (22): CafeinaService, CronotipoService, PlanesService, TurnoParaPlan, UbicacionService, AdherenciaRow, CafeinaRow, DescansoRow (+14 more)

### Community 67 - "2. Usuarios"
Cohesion: 0.67
Nodes (3): 2. Usuarios, Usuario principal: conductor (rol `trabajador`), Usuarios secundarios

### Community 68 - "cafeina.ts"
Cohesion: 0.18
Nodes (20): 4. Vertical slices (dueños de código), CafeinaActiva, calcularCafeinaActiva(), calcularHoraCorte(), ConsumoDia, residual(), resolverSemivida(), resumirConsumoPorDia() (+12 more)

### Community 69 - "plataforma.module.ts"
Cohesion: 0.10
Nodes (10): AreasService, AuditInterceptor, Rutas, Auditable, OpcionesAuditoria, AuthModule, CAMPOS_ADMIN, UsuariosService (+2 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, module, moduleResolution, outDir, target, types, extends, files (+2 more)

### Community 71 - "aptitud.component.ts"
Cohesion: 0.11
Nodes (11): ESTADOS, SemaforoAptitudComponent, IdPaso, MENSAJE_POR_ESTADO, Paso, PASOS, TEXTO_MOTIVO, AptitudService (+3 more)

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

### Community 81 - "plan.service.ts"
Cohesion: 0.15
Nodes (12): calcularPlanLocal(), OrigenPlan, PlanDelDia, aIso(), aPlanDiarioDto(), DESFASE_LIMA_H, SEDES_EMPRESA, VERSION_ALGORITMO_PLAN (+4 more)

### Community 82 - "typecheck"
Cohesion: 0.29
Nodes (7): commands, parallel, typecheck, cache, executor, inputs, options

### Community 85 - "aptitud-cp12.e2e.spec.ts"
Cohesion: 0.15
Nodes (11): ConsultaAptitud, FilaAptitud, USUARIOS, ConsultarDespachoRequest, EvaluacionDespacho, IAptitud, ColorSemaforo, Fase 1 — Fundamentos (+3 more)

### Community 86 - "test"
Cohesion: 0.33
Nodes (6): jestConfig, tsConfig, test, executor, options, outputs

### Community 88 - "configurations"
Cohesion: 0.40
Nodes (5): development, production, buildTarget, buildTarget, configurations

### Community 89 - "paginas/cafeina/cafeina.service.ts"
Cohesion: 0.14
Nodes (17): Icono, ICONOS, aFechaReciente(), errorRegistro(), esperarConTope(), FORMATO_HORA, horaLima(), IngestaLocal (+9 more)

### Community 94 - "outbox.service.spec.ts"
Cohesion: 0.12
Nodes (18): CONNECTIVITY_PROVIDER_TOKEN, IConnectivityProvider, CLOCK_TOKEN, IClock, OUTBOX_RETRY_POLICY_TOKEN, OUTBOX_RETRY_SCHEDULER_TOKEN, OutboxRetryPolicy, EnqueueOutboxInput (+10 more)

### Community 95 - "UsuarioActual"
Cohesion: 0.22
Nodes (3): CircadianoController, UsuarioActual, PerfilCronotipoDto

### Community 96 - "Staging del piloto"
Cohesion: 0.29
Nodes (6): Pasos que requieren una persona (cuentas), Pendiente conocido, Resumen, Rollback, Staging del piloto, Verificacion (despues del despliegue)

### Community 97 - "IndicadoresController"
Cohesion: 0.05
Nodes (17): IndicadoresController, ExportacionController, aCsv(), celda(), filas(), 6. Privacidad y seguridad (obligatorio · Ley N.° 29733), 1. Módulos y dueños, 2–4. Matriz de requerimientos y diagnóstico (+9 more)

### Community 98 - "diario/diario.service.ts"
Cohesion: 0.29
Nodes (6): aPayloadDiario(), DiarioService, EstadoGuardadoDiario, FormularioDiario, FORMULARIO, DiarioSyncPayload

### Community 99 - "Plan: Sistema de diseño del Figma en la PWA"
Cohesion: 0.22
Nodes (8): Contexto, Dependencias, Fase 1 — Fundamentos, Fase 2 — Componentes compartidos (dueño I4), Fase 3 — Pantallas (en paralelo tras Checkpoint 2), Plan: Sistema de diseño del Figma en la PWA, Preguntas abiertas, Riesgos

### Community 100 - "MASTER — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.17
Nodes (12): 1. Principios, 2. Referencias y qué tomamos de cada una, 3.1 Tema claro (igual a §14, con dos correcciones de contraste), 3.2 Modo nocturno de bajo brillo **Δ §14**, 3. Color, 4. Tipografía, 5. Espaciado, forma y tamaño táctil, 6. Patrones clave (+4 more)

### Community 104 - "rutas.controller.ts"
Cohesion: 0.16
Nodes (3): ActualizarRutaDto, RutasModule, ActualizarRutaDto

### Community 107 - "pwa-e2e/project.json"
Cohesion: 0.14
Nodes (14): executor, options, implicitDependencies, name, command, projectType, $schema, sourceRoot (+6 more)

### Community 108 - "optimization"
Cohesion: 0.33
Nodes (6): fonts, scripts, styles, optimization, inlineCritical, minify

### Community 110 - "operaciones.service.ts"
Cohesion: 0.08
Nodes (10): MockDelegado, UsuarioEliminadoCafeinaListener, TurnoAsignadoListener, UsuarioEliminadoCircadianoListener, UsuarioEliminadoOperacionesListener, UsuarioEliminadoTrabajadorListener, TURNO_ASIGNADO, TurnoAsignadoEvento (+2 more)

### Community 111 - "domain/src/aptitud.ts"
Cohesion: 0.22
Nodes (10): MotivoAptitud, AptitudPresalidaInvalidaError, calcularAptitudPresalida(), colorDivulgableAlDespachador(), EntradaAptitudPresalida, exigirFinito(), ResultadoAptitudPresalida, SOMNOLENCIA_MAX (+2 more)

### Community 112 - "@nestjs/common"
Cohesion: 0.14
Nodes (19): tokens, SECRETO, RefrescoPayload, SECRETO, JwtAuthGuard, ES_PUBLICA, ROLES_PERMITIDOS, RolesGuard (+11 more)

### Community 116 - "SPEC.md — Slice 01: Cuenta + Registro de cafeína"
Cohesion: 0.18
Nodes (11): 0. Cómo usar este documento, 10. Pruebas, 11. Estado y Definición de terminado, 1. Objetivo, 2. Alcance, 3. Convenciones, 4. Catálogos, 5. Modelo de datos (+3 more)

### Community 121 - "sesion.service.ts"
Cohesion: 0.06
Nodes (22): PreferenciaTema, Tema, decodificarJwt(), estaVigente(), PayloadJwt, SesionService, TokensGuardados, crearJwtPrueba() (+14 more)

### Community 122 - "PRODUCT.md — CircaRuta"
Cohesion: 0.17
Nodes (12): 1. Propósito, 3. Contexto de uso, 4. Tareas clave (por orden de importancia), 5. Voz y tono, 7. Gestión del proyecto, 8. Evidencia y supuestos, 9. Cómo saber si funciona `[POR CONFIRMAR metas]`, Evidence on Hand (+4 more)

### Community 123 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (13): BebidasController, CafeinaController, ActualizarTurnoDto, GESTIONAN_TURNOS, GESTIONAN_SALIDAS, SalidasModule, Roles(), ESTADOS_UNIDAD (+5 more)

### Community 124 - "plan.ts"
Cohesion: 0.17
Nodes (8): GenerarPlanDto, GeoService, CrearUbicacionDto, GenerarPlanDto, RecordatorioDelPlan, TipoRecordatorioPlan, UbicacionDto, VentanaTemporalDto

### Community 125 - "1. Respaldos"
Cohesion: 0.25
Nodes (7): 1. Respaldos, 2. Monitoreo, 3. Pendientes humanos, Backups y monitoreo del piloto, Prueba de restauracion (una vez por semana), Respaldo diario, Restaurar staging tras un incidente

### Community 126 - "BebidaDto"
Cohesion: 0.16
Nodes (3): CafeinaComponent, BEBIDAS, BebidaDto

### Community 127 - "sync-queue.ts"
Cohesion: 0.16
Nodes (14): LwwComparisonInput, LwwResolutionAction, LwwResolutionResult, parseTimestamp(), resolverConflictoLww(), sonPayloadsEquivalentes(), filtrarColaPorUsuario(), MAX_QUEUE_RETRIES (+6 more)

### Community 128 - "auth.interceptor.ts"
Cohesion: 0.18
Nodes (9): appConfig, authInterceptor(), conToken(), esDeLaApi(), esPublica(), RUTAS_PUBLICAS, AuthService, AuthTokens (+1 more)

### Community 129 - "ngsw-config.spec.ts"
Cohesion: 0.25
Nodes (4): CompiledNgswJson, config, DataGroup, NgswConfig

### Community 134 - "@angular/router"
Cohesion: 0.08
Nodes (20): appRoutes, autenticadoGuard(), rolGuard(), estado, ruta, ConsentimientoComponent, ESTILOS_FORMULARIO, consentimientoGuard() (+12 more)

### Community 135 - "contracts/tsconfig.spec.json"
Cohesion: 0.25
Nodes (7): compilerOptions, module, outDir, types, extends, include, ./tsconfig.json

### Community 138 - "@angular/common"
Cohesion: 0.09
Nodes (18): AdminParametrosComponent, AHORA, NOMBRE_CATEGORIA, PREGUNTAS_RMEQ, IndicadoresService, PanelIndicadoresResponse, planServidor, turno (+10 more)

### Community 140 - "Escaneo OWASP ZAP baseline: 23 oct 2026"
Cohesion: 0.40
Nodes (4): API: `https://ritmo-circadiano.onrender.com`, Escaneo OWASP ZAP baseline: 23 oct 2026, Pendiente, PWA: `https://ritmo-circadiano-pwa.lenin7777-lt.workers.dev`

### Community 144 - "modulos/aptitud/aptitud.service.ts"
Cohesion: 0.14
Nodes (6): AptitudModule, AptitudService, CrearAptitudDto, calcularHorasSuenoEnVentana(), ConsultarDespachoResponse, CrearAptitudRequest

### Community 146 - ".generarParaTurno"
Cohesion: 0.28
Nodes (3): aFecha(), aIso(), diaIso()

### Community 147 - "exportacion.ts"
Cohesion: 0.33
Nodes (5): CODIGOS_INDICADOR, ColumnaExportacion, COLUMNAS_EXPORTACION, FaseEvaluacion, FASES_EVALUACION

### Community 148 - "EncolarNotificacionDto"
Cohesion: 0.23
Nodes (3): CrearSuscripcionPushDto, EncolarNotificacionDto, NotificacionRespuestaDto

### Community 150 - "Smoke test del piloto (v0.9.0-piloto)"
Cohesion: 0.22
Nodes (8): 0. Previo, 1. Instalacion, 2. Recorrido (RF01 → RF11), 3. Offline (RNF03), 4. Notificaciones (RF10), 5. Seguridad minima, Resultado y release, Smoke test del piloto (v0.9.0-piloto)

### Community 154 - "salud.controller.ts"
Cohesion: 0.31
Nodes (4): PrismaHealthIndicator, SaludModule, @nestjs/terminus, @nestjs/throttler

### Community 155 - "entorno.ts"
Cohesion: 0.15
Nodes (8): Entorno, SEGUNDOS_POR_UNIDAD, segundosDeExpira(), BASE, validarEntorno(), Checklist de seguridad RNF04, Como repetir la revision, Resultado

### Community 157 - "CafeinaService"
Cohesion: 0.27
Nodes (4): aItemLocal(), CafeinaService, fechaLima(), ordenarRecientes()

### Community 158 - "pwa-e2e/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, types, extends, include, ../../tsconfig.base.json

### Community 163 - "Cuentas de prueba por rol (solo local y staging)"
Cohesion: 0.50
Nodes (3): Cuentas de prueba por rol (solo local y staging), Permisos esperados (verificados contra la API), Staging (Render)

### Community 165 - "notificaciones.service.ts"
Cohesion: 0.16
Nodes (7): NotificacionesService, TurnoAsignadoNotificacionListener, EVENTO_PLAN_GENERADO, PlanGeneradoEvento, @nestjs/config, @nestjs/schedule, web-push

### Community 166 - "app.module.ts"
Cohesion: 0.12
Nodes (11): CafeinaModule, IngestaSyncHandler, CircadianoModule, HistorialModule, IndicadoresModule, NotificacionesModule, OperacionesModule, PlataformaModule (+3 more)

### Community 167 - "soporte.ts"
Cohesion: 0.20
Nodes (12): contarOutbox(), crearCuentaEIngresar(), generarFechasLima(), leerOutbox(), obtenerAccessToken(), OperacionOutbox, claveDe(), correoDe() (+4 more)

### Community 168 - "IngestaCafeinaRespuestaDto"
Cohesion: 0.39
Nodes (5): 1. Arquitectura y SOLID, CafeinaActivaDto, ConsumoDiaDto, CrearIngestaCafeinaDto, IngestaCafeinaRespuestaDto

### Community 170 - "proximo-turno.models.ts"
Cohesion: 0.40
Nodes (3): EstadoVistaTurno, ConfirmacionTurnoPayload, EstadoConfirmacionContrato

### Community 171 - "CLAUDE.md — CircaRuta (Transporte Cueva S.A.C.)"
Cohesion: 0.07
Nodes (31): Estado, 0. Carga de contexto bajo demanda (no precargar), 10. Flujo Git y validación pre-PR, 11. Protocolo MCP de Notion (estado vivo), 12. CONSTRAINTS.md (límites duros), 13. graphify, 14. Sistema de diseño (fuente: Figma "Gestor Circadiano — Prototipo PWA"), 2. Stack (+23 more)

### Community 174 - "PlanDiarioDto"
Cohesion: 0.15
Nodes (10): ConsumoItem, resumenLocal(), INICIAL_DIA, MiConsumoComponent, NOMBRE_DIA, AHORA, conConsumo(), EN_COLA (+2 more)

### Community 177 - "Rol"
Cohesion: 0.18
Nodes (7): ActualizarUsuarioAdminDto, ActualizarUsuarioAdminDto, ESTADOS_USUARIO, EstadoUsuario, UsuarioDto, Rol, ROLES

### Community 179 - "6. Restricciones"
Cohesion: 0.40
Nodes (5): 6. Restricciones, Accesibilidad, Calendario, Privacidad, Técnicas

## Knowledge Gaps
- **66 isolated node(s):** `./tsconfig.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json`, `./tsconfig.json` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1234 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **77 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `sync.controller.ts`, `PrismaService`, `api/src/main.ts`, `notificaciones.service.ts`, `app.module.ts`, `plataforma.module.ts`, `rutas.controller.ts`, `operaciones.service.ts`, `modulos/aptitud/aptitud.service.ts`, `aptitud-cp12.e2e.spec.ts`, `modulos/historial/historial.service.ts`, `salud.controller.ts`, `contracts/src/index.ts`, `package.json`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `./tsconfig.json`, `../../tsconfig.base.json`, `../../tsconfig.base.json` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sync.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07364114552893045 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `auth.interceptor.ts`, `plan-hoy.component.ts`, `paginas/cafeina/cafeina.service.ts`, `offline-store.service.ts`, `diario/diario.service.ts`, `@angular/router`, `aptitud.component.ts`, `@angular/common`, `historial.component.ts`, `PlanDiarioDto`, `plan.service.ts`, `sesion.service.ts`, `BebidaDto`, `package.json`, `outbox.service.spec.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `offline-store.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14814814814814814 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._