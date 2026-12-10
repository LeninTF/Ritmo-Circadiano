-- CreateEnum
CREATE TYPE "tipo_ausencia" AS ENUM ('vacaciones', 'licencia', 'descanso_medico');

-- CreateTable
CREATE TABLE "ausencia" (
    "id" UUID NOT NULL,
    "id_usuario" UUID NOT NULL,
    "tipo" "tipo_ausencia" NOT NULL,
    "desde" DATE NOT NULL,
    "hasta" DATE NOT NULL,
    "registrado_por" UUID NOT NULL,

    CONSTRAINT "ausencia_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ausencia_rango_chk" CHECK ("hasta" >= "desde")
);

-- CreateIndex
CREATE INDEX "ausencia_id_usuario_desde_idx" ON "ausencia"("id_usuario", "desde");

-- AddForeignKey
ALTER TABLE "ausencia" ADD CONSTRAINT "ausencia_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;
