import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../apps/api/src/generated/prisma/client';

interface ParametroSeed {
  clave: string;
  valor: string;
}

const PARAMETROS_INICIALES: readonly ParametroSeed[] = [
  { clave: 'umbral_cafeina_mg', valor: '50' },
  // RN01 · D.S. N.° 017-2009-MTC (RNAT): 10 h acumuladas en 24 h (interprovincial estándar)
  { clave: 'rnat_jornada_max_24h', valor: '10' },
  { clave: 'rnat_conduccion_continua_diurna_h', valor: '5' },
  { clave: 'rnat_conduccion_continua_nocturna_h', valor: '4' },
];

async function main(): Promise<void> {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env['DATABASE_URL'] }),
  });
  try {
    // Idempotente: reejecutar no duplica ni pisa un valor ajustado a mano.
    for (const param of PARAMETROS_INICIALES) {
      await prisma.parametroSistema.upsert({
        where: { clave: param.clave },
        update: {},
        create: { clave: param.clave, valor: param.valor },
      });
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`Seed fallido: ${String(error)}\n`);
  process.exit(1);
});