import React from 'react'
import { useCart } from '../context/CartContext.jsx'
export default function Navbar({onCart}){
  const { totalQty } = useCart()
  return (
    <nav className="nav" id="top">
      <div className="container nav-inner">
        <div className="brand">
          <div className="brand-badge">NF</div>
          <span>NovaFashion</span>
        </div>
        <div style={{display:'flex',gap:'.6rem',alignItems:'center'}}>
          <a className="btn" href="#store">Store</a>
          <button className="btn primary cart-btn" onClick={onCart}>
            View Cart {totalQty>0 && <span className="badge">{totalQty}</span>}
          </button>
        </div>
      </div>
    </nav>
  )
}
