import sql from 'mssql';

// One shared SQL Server pool per server process (reused across requests and hot reloads).
const cache = globalThis as unknown as { greenhrPool?: Promise<sql.ConnectionPool> };

export const dbConfigured = () =>
  Boolean(process.env.DB_SERVER && process.env.DB_NAME && process.env.DB_USER && process.env.DB_PASSWORD);

export function getPool(): Promise<sql.ConnectionPool> {
  if (!cache.greenhrPool) {
    const config: sql.config = {
      server: process.env.DB_SERVER!,
      port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      options: {
        instanceName: process.env.DB_INSTANCE || undefined,
        encrypt: process.env.DB_ENCRYPT !== 'false',
        trustServerCertificate: process.env.DB_TRUST_SERVER_CERT === 'true',
      },
      pool: { max: 5, min: 0, idleTimeoutMillis: 30_000 },
      connectionTimeout: 8_000,
      requestTimeout: 8_000,
    };
    // If connecting fails, forget the promise so the next request tries again.
    cache.greenhrPool = new sql.ConnectionPool(config).connect().catch((error) => {
      cache.greenhrPool = undefined;
      throw error;
    });
  }
  return cache.greenhrPool;
}

export { sql };
