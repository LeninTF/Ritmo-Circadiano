# SC-11 · 05 · Delta ERD07–ERD11 y RN14/RN15 (I-10, I-11, I-12)

> **PROPUESTO · D-09, D-10, D-13.** Toda tabla/columna fuera de CLAUDE.md §8 es **Brecha ERD** y se declara en su PR.

## 1. Hallazgo
- `I-10`: ERD07 (`audit_log`), ERD08 (consentimiento) y ERD09 (`ruta`) "incorporan" lo que ya existe; no se define cómo `salida`/`asignacion_salida` enlaza con `turno_laboral`, aunque el evento `TurnoAsignado { idTurno, idUsuario, fecha }` exige `idTurno`.
- `I-11`: faltan `ausencia` (T13), `reasignacion` (T24), `salida.estado='reprogramada'` + motivo (T26), tabla de consentimiento (T09) y claves de parámetros (T19, T24, hora límite, k, versión de consentimiento, velocímetro).
- `I-12`: RN14 mezcla RNAT (aprobado) con velocímetro (SC-10, sin firma).

## 2. Evidencia en el repo (prisma real)
| Elemento | Estado real | Fuente |
|---|---|---|
| `audit_log` | existe (ERD03 de CLAUDE.md §8), sin FK, sin trigger | `i1-plataforma.prisma` |
| `ruta` | existe; T11 (`d18762f`, sin fusionar) hace ALTER: `codigo`, `paradas`, `es_nocturno`, `creado_en`, `actualizado_en` | rama `feat/i2-fase-h-t11-crud-rutas` |
| `unidad` | **solo en rama** T10 (`0b79147`, sin fusionar): CREATE `unidad` + enum `estado_unidad` | rama `feat/I2-fase-h-t10-crud-unidades` |
| `turno_laboral` | existe con `estado_confirmacion`, `hora_inicio_real/fin_real` (ERD05) | `i2-operaciones.prisma:27-48` |
| `salida`, `asignacion_salida`, `reten`, `reasignacion`, `averia`, `ausencia`, `consentimiento_usuario` | **no existen** en develop ni en ramas (T12 `cfd35ed` solo borra `.rebuild.lock`) | `git ls-remote` + diff |
| consentimiento | `usuario.consentimiento` booleano + `fecha_consentimiento` | `i1-plataforma.prisma:49-50` |
| reasignación (T08) | solo auditada en `audit_log`, sin tabla | rama T08 `despacho.service.ts` |

## 3. Delta propuesto
| ERD | Cambio | Tipo | Dueño | Notas |
|---|---|---|---|---|
| ERD07 | `audit_log` solo inserción (REVOKE + trigger) + acciones `reasignacion_*` | ALTER (sin columnas) | I1 | `purgar_audit_log(antes_de)` único camino de purga (D-02) |
| ERD08 | `consentimiento_usuario(id, id_usuario, version, aceptado_en, revocado_en, medio app/papel)` | CREATE | I1 | backfill desde `usuario`; `medio='papel'` modelado, no activado (D-03) |
| ERD09 | `ruta` (T11), `unidad` (T10), `salida`, `asignacion_salida`, `averia`(`id_ruta` + `tramo`, sin lat/lng) | `ruta` ALTER; resto CREATE | I2 | `salida.estado` incluye `reprogramada` + `motivo_reprogramacion` (T26) |
| ERD10 | `reten`, `reasignacion(id, id_salida, id_original, id_reten, estado propuesta/aprobada/rechazada/por_reten, motivo_generico)` | CREATE | I2 | el motivo detallado va solo a `audit_log` |
| ERD11 | `ausencia(id, id_usuario, tipo, desde, hasta, registrado_por)` + `CHECK(hasta>=desde)`, sin texto libre | CREATE | I1 | cascada con `DELETE /me` |
| ERD11 | `aptitud_presalida.capturado_en`, `recibido_en`; `compartido` forzado `true` o eliminado (D-06) | ALTER | I5 | R-06 |
| ERD11 | `parametro_sistema`: **solo filas**, sin columna `descripcion` | seed | I1 | referencia normativa en `docs/fase-h/` |

Relación `asignacion_salida → turno_laboral`: al asignarse un conductor se crea/enlaza **un `turno_laboral` por conductor y salida** (`asignacion_salida.id_turno`, FK) y se emite `TurnoAsignado { idTurno, idUsuario, fecha }` desde ese punto (I2), que I3 consume para regenerar el plan. Evita turnos huérfanos y mantiene RN01 como única fuente de horas de conducción.

Claves de `parametro_sistema` (seed): ver `docs/fase-h/notas/t06-rnat-vigente.md`; pendientes **D-09** `reasignacion_timeout_min` y **D-10** `alerta_salida_incompleta_h` (no se siembran).

## 4. RN14 / RN15 (I-12, D-13)
| Opción | Impacto |
|---|---|
| A (rec.) | **RN14** = RNAT (5 h/4 h continuas, 10 h/24 h, franja 22:00–05:59) + aviso de relevo (15 min). **RN15** = velocímetro condicional, vigente solo con T31 firmada (`velocimetro_habilitado=false`, `velocidad_alerta_kmh=90`). Sin coordenadas ni velocidad en PostgreSQL/Dexie. |
| B | Mantener un único RN14: arrastra alcance sin firma al alcance aprobado. |

## 5. Recomendación y decisiones
Separar RN14/RN15 (D-13, Junta). Dividir los CREATE por dueño (I1: ERD07/08/11; I2: ERD09/10) para no violar CLAUDE.md §4. **D-09/D-10**: Jefe de Operaciones define X.
