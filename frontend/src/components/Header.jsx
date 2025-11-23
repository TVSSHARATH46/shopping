import React from 'react'

export default function Header({ onImportClick, onExportClick, onAdd }){
  return (
    <header className="app-header">
      <h1>Products</h1>
      <div className="header-right">
        <button className="btn" onClick={onAdd}>Add New Product</button>
        <button className="btn" onClick={onImportClick}>Import</button>
        <button className="btn" onClick={onExportClick}>Export</button>
      </div>
    </header>
  )
}
