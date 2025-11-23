const express = require('express');
const cors = require('cors');
const products = require('./routes/products');
const fs = require('fs');
const path = require('path');

// prepare db folder and initialize if needed
if (!fs.existsSync('./db')) fs.mkdirSync('./db');
if (!fs.existsSync('./db/sqlite.db')) {
  const Database = require('better-sqlite3');
  const db = new Database('./db/sqlite.db');
  const init = fs.readFileSync(path.join(__dirname, 'db', 'init.sql'), 'utf8');
  db.exec(init);
}

const app = express();
app.use(cors());

app.use('/api/products', products);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Inventory backend running on http://localhost:${PORT}`));
