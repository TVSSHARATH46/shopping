-- products table
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  unit TEXT,
  category TEXT,
  brand TEXT,
  stock INTEGER DEFAULT 0,
  status TEXT DEFAULT 'In Stock',
  image TEXT,
  created_at DATETIME DEFAULT (datetime('now'))
);

-- inventory logs
CREATE TABLE IF NOT EXISTS inventory_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  productId INTEGER NOT NULL,
  oldStock INTEGER,
  newStock INTEGER,
  changedBy TEXT,
  timestamp DATETIME DEFAULT (datetime('now')),
  FOREIGN KEY(productId) REFERENCES products(id)
);
