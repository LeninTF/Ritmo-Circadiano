-- CreateEnum
CREATE TYPE "MedioConsentimiento" AS ENUM ('app', 'papel');

-- CreateTable
CREATE TABLE "consentimiento_usuario" (
    "id" UUID NOT NULL,
    "id_usuario" UUID NOT NULL,
    "version" VARCHAR(10) NOT NULL,
    "aceptado_en" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revocado_en" TIMESTAMPTZ,
    "medio" "MedioConsentimiento" NOT NULL DEFAULT 'app',

    CONSTRAINT "consentimiento_usuario_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "consentimiento_usuario_id_usuario_version_idx" ON "consentimiento_usuario"("id_usuario", "version");

-- AddForeignKey
ALTER TABLE "consentimiento_usuario" ADD CONSTRAINT "consentimiento_usuario_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Backfill: quien ya consintio queda en la version 1.0 (medio app).
INSERT INTO "consentimiento_usuario" ("id", "id_usuario", "version", "aceptado_en", "medio")
SELECT gen_random_uuid(), u."id", '1.0', COALESCE(u."fecha_consentimiento", CURRENT_TIMESTAMP), 'app'
FROM "usuario" u
WHERE u."consentimiento" = true
  AND NOT EXISTS (SELECT 1 FROM "consentimiento_usuario" c WHERE c."id_usuario" = u."id");
