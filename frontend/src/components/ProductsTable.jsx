import React from 'react'
import ProductRow from './ProductRow'
export default function ProductsTable({ products, onSaveInline, onDelete, onSelect }){
  return (
    <table className="products-table">
      <thead>
        <tr>
          <th>Image</th><th>Name</th><th>Unit</th><th>Category</th><th>Brand</th><th>Stock</th><th>Status</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map(p=> <ProductRow key={p.id} product={p} onSave={onSaveInline} onDelete={onDelete} onSelect={()=>onSelect(p)} />)}
      </tbody>
    </table>
  )
}
