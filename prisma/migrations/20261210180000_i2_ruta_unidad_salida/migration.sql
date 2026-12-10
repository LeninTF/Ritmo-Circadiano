-- Columnas y tablas que estaban en el esquema sin migración (T10, T11, T12; capturado_en de I5 T14).

-- CreateEnum
CREATE TYPE "estado_unidad" AS ENUM ('operativa', 'mantenimiento', 'fuera_de_servicio');

-- CreateEnum
CREATE TYPE "estado_salida" AS ENUM ('programada', 'en_curso', 'completada', 'cancelada');

-- CreateEnum
CREATE TYPE "rol_conductor_salida" AS ENUM ('piloto', 'copiloto');

-- AlterTable: filas existentes toman la hora de la evaluación.
ALTER TABLE "aptitud_presalida" ADD COLUMN "capturado_en" TIMESTAMPTZ;
UPDATE "aptitud_presalida" SET "capturado_en" = "fecha_hora";
ALTER TABLE "aptitud_presalida" ALTER COLUMN "capturado_en" SET NOT NULL;

-- AlterTable: el DEFAULT temporal rellena las rutas existentes.
ALTER TABLE "ruta" ADD COLUMN     "actualizado_en" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "codigo" VARCHAR(50),
ADD COLUMN     "creado_en" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "es_nocturno" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "paradas" TEXT;
ALTER TABLE "ruta" ALTER COLUMN "actualizado_en" DROP DEFAULT;

-- CreateTable
CREATE TABLE "unidad" (
    "id" UUID NOT NULL,
    "codigo" VARCHAR(50) NOT NULL,
    "placa" VARCHAR(20) NOT NULL,
    "capacidad" INTEGER NOT NULL,
    "estado" "estado_unidad" NOT NULL DEFAULT 'operativa',
    "creado_en" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "unidad_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "salida" (
    "id" UUID NOT NULL,
    "id_ruta" UUID NOT NULL,
    "id_unidad" UUID NOT NULL,
    "fecha_programada" DATE NOT NULL,
    "inicio_programado" TIMESTAMPTZ NOT NULL,
    "fin_programado" TIMESTAMPTZ NOT NULL,
    "estado" "estado_salida" NOT NULL DEFAULT 'programada',
    "completa" BOOLEAN NOT NULL DEFAULT false,
    "creado_en" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "salida_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asignacion_salida" (
    "id" UUID NOT NULL,
    "id_salida" UUID NOT NULL,
    "id_usuario" UUID NOT NULL,
    "rol" "rol_conductor_salida" NOT NULL,
    "creado_en" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "asignacion_salida_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "unidad_codigo_key" ON "unidad"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "unidad_placa_key" ON "unidad"("placa");

-- CreateIndex
CREATE UNIQUE INDEX "asignacion_salida_id_salida_rol_key" ON "asignacion_salida"("id_salida", "rol");

-- CreateIndex
CREATE UNIQUE INDEX "ruta_codigo_key" ON "ruta"("codigo");

-- AddForeignKey
ALTER TABLE "salida" ADD CONSTRAINT "salida_id_ruta_fkey" FOREIGN KEY ("id_ruta") REFERENCES "ruta"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "salida" ADD CONSTRAINT "salida_id_unidad_fkey" FOREIGN KEY ("id_unidad") REFERENCES "unidad"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asignacion_salida" ADD CONSTRAINT "asignacion_salida_id_salida_fkey" FOREIGN KEY ("id_salida") REFERENCES "salida"("id") ON DELETE CASCADE ON UPDATE CASCADE;
