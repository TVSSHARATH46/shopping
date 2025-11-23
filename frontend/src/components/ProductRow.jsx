import React, {useState} from 'react'
export default function ProductRow({ product, onSave, onDelete, onSelect }){
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...product });

  async function save(){
    try{
      await onSave(product.id, form);
      setEditing(false);
    } catch(err){
      alert(err.error || 'Save failed');
    }
  }

  return (
    <tr onDoubleClick={onSelect}>
      <td><img src={product.image || '/placeholder.png'} alt="" style={{width:40,height:40}}/></td>
      <td>{editing ? <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/> : product.name}</td>
      <td>{editing ? <input value={form.unit} onChange={e=>setForm({...form, unit:e.target.value})}/> : product.unit}</td>
      <td>{editing ? <input value={form.category} onChange={e=>setForm({...form, category:e.target.value})}/> : product.category}</td>
      <td>{editing ? <input value={form.brand} onChange={e=>setForm({...form, brand:e.target.value})}/> : product.brand}</td>
      <td>{editing ? <input type="number" value={form.stock} onChange={e=>setForm({...form, stock: Number(e.target.value)})}/> : product.stock}</td>
      <td><span className={product.stock>0? 'label green' : 'label red'}>{product.stock>0? 'In Stock':'Out of Stock'}</span></td>
      <td>
        {editing ? (
          <>
            <button onClick={save}>Save</button>
            <button onClick={()=>{ setEditing(false); setForm({...product}); }}>Cancel</button>
          </>
        ) : (
          <>
            <button onClick={()=>setEditing(true)}>Edit</button>
            <button onClick={()=> onDelete(product.id)}>Delete</button>
          </>
        )}
      </td>
    </tr>
  )
}
