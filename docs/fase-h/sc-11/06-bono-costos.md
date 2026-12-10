# SC-11 · 06 · Bono (RN13) y costos (I-14, I-15)

> **PROPUESTO · D-11.** Tarifa explícita: **S/ 50 por h-h** (la de v1.1). Sin fórmula del bono en el código (T16 solo cuenta).

## 1. Hallazgo
- `I-14`, `RN13`: personal sin salidas (despachador, administrativo, agencia) tiene `D_salidas_programadas = 0` → **división por cero**; la condición "≥ 90 % de obligatorios" no les aplica; el numerador cuenta **días** y el denominador **salidas**; los escenarios suponen S/ 150 para todos. Gasto mensual recurrente fuera de los S/ 9,600.
- `I-15`: la estimación no cubre T27, T29, T30, rol `rrhh`, RF15 ni DV06; no se conocen las h-h de T10/T11.

## 2. Evidencia en el repo
- `contexto/avance01.md` y `libs/domain/src/`: **no existe** fórmula de bono (`grep -ri bono libs apps` sin resultados). El cálculo no está implementado; T16 solo exporta conteos (IT-09).
- Aritmética verificada con los datos de la auditoría: 48+64+56+24 = 192 h-h × S/ 50 = **S/ 9,600**.

## 3. Aritmética del bono (verificada)
Con S/ 150 por persona y componente voluntario = 30 % = S/ 45, obligatorio = S/ 105:
| Escenario | Fórmula plana (v1.1) | Solo 30 % voluntario para sin-salidas |
|---|---|---|
| 10 personas | 10 × 150 = S/ 1,500 | 8 con salidas × 150 + 2 sin salidas × 45 = **S/ 1,290** |
| 17 personas | 17 × 150 = S/ 2,550 | 8 con salidas × 150 + 9 sin salidas × 45 = **S/ 1,605** |

Derivación: máximo = 150·N − 105·n (n = personas sin salidas). 10 personas: n = 2 → S/ 1,290. 17 personas: n = 9 → S/ 1,605. Coinciden con la auditoría si el padrón tiene 8 personas con salidas y 9 sin ellas (a confirmar con RR. HH.).

## 4. Opciones RN13 para personal sin salidas (D-11)
| Opción | Impacto |
|---|---|
| A | Solo 30 % voluntario (S/ 45): sin división por cero; máximo menor; reporte T16 solo cuenta voluntarios. |
| B (rec. documental) | Excluidos del bono por constancia obligatoria; reciben solo componente voluntario si registran; mismo efecto que A en costo, más claro legalmente. |
| C | Fórmula propia por rol (p. ej. días laborables como denominador): requiere nueva RN y pruebas. |
**Unidades homogéneas:** numerador y denominador deben ser ambos **días** (días obligatorios cumplidos / días programados) o ambos **salidas**; no mezclar. Recomendado: días.

## 5. Reestimación (S/ 50/h-h)
| Concepto | h-h | S/ |
|---|---|---|
| Base v1.1 (SC-07…SC-10) | 192 | 9,600 |
| T27 | por definir | — |
| T29, T30 | por definir | — |
| Rol `rrhh` (T08b) | por definir | — |
| DV06 / T35 | por definir | — |
Horas de T10/T11 ya ejecutadas: **sin dato en el repo** (ver `git log` de ramas I2); informe de valor ganado pendiente. **PROPUESTO**: SC-11 suma sus h-h a las 192 y presenta total revisado; cifras se completan con la estimación del equipo (no se inventan aquí).

## 6. Decisión
**D-11**: Gerencia + RR. HH. (bono y base legal). Hasta decidir, el reporte de IT-09 entrega solo conteos.
