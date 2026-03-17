import http from 'http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { env, requireEnv } from './config/env.js';
import { registerSockets } from './sockets/index.js';
import { prisma } from './config/prisma.js';

requireEnv();

const httpServer = http.createServer();

const io = new Server(httpServer, {
  cors: {
    origin: env.corsOrigin === '*' ? true : env.corsOrigin.split(',').map((s) => s.trim()),
    credentials: true,
  },
});

registerSockets(io);

const app = createApp({ io });
httpServer.on('request', app);

async function main() {
  await prisma.$connect();
  httpServer.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', err);
  process.exit(1);
});

