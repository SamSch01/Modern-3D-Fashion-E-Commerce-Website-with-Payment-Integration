import React, { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
export default function CartDrawer({open,onClose}){
  const { items, setQty, removeItem, subtotal, fmt, clear } = useCart()
  const [pay,setPay]=useState('card')
  return (
    <aside className={open?'drawer open':'drawer'} aria-hidden={!open}>
      <header>
        <strong>Your cart</strong>
        <button className="btn" onClick={onClose}>Close</button>
      </header>
      <div className="content">
        {items.length===0 && <p>No items yet.</p>}
        {items.map(i=>(
          <div className="item" key={i.id}>
            <img src={i.image} alt="" style={{width:64,height:64,objectFit:'cover',borderRadius:8}}/>
            <div>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div><strong>{i.name}</strong><div><small>{fmt.format(i.price)}</small></div></div>
                <button className="btn" onClick={()=>removeItem(i.id)}>Remove</button>
              </div>
              <div style={{display:'flex',gap:8,alignItems:'center',marginTop:6}}>
                <small>Qty</small>
                <select value={i.qty} onChange={e=>setQty(i.id, Number(e.target.value))}>
                  {[1,2,3,4,5].map(n=> <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>
          </div>
        ))}
        {items.length>0 && (
          <div className="checkout">
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <strong>Subtotal</strong>
              <strong>{fmt.format(subtotal)}</strong>
            </div>
            <small style={{color:'#475569'}}>Taxes and shipping calculated at checkout (demo).</small>
            <div className="pay-options">
              <label><input type="radio" name="pay" checked={pay==='card'} onChange={()=>setPay('card')}/> Credit / Debit Card</label>
              <label><input type="radio" name="pay" checked={pay==='paypal'} onChange={()=>setPay('paypal')}/> PayPal</label>
            </div>
            {pay==='card' && (
              <div className="pay-card">
                <div className="row">
                  <input className="input" placeholder="Cardholder name" />
                  <input className="input" placeholder="Card number" />
                </div>
                <div className="row">
                  <input className="input" placeholder="MM/YY" />
                  <input className="input" placeholder="CVC" />
                </div>
              </div>
            )}
            {pay==='paypal' && (<p>PayPal selected — you’ll be redirected on confirm. (Demo)</p>)}
            <button className="btn primary" onClick={()=>{alert('Demo checkout. Replace with Stripe/PayPal SDK.'); clear(); onClose();}}>Pay now</button>
          </div>
        )}
      </div>
      <footer>
        <small>We accept Visa, Mastercard, AmEx and PayPal (demo).</small>
      </footer>
    </aside>
  )
}
