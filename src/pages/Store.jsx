import React from 'react'
import Hero3D from '../three/Hero3D.jsx'
import products from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Store(){
  return (
    <main>
      <section className="hero container">
        <div>
          <h1>Modern fashion. Minimal design.</h1>
          <p>Premium tees and pants crafted for comfort. Clean lines, timeless colors, and a shopping experience inspired by Apple‑like polish.</p>
          <div style={{display:'flex',gap:'.6rem',flexWrap:'wrap'}}>
            <a className="btn primary" href="#store">Shop now</a>
            <a className="btn" href="#about">Learn more</a>
          </div>
        </div>
        <div className="canvas-wrap">
          <Hero3D />
        </div>
      </section>

      <section id="store" className="store">
        <div className="container">
          <h2 style={{marginTop:0}}>Featured products</h2>
          <div className="grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </main>
  )
}
