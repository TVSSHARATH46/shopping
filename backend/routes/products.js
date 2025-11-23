const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { parseCsvBuffer } = require('../utils/csvHelpers');
const Database = require('better-sqlite3');
const db = new Database('./db/sqlite.db');

// GET /api/products - return all
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM products ORDER BY id DESC').all();
  res.json(rows);
});

// GET /api/products/search?name=abc
router.get('/search', (req, res) => {
  const q = (req.query.name || '').trim();
  const rows = db.prepare("SELECT * FROM products WHERE lower(name) LIKE '%' || lower(?) || '%' ORDER BY id DESC").all(q);
  res.json(rows);
});

// GET /api/products/export
router.get('/export', (req, res) => {
  const rows = db.prepare('SELECT * FROM products').all();
  const headers = ['id','name','unit','category','brand','stock','status','image','created_at'];
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="products.csv"');

  res.write(headers.join(',') + '\n');
  for (const r of rows) {
    const line = headers.map(h => {
      const v = r[h];
      if (v === null || v === undefined) return '';
      // Escape quotes and commas
      const s = String(v).replace(/"/g,'""');
      return '"' + s + '"';
    }).join(',');
    res.write(line + '\n');
  }
  res.end();
});

// POST /api/products/import
router.post('/import', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file provided' });
    const rows = await parseCsvBuffer(req.file.buffer);

    const insert = db.prepare('INSERT INTO products (name,unit,category,brand,stock,status,image) VALUES (?,?,?,?,?,?,?)');
    const find = db.prepare('SELECT id FROM products WHERE lower(name) = lower(?)');

    const added = [];
    const skipped = [];
    const duplicates = [];

    const tx = db.transaction((items) => {
      for (const r of items) {
        const name = (r.name || '').trim();
        if (!name) { skipped.push(r); continue; }
        const exists = find.get(name);
        if (exists) {
          duplicates.push({ name, existingId: exists.id });
          continue;
        }
        const stock = Number(r.stock) || 0;
        const status = r.status || (stock > 0 ? 'In Stock' : 'Out of Stock');
        insert.run(name, r.unit || '', r.category || '', r.brand || '', stock, status, r.image || '');
        added.push(name);
      }
    });

    tx(rows);

    res.json({ added: added.length, skipped: skipped.length, duplicates });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Import failed', details: err.message });
  }
});

// PUT /api/products/:id
router.put('/:id', express.json(), (req, res) => {
  const id = Number(req.params.id);
  const { name, unit, category, brand, stock, status, image, changedBy } = req.body;

  if (!name || typeof name !== 'string' || name.trim() === '') return res.status(400).json({ error: 'Name required' });
  const stockNum = Number(stock);
  if (!Number.isFinite(stockNum) || stockNum < 0) return res.status(400).json({ error: 'Invalid stock' });

  const conflict = db.prepare('SELECT id FROM products WHERE lower(name)=lower(?) AND id!=?').get(name, id);
  if (conflict) return res.status(400).json({ error: 'Name already used' });

  const old = db.prepare('SELECT * FROM products WHERE id=?').get(id);
  if (!old) return res.status(404).json({ error: 'Product not found' });

  const stmt = db.prepare('UPDATE products SET name=?, unit=?, category=?, brand=?, stock=?, status=?, image=? WHERE id=?');
  stmt.run(name, unit || '', category || '', brand || '', Math.floor(stockNum), status || (stockNum>0? 'In Stock':'Out of Stock'), image || '', id);

  if (old.stock !== Math.floor(stockNum)) {
    const log = db.prepare('INSERT INTO inventory_logs (productId, oldStock, newStock, changedBy) VALUES (?,?,?,?)');
    log.run(id, old.stock, Math.floor(stockNum), changedBy || 'admin');
  }

  const updated = db.prepare('SELECT * FROM products WHERE id=?').get(id);
  res.json(updated);
});

// GET /api/products/:id/history
router.get('/:id/history', (req, res) => {
  const id = Number(req.params.id);
  const rows = db.prepare('SELECT * FROM inventory_logs WHERE productId=? ORDER BY timestamp DESC').all(id);
  res.json(rows);
});

module.exports = router;
