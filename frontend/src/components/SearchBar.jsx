import React, {useState, useEffect} from 'react'
export default function SearchBar({ onSearch }){
  const [q, setQ] = useState('')
  useEffect(()=>{
    const t = setTimeout(()=> onSearch(q), 300);
    return ()=>clearTimeout(t);
  }, [q])
  return <input className="search" placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} />
}
