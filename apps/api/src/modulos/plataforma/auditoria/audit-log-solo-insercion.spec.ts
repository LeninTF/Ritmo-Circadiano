import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Verificado a mano en PostgreSQL 16 (UPDATE y DELETE fallan; purgar_audit_log borra). Aqui se
// protege la migracion contra cambios que quiten la proteccion.
const sql = readFileSync(
  join(__dirname, '../../../../../../prisma/migrations/20261210100000_i1_audit_log_solo_insercion/migration.sql'),
  'utf8',
);

describe('migracion i1_audit_log_solo_insercion (PROPUESTO · D-02)', () => {
  it('revoca UPDATE y DELETE sobre audit_log', () => {
    expect(sql).toMatch(/REVOKE UPDATE, DELETE ON TABLE "audit_log"/);
  });

  it('un trigger BEFORE UPDATE OR DELETE lanza excepcion', () => {
    expect(sql).toMatch(/BEFORE UPDATE OR DELETE ON "audit_log"/);
    expect(sql).toMatch(/RAISE EXCEPTION/);
  });

  it('la unica via de borrado es purgar_audit_log(antes_de) y no se programa', () => {
    expect(sql).toMatch(/FUNCTION purgar_audit_log\(antes_de timestamptz\)/);
    expect(sql).not.toMatch(/pg_cron|cron\.schedule/i);
  });

  it('no agrega tablas ni columnas (CLAUDE.md §8)', () => {
    expect(sql).not.toMatch(/CREATE TABLE|ADD COLUMN/i);
  });
});
