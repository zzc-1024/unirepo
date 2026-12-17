import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { PGlite } from '@electric-sql/pglite';
import { drizzle as drizzlePg } from 'drizzle-orm/node-postgres';
import { drizzle as drizzlePglite } from 'drizzle-orm/pglite';
import { Pool } from 'pg';

export function createDatabase(env: NodeJS.ProcessEnv = process.env) {
  const provider = env.AUTH_DATABASE_PROVIDER ?? env.DATABASE_PROVIDER ?? 'pglite';

  if (provider === 'pglite') {
    const dataDir =
      env.AUTH_PGLITE_DATA_DIR ??
      env.PGLITE_DATA_DIR ??
      fileURLToPath(new URL('../../data/pglite', import.meta.url));
    if (!dataDir.trim()) throw new Error('AUTH_PGLITE_DATA_DIR must not be empty.');
    if (!/^(?:memory|idb|opfs-ahp|memfs2opfs):\/\//.test(dataDir)) {
      const path = dataDir.startsWith('file://') ? dataDir.slice(7) : dataDir;
      if (path) mkdirSync(dirname(path), { recursive: true });
    }
    const client = new PGlite(dataDir);
    return {
      provider,
      db: drizzlePglite({ client }),
      close: () => client.close(),
    } as const;
  }

  if (provider === 'pg') {
    const connectionString = env.AUTH_DATABASE_URL ?? env.DATABASE_URL;
    if (!connectionString?.trim()) {
      throw new Error('AUTH_DATABASE_URL or DATABASE_URL is required for PostgreSQL.');
    }
    const client = new Pool({ connectionString });
    return {
      provider,
      db: drizzlePg({ client }),
      close: () => client.end(),
    } as const;
  }

  throw new Error('AUTH_DATABASE_PROVIDER must be "pglite" or "pg".');
}
