import { Router } from 'express';
import type { Brand } from '@cs/shared';
import { db } from '../db/database.js';

const router = Router();
const FIELDS = ['name', 'tagline', 'primary_color', 'phone', 'email', 'address', 'whatsapp'] as const;
type Field = (typeof FIELDS)[number];

router.get('/', (_req, res) => {
  const row = db.prepare('SELECT * FROM brand WHERE id = 1').get() as Brand | undefined;
  if (!row) return res.status(404).json({ error: 'Marca não encontrada' });
  res.json(row);
});

router.put('/', (req, res) => {
  const current = db.prepare('SELECT * FROM brand WHERE id = 1').get() as Brand | undefined;
  if (!current) return res.status(404).json({ error: 'Marca não encontrada' });

  const body = (req.body ?? {}) as Record<string, unknown>;
  const next: Record<string, unknown> = { ...current };

  for (const field of FIELDS) {
    const value = body[field];
    if (value === undefined) continue;
    if (typeof value !== 'string') return res.status(400).json({ error: '"' + field + '" deve ser uma string.' });
    if (field === 'name' && !value.trim()) return res.status(400).json({ error: '"name" não pode ser vazio.' });
    if (field === 'primary_color' && !/^#([0-9a-fA-F]{6})$/.test(value)) {
      return res.status(400).json({ error: '"primary_color" deve ser hex no formato #rrggbb.' });
    }
    next[field] = field === 'primary_color' ? value : (value as string);
  }

  const clean: Record<string, string> = {};
  for (const field of FIELDS) clean[field] = String(next[field] ?? "");
  db.prepare(`
    UPDATE brand SET
      name = @name, tagline = @tagline, primary_color = @primary_color,
      phone = @phone, email = @email, address = @address, whatsapp = @whatsapp
    WHERE id = 1
  `).run(clean);

  res.json(db.prepare('SELECT * FROM brand WHERE id = 1').get() as Brand);
});

export default router;
