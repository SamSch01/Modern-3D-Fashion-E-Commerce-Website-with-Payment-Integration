import React, { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
const fmt = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'})
export default function ProductCard({product}){
  const { addItem } = useCart()
  const [qty,setQty] = useState(1)
  const onAdd = ()=> addItem(product, qty)
  return (
    <article className="card">
      <img src={product.image} alt={product.name} style={{width:'100%',height:220,objectFit:'cover',borderRadius:12}} />
      <h4 style={{margin:'.6rem 0 .2rem'}}>{product.name}</h4>
      <div className="muted" style={{marginBottom:'.4rem'}}>{product.type}</div>
      <div className="price">{fmt.format(product.price)}</div>
      <p className="muted">{product.desc}</p>
      <div className="quantity">
        <label htmlFor={"qty-"+product.id}>Qty</label>
        <select id={"qty-"+product.id} value={qty} onChange={e=>setQty(Number(e.target.value))}>
          {[1,2,3,4,5].map(n=> <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      <div className="store-cta">
        <button className="btn primary" onClick={onAdd}>Add to cart</button>
      </div>
    </article>
  )
}
