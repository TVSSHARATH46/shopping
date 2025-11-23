import React, {useEffect, useState, useMemo} from 'react'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import ProductsTable from '../components/ProductsTable'
import InventorySidebar from '../components/InventorySidebar'
import * as api from '../api/products'
import { toast } from 'react-toastify'

export default function ProductsPage(){
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(()=>{ load(); }, [])
  async function load(){
    const data = await api.fetchProducts();
    setProducts(data);
  }

  async function handleSearch(q){
    if (!q) { await load(); return; }
    const data = await api.searchProducts(q);
    setProducts(data);
  }

  const categories = useMemo(()=> [...new Set(products.map(p=>p.category).filter(Boolean))], [products])
  const filtered = products.filter(p => (!category || p.category === category))

  async function handleImport(file){
    const res = await api.importCSV(file)
    if (res.error) toast.error(res.error)
    else toast.success(`Added: ${res.added}, skipped: ${res.skipped}`)
    await load()
  }

  async function handleExport(){
    const blob = await api.exportCSV()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'products.csv'; a.click(); URL.revokeObjectURL(url)
  }

  async function saveInline(id, body){
    const old = products.find(p=>p.id===id)
    setProducts(ps => ps.map(p=> p.id===id ? {...p, ...body} : p))
    try{
      const updated = await api.updateProduct(id, {...body, changedBy: 'admin@example.com'})
      setProducts(ps => ps.map(p=> p.id===id ? updated : p))
    } catch(err){
      setProducts(ps => ps.map(p=> p.id===id ? old : p))
      throw err
    }
  }

  async function handleDelete(id){
    setProducts(ps => ps.filter(p=> p.id !== id))
    toast.info('Deleted (frontend only)')
  }

  return (
    <div className="container">
      <Header onAdd={()=>{}} onImportClick={()=>document.getElementById('file').click()} onExportClick={handleExport} />
      <input id="file" type="file" accept=".csv" style={{display:'none'}} onChange={e=> handleImport(e.target.files[0])} />

      <div className="controls">
        <SearchBar onSearch={handleSearch} />
        <CategoryFilter categories={categories} value={category} onChange={setCategory} />
      </div>

      <ProductsTable products={filtered} onSaveInline={saveInline} onDelete={handleDelete} onSelect={setSelected} />

      <InventorySidebar product={selected} onClose={()=>setSelected(null)} />
    </div>
  )
}
