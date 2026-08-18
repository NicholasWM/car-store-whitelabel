import { Router } from 'express';
import type { Car, CarInput, CarStatus } from '@cs/shared';
import { db } from '../db/database.js';

const router = Router();
const STATUSES: readonly string[] = ['available', 'reserved', 'sold'];

function isValidStatus(v: unknown): v is CarStatus {
  return typeof v === 'string' && STATUSES.includes(v);
}

function parseCarInput(body: unknown): { ok: true; value: CarInput } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Corpo deve ser um objeto JSON.' };
  const b = body as Record<string, unknown>;
  const { make, model, year, price, mileage, fuel, transmission, color, description, image_url, status } = b;

  if (typeof make !== 'string' || !make.trim()) return { ok: false, error: '"make" é obrigatório.' };
  if (typeof model !== 'string' || !model.trim()) return { ok: false, error: '"model" é obrigatório.' };
  if (!Number.isInteger(year) || (year as number) < 1950 || (year as number) > new Date().getFullYear() + 1) {
    return { ok: false, error: '"year" inválido.' };
  }
  if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) return { ok: false, error: '"price" deve ser um número positivo.' };
  if (status !== undefined && !isValidStatus(status)) return { ok: false, error: '"status" deve ser available, reserved ou sold.' };

  return {
    ok: true,
    value: {
      make: make.trim(),
      model: model.trim(),
      year: year as number,
      price: Math.round(price),
      mileage: typeof mileage === 'number' && Number.isFinite(mileage) ? Math.max(0, Math.round(mileage)) : 0,
      fuel: typeof fuel === 'string' && fuel.trim() ? fuel.trim() : 'Flex',
      transmission: typeof transmission === 'string' && transmission.trim() ? transmission.trim() : 'Automática',
      color: typeof color === 'string' ? color : '',
      description: typeof description === 'string' ? description : '',
      image_url: typeof image_url === 'string' && image_url ? image_url : '/images/car-silver.svg',
      status: status ?? 'available',
    },
  };
}

const byId = (id: number) => db.prepare('SELECT * FROM cars WHERE id = ?').get(id) as Car | undefined;

router.get('/', (req, res) => {
  const { search, make, minPrice, maxPrice, status, sort } = req.query as Record<string, string | undefined>;
  let sql = 'SELECT * FROM cars WHERE 1=1';
  const params: (string | number)[] = [];

  if (search) {
    sql += ' AND (make LIKE ? OR model LIKE ? OR description LIKE ?)';
    const like = '%' + search + '%';
    params.push(like, like, like);
  }
  if (make) { sql += ' AND make = ?'; params.push(make); }
  if (minPrice) { sql += ' AND price >= ?'; params.push(Number(minPrice)); }
  if (maxPrice) { sql += ' AND price <= ?'; params.push(Number(maxPrice)); }
  if (status && status !== 'all') { sql += ' AND status = ?'; params.push(status); }

  const order =
    sort === 'price_asc' ? 'price ASC, id DESC'
    : sort === 'price_desc' ? 'price DESC, id DESC'
    : sort === 'year_desc' ? 'year DESC, id DESC'
    : sort === 'mileage_asc' ? 'mileage ASC, id DESC'
    : 'id DESC';
  sql += ' ORDER BY ' + order;

  res.json(db.prepare(sql).all(...params) as Car[]);
});

router.get('/makes', (_req, res) => {
  const rows = db.prepare('SELECT DISTINCT make FROM cars ORDER BY make').all() as { make: string }[];
  res.json(rows.map((r) => r.make));
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'id inválido' });
  const car = byId(id);
  if (!car) return res.status(404).json({ error: 'Carro não encontrado' });
  res.json(car);
});

router.post('/', (req, res) => {
  const parsed = parseCarInput(req.body);
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });
  const info = db.prepare(`
    INSERT INTO cars (make, model, year, price, mileage, fuel, transmission, color, description, image_url, status)
    VALUES (@make, @model, @year, @price, @mileage, @fuel, @transmission, @color, @description, @image_url, @status)
  `).run(parsed.value as unknown as Record<string, string | number>);
  const car = byId(Number(info.lastInsertRowid));
  res.status(201).json(car);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'id inválido' });
  if (!byId(id)) return res.status(404).json({ error: 'Carro não encontrado' });

  const parsed = parseCarInput(req.body);
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });

  db.prepare(`
    UPDATE cars SET
      make = @make, model = @model, year = @year, price = @price, mileage = @mileage,
      fuel = @fuel, transmission = @transmission, color = @color, description = @description,
      image_url = @image_url, status = @status
    WHERE id = @id
  `).run({ ...parsed.value, id } as unknown as Record<string, string | number>);
  res.json(byId(id));
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'id inválido' });
  const info = db.prepare('DELETE FROM cars WHERE id = ?').run(id);
  if (info.changes === 0) return res.status(404).json({ error: 'Carro não encontrado' });
  res.json({ ok: true });
});

export default router;
