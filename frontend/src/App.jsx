import React from 'react'
import ProductsPage from './pages/ProductsPage'
import { ToastContainer } from 'react-toastify'

export default function App(){
  return (
    <>
      <ProductsPage />
      <ToastContainer position="top-right" />
    </>
  )
}
