import { createApp } from './app.js';
import { PORT, HOST } from './config/env.js';
import { seedIfEmpty } from './db/seed.js';

seedIfEmpty();

const app = createApp();
app.listen(PORT, HOST, () => {
  console.log('[api] car-store rodando em http://localhost:' + PORT);
});
