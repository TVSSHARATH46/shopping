Inventory App (backend + frontend)

Backend:
  cd backend
  npm install
  npm run dev

Frontend:
  cd frontend
  npm install
  npm run dev

Vite proxies /api to http://localhost:5000 via vite.config.js.
Backend will initialize the sqlite DB at ./db/sqlite.db from init.sql if missing.
