import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ErrorRequestHandler, Request, Response, NextFunction } from 'express';
import carsRouter from './routes/cars.js';
import brandRouter from './routes/brand.js';

const here = path.dirname(fileURLToPath(import.meta.url)); // apps/api/src

export function createApp(): express.Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (_req.method === 'OPTIONS') { res.sendStatus(204); return; }
    next();
  });

  const imagesDir = path.resolve(here, '../public/images');
  if (fs.existsSync(imagesDir)) app.use('/images', express.static(imagesDir));

  app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'car-store-api' }));
  app.use('/api/cars', carsRouter);
  app.use('/api/brand', brandRouter);
  app.use('/api', (_req, res) => res.status(404).json({ error: 'Rota não encontrada' }));

  // Em produção, o Express serve o build da web (SPA) na mesma origem.
  const webDist = path.resolve(here, '../../web/dist');
  const webIndex = path.join(webDist, 'index.html');
  if (fs.existsSync(webIndex)) {
    app.use(express.static(webDist));
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      res.sendFile(webIndex);
    });
  } else {
    app.get('/', (_req, res) =>
      res.type('text/plain').send('API car-store em execução. Rode "pnpm build" para servir a interface em http://localhost:3001 — ou use o dev server: pnpm dev (Vite em http://localhost:5173).')
    );
  }

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    const message = err instanceof Error ? err.message : 'Erro interno';
    res.status(500).json({ error: message });
  };
  app.use(onError);

  return app;
}
