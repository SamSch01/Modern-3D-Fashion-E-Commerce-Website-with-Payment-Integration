import React, { createContext, useContext, useMemo, useState } from 'react'
const CartCtx = createContext(null)
const fmt = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'})
export function CartProvider({children}){
  const [items,setItems] = useState([])
  function addItem(p, qty){
    setItems(prev=>{
      const i = prev.findIndex(x=>x.id===p.id)
      if(i>-1){
        const clone=[...prev]
        clone[i]={...clone[i], qty: Math.min(clone[i].qty + qty, 5)}
        return clone
      }
      return [...prev,{id:p.id,name:p.name,price:p.price,image:p.image,qty:Math.min(qty,5)}]
    })
  }
  function removeItem(id){ setItems(prev=> prev.filter(i=>i.id!==id)) }
  function setQty(id, qty){ setItems(prev=> prev.map(i=> i.id===id?{...i,qty:qty}:i)) }
  function clear(){ setItems([]) }
  const totalQty = items.reduce((a,b)=>a+b.qty,0)
  const subtotal = items.reduce((a,b)=>a+b.qty*b.price,0)
  const value = useMemo(()=>({items,addItem,removeItem,setQty,clear,totalQty,subtotal, fmt}),[items,subtotal,totalQty])
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}
export function useCart(){ return useContext(CartCtx) }
