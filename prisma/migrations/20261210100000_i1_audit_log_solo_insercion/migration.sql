-- PROPUESTO · D-02: audit_log solo admite INSERT. La purga solo es posible con purgar_audit_log(antes_de),
-- que no se programa. Sin tablas ni columnas nuevas (CLAUDE.md §8).

-- La app se conecta con el rol dueño; REVOKE a PUBLIC cubre roles de solo uso.
REVOKE UPDATE, DELETE ON TABLE "audit_log" FROM PUBLIC;

CREATE OR REPLACE FUNCTION audit_log_bloquear_modificacion() RETURNS trigger AS $$
BEGIN
  IF current_setting('circaruta.purga_audit_log', true) = 'on' AND TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RAISE EXCEPTION 'audit_log es de solo insercion (% bloqueado)', TG_OP USING ERRCODE = '42501';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS audit_log_solo_insercion ON "audit_log";
CREATE TRIGGER audit_log_solo_insercion
  BEFORE UPDATE OR DELETE ON "audit_log"
  FOR EACH ROW EXECUTE FUNCTION audit_log_bloquear_modificacion();

-- Unica via de borrado: purga explicita por fecha. Devuelve filas borradas.
CREATE OR REPLACE FUNCTION purgar_audit_log(antes_de timestamptz) RETURNS bigint AS $$
DECLARE
  borradas bigint;
BEGIN
  PERFORM set_config('circaruta.purga_audit_log', 'on', true);
  DELETE FROM "audit_log" WHERE "fecha" < antes_de;
  GET DIAGNOSTICS borradas = ROW_COUNT;
  PERFORM set_config('circaruta.purga_audit_log', 'off', true);
  RETURN borradas;
END;
$$ LANGUAGE plpgsql;
