-- Clave única opcional para deduplicar alertas operativas por salida y destinatario.
ALTER TABLE "notificacion"
ADD COLUMN "clave_idempotencia" VARCHAR(180);

CREATE UNIQUE INDEX "notificacion_clave_idempotencia_key"
ON "notificacion"("clave_idempotencia");
