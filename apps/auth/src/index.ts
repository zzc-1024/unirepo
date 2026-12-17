import { createServer } from 'node:http';

import authContract from '@repo/api/auth';
import { implement } from '@orpc/server';
import { RPCHandler } from '@orpc/server/node';
import { CORSHandlerPlugin } from '@orpc/server/plugins';

import { connection } from './database/index.js';

const os = implement(authContract);

export const router = os.router({
  heartbeat: os.heartbeat.handler(() => ({
    status: 'ok',
    service: 'auth',
  })),
});

const handler = new RPCHandler(router, {
  plugins: [new CORSHandlerPlugin()],
});

const server = createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ status: 'ok', service: 'auth' }));
    return;
  }

  const { matched } = await handler.handle(req, res, { prefix: '/rpc' });

  if (matched) return;

  res.statusCode = 404;
  res.end('Not found');
});

const host = process.env.AUTH_HOST ?? process.env.HOST ?? '0.0.0.0';
const port = Number(process.env.AUTH_PORT ?? 3001);

if (!host.trim()) throw new Error('AUTH_HOST must not be empty.');
if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new Error('AUTH_PORT must be an integer between 1 and 65535.');
}

server.listen(port, host, () => console.log(`Auth listening on ${host}:${port}`));

async function shutdown() {
  await connection.close();
  server.close();
}

process.once('SIGINT', () => void shutdown());
process.once('SIGTERM', () => void shutdown());
