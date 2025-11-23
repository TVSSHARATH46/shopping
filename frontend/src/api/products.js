const BASE = '/api/products';
export async function fetchProducts() { const r = await fetch(BASE); return r.json(); }
export async function searchProducts(name) { const r = await fetch(`${BASE}/search?name=${encodeURIComponent(name)}`); return r.json(); }
export async function importCSV(file) {
  const fd = new FormData(); fd.append('file', file);
  const r = await fetch(`${BASE}/import`, { method: 'POST', body: fd });
  return r.json();
}
export async function exportCSV() {
  const r = await fetch(`${BASE}/export`);
  const blob = await r.blob();
  return blob;
}
export async function updateProduct(id, body) { const r = await fetch(`${BASE}/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body)}); if (!r.ok) throw await r.json(); return r.json(); }
export async function getHistory(id) { const r = await fetch(`${BASE}/${id}/history`); return r.json(); }
