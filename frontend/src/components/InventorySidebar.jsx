import React, {useEffect, useState} from 'react'
import { getHistory } from '../api/products'

export default function InventorySidebar({ product, onClose }){
  const [history, setHistory] = useState([])
  useEffect(()=>{
    if (!product) return
    getHistory(product.id).then(setHistory).catch(()=>setHistory([]))
  }, [product])
  if (!product) return null
  return (
    <aside className="sidebar">
      <button className="close" onClick={onClose}>Close</button>
      <h3>History — {product.name}</h3>
      <table>
        <thead><tr><th>Date</th><th>Old</th><th>New</th><th>By</th></tr></thead>
        <tbody>
          {history.map(h=> (
            <tr key={h.id}><td>{new Date(h.timestamp).toLocaleString()}</td><td>{h.oldStock}</td><td>{h.newStock}</td><td>{h.changedBy}</td></tr>
          ))}
        </tbody>
      </table>
    </aside>
  )
}
