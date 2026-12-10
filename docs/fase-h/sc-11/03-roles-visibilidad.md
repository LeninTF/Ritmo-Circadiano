# SC-11 · 03 · Roles y visibilidad (I-03, I-05, I-06)

> **PROPUESTO · D-06, D-07.** Slice I1 (RBAC). La lógica de I2/I5 se propone, no se reescribe.

## 1. Hallazgo
- `I-05`, `T08`, `T08b`, `T10`, `T13`, `T16`: v1.1 define 4 roles (Trabajador, Despachador, Jefe Ops/SST, RR. HH.); CLAUDE.md §4 define otros 4 (con `administrador`, sin `rrhh`); T10/T13 asignan acciones al "admin"; ninguna tarea crea `rrhh`, que T16 necesita.
- `I-03`, `RN10`: base = el despachador ve el color solo si `compartido = true`; v1.1/T14 = lo ve "siempre". Relajación de privacidad no declarada como modificación.
- `I-06`, `T24`, `T25`, `RN10`: el jefe aprueba la reasignación y T25 se dispara con "rojo"; si la propuesta trae el motivo, el jefe infiere el estado individual.

## 2. Evidencia en el repo (develop `88220dc`, rama `feat/i1-t08-rol-despachador` `78c2341`)
- `prisma/schema/i1-plataforma.prisma:14-21` y `libs/contracts/src/rol.ts:1-6`: enum `Rol` = trabajador, jefe_operaciones, despachador, administrador. **No existe `rrhh`**.
- `prisma/schema/i5-trabajador.prisma` (`AptitudPresalida.compartido Boolean @default(false)`) y `libs/domain/src/aptitud.ts` (`colorDivulgableAlDespachador`: `null` si `compartido !== true`). `apps/api/src/modulos/aptitud/aptitud.service.ts:55,85-90` lo aplica; `aptitud.controller.ts:17` `@Roles('despachador')`.
- Rama T08, `libs/domain/src/privacidad.ts` (`proyectarEstadoOperativoDespachador`): mantiene `fuente.compartido === true && fuente.color`. **Contradice la RN10 modificada.**
- Rama T08, `libs/contracts/src/despacho.dto.ts`: `ProponerReasignacionDto.motivo: string` libre y `PropuestaReasignacionDto` lo devuelve; `despacho.service.ts:104-122` lo guarda/audita. **Riesgo I-06 materializado** si el jefe consume esa respuesta.
- `@Roles` actuales: `administrador` (usuarios-admin, exportación, parámetros), `trabajador` (diario, aptitud POST).

## 3. Matriz de 5 roles propuesta (v1.2)
| Recurso | trabajador | despachador | jefe_operaciones | rrhh | administrador |
|---|---|---|---|---|---|
| Diario, cafeína, aptitud propia, `/historial/me`, `/me/consentimiento` | ✔ (propios) | 403 | 403 | 403 | 403 |
| Estado operativo `{ registroHoy, color }` por `codigo_participante` | — | ✔ | 403 | 403 | 403 |
| Proponer reasignación (T24) | — | ✔ | 403 | 403 | 403 |
| Aprobar/rechazar reasignación | — | 403 | ✔ (motivo `no_disponible`) | 403 | 403 |
| Salidas/asignación/rutas/unidades (I2) | solo `/me` | lectura | ✔ | 403 | ✔ |
| `/indicadores/panel` (agregado k ≥ 5) | 403 | 403 | ✔ | 403 | ✔ |
| `GET /rrhh/constancia?mes=` (solo conteos) | 403 | 403 | 403 | ✔ | 403 |
| `/admin/*` (usuarios, ausencias, parámetros, exportación) | 403 | 403 | 403 | 403 | ✔ |
Token vencido → 401 en todo. El despachador **nunca** ve horas, somnolencia, cafeína ni notas.

## 4. Opciones
| # | Opción | Impacto |
|---|---|---|
| R-A (rec.) | Añadir `rrhh` al enum `Rol` (migración `i1_rol_rrhh`), `libs/contracts/src/rol.ts` y guards `canMatch`. | RN: ninguna. ERD: ALTER TYPE (I1). Endpoint: solo `/rrhh/constancia`. Riesgo: DV06 antes de liberar (T35). |
| R-B | Reutilizar `administrador` para el reporte RR. HH. | Sin migración, pero admin vería datos de bono; viola mínimo privilegio. |
| V-A (rec., D-06) | RN10 modificada: despachador ve el color **siempre**; `compartido` deja de usarse. Paso 1 reversible: forzar `true` en el servicio. Paso 2: eliminar columna (migración I5). | RN10 cambia (declarar en v1.2). Archivos ajenos: `aptitud.service.ts`, `aptitud.ts`, `privacidad.ts` de la rama T08, `i5-trabajador.prisma`. |
| V-B | Mantener `compartido`. | Contradice T14/SC-08 (despacho ciego). |
| M-A (rec., D-07) | Motivo visible al jefe = `no_disponible`; detalle solo en `audit_log` (acciones `reasignacion_*`). | I-06 resuelto sin excepción a RN10. Cambio en `ProponerReasignacionDto` (enum cerrado, no texto libre). |
| M-B | Motivo detallado | Excepción explícita a RN10; R-07 sube. |

## 5. Recomendación
R-A + V-A + M-A. En la rama T08 corregir `proyectarEstadoOperativoDespachador` (ignorar `compartido`) y reemplazar `motivo: string` por un enum cerrado (`no_disponible`); guardar el texto detallado solo en `audit_log` (sin PII clínica).

## 6. Decisiones
- **D-06** (`compartido`): Gerencia + RR. HH./Legal; ejecuta I5 (columna) con revisión I1.
- **D-07** (motivo): Gerencia / Jefe de Operaciones; ejecuta I1 (T08).
- Rol `rrhh`: Junta (SC-11); ejecuta I1 (IT-05).
