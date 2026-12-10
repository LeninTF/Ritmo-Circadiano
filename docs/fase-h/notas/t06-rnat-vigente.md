# T06 · Nota técnica: límite RNAT de jornada acumulada vigente (I-13)

> Estado: **PROPUESTO · D-01** (decisión de Gerencia/Legal). Preparado por el agente de Fase H, sin valor legal.

## 1. Hallazgo
`I-13`, `T06`, `RN01`, `RN14`: el informe v1.1 fija `rnat_jornada_max_24h = '10'` sin fuente. El numeral 30.2 del art. 30 del D.S. 017-2009-MTC fija 10 h acumuladas en 24 h (5 h continuas de día, 4 h de noche). Ese numeral (y el 30.9) se suspendió varias veces, quedando la jornada en 12 h.

## 2. Evidencia normativa (cadena encontrada)
| Decreto | Efecto | Vigencia |
|---|---|---|
| D.S. 025-2017-MTC (dic. 2017) | Suspende 30.2 y 30.9 | hasta 31/12/2018 |
| D.S. 034-2019-MTC (10/11/2019) | Suspende 30.2 y 30.9 | hasta 30/04/2020 |
| D.S. 016-2020-MTC (jul. 2020) | Prorroga (emergencia sanitaria) | hasta 09/09/2020 |
| D.S. 028-2020-MTC, 014-2021-MTC | Prórrogas sucesivas | hasta 31/03/2021 y 02/09/2021 |
| **D.S. 016-2022-MTC (14/09/2022)** | Suspende 30.2 y 30.9 solo en la jornada máxima diaria acumulada; queda en 12 h/24 h | **hasta 30/06/2023** |

Fuentes: [DS 016-2022-MTC en El Peruano](https://busquedas.elperuano.pe/dispositivo/NL/2105250-1), [ficha en gob.pe](https://www.gob.pe/institucion/mtc/normas-legales/3623145-016-2022-mtc), [DS 034-2019-MTC](https://static.legis.pe/wp-content/uploads/2019/11/Decreto-Supremo-034-2019-MTC-LP.pdf), [DS 016-2020-MTC](http://www.sutran.gob.pe/wp-content/uploads/2020/08/DECRETO-SUPREMO-016-2020-MTC.pdf), [texto consolidado SAT, actualizado al 16/05/2025](https://www.sat.gob.pe/TransparenciaV3/Portals/0/Docs/NormasOtrasEntidades/DS_017-2009-MTC_v6.pdf).

## 3. Conclusión
El último decreto de suspensión hallado es el **D.S. 016-2022-MTC, vigente hasta el 30/06/2023**. No se halló ninguna prórroga posterior (la búsqueda web no cubre El Peruano completo; el consolidado SAT a mayo 2025 tampoco la muestra). A la fecha (10/12/2026) el numeral 30.2 recupera su texto original: **10 h acumuladas en 24 h**.
Limitación: la búsqueda no es exhaustiva. **Verificar manualmente** en El Peruano/gob.pe antes de firmar (Legal).

## 4. Opciones
| Opción | Valor | Impacto |
|---|---|---|
| A (recomendada) | `rnat_jornada_max_24h = 10` | Coincide con RN01 de CLAUDE.md §5 y con el seed de `0046a09`; sin cambio de código. |
| B | `12` | Solo si Legal confirma una prórroga posterior a 06/2023; subir `version_algoritmo` de RN01 no aplica (parámetro), pero sí registrar la norma. |

## 5. Franja nocturna
RN01 usa 22:00–05:59: parametrizar en `rnat_nocturno_inicio` / `rnat_nocturno_fin` (IT-04, WU-13). La referencia normativa va en este documento (no se agrega `descripcion` a `parametro_sistema`: sería Brecha ERD, CLAUDE.md §8).

## 6. Rama `feat/sc-t06-parametros-rnat`
Un solo commit `0046a09` (solo `prisma/seed.ts`, +21/−6). Base desfasada (22-oct) → no fusionable tal cual; además el archivo termina sin salto de línea. Plan: cherry-pick sobre `develop` en `feat/i1-t06-parametros-fase-h` (IT-04), conservando autoría.

## 7. Decisión
**D-01** — Gerencia con visto de Legal: 10 h (recomendado) o 12 h. Mientras esté PENDIENTE se siembra 10 h marcado `PROPUESTO · D-01`.
