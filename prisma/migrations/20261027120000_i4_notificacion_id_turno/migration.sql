-- T15: vincula el recordatorio operativo con la salida para deduplicarlo.
ALTER TABLE "notificacion" ADD COLUMN "id_turno" UUID;

-- T15 usa un tipo de notificación más descriptivo que los tipos históricos.
ALTER TABLE "notificacion" ALTER COLUMN "tipo" TYPE VARCHAR(30);

CREATE UNIQUE INDEX "notificacion_id_usuario_id_turno_tipo_key"
  ON "notificacion"("id_usuario", "id_turno", "tipo");
