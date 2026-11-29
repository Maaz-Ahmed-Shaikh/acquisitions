import 'dotenv/config';

import { neon, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

/**
 * Neon Local (Docker) only supports HTTP for the serverless driver.
 * Apply these overrides solely when USE_NEON_LOCAL=true (dev compose).
 * Production must use the default Neon cloud serverless connection.
 * @see https://neon.com/docs/local/neon-local
 */
const useNeonLocal = process.env.USE_NEON_LOCAL === 'true';

if (useNeonLocal) {
  const host = process.env.NEON_LOCAL_HOST || 'neon-local';
  neonConfig.fetchEndpoint = `http://${host}:5432/sql`;
  neonConfig.useSecureWebSocket = false;
  neonConfig.poolQueryViaFetch = true;
}

const sql = neon(process.env.DATABASE_URL);

const db = drizzle(sql);

export { db, sql };
