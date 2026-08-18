import fs from 'node:fs';
import path from 'node:path';
import { DATA_DIR } from '../config/env.js';

for (const file of ['carstore.db', 'carstore.db-wal', 'carstore.db-shm']) {
  const target = path.join(DATA_DIR, file);
  if (fs.existsSync(target)) fs.rmSync(target);
}

const { seedIfEmpty } = await import('./seed.js');
seedIfEmpty();
console.log('[db] Banco resetado e re-seedado em', DATA_DIR);
