import React, { useState } from 'react'
import { CartProvider } from './context/CartContext.jsx'
import Navbar from './components/Navbar.jsx'
import Store from './pages/Store.jsx'
import CartDrawer from './components/CartDrawer.jsx'

export default function App(){
  const [open,setOpen]=useState(false)
  return (
    <CartProvider>
      <Navbar onCart={()=>setOpen(true)} />
      <Store />
      <CartDrawer open={open} onClose={()=>setOpen(false)} />
      <footer className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'1rem',flexWrap:'wrap',paddingBottom:'2rem'}}>
        <small style={{color:'#475569'}}>© {new Date().getFullYear()} NovaFashion. All rights reserved.</small>
        <a className="btn" href="#top">Back to top</a>
      </footer>
    </CartProvider>
  )
}
