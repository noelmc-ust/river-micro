'use client';
import { useEffect, useState } from 'react';

export default function Catalog() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/products') // Routed via next.config.mjs to Port 4003
      .then(res => res.json())
      .then(data => { setProducts(data.products || []); setLoading(false); });
  }, []);

  async function addToCart(productId: number) {
    const res = await fetch('/api/shop/cart/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, qty: 1 })
    });
    if (res.ok) alert("Added to boutique bag");
  }

  if (loading) return <div className="container py-20 text-center text-gold">Loading Collection...</div>;

  return (
    <section className="container py-10">
      <div className="mb-10">
        <span className="badge">Spring 2026</span>
        <h1 className="text-4xl italic mt-2">The <span className="text-gold">Evening</span> Collection</h1>
      </div>
      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.imageUrl} alt={p.name} className="w-full h-80 object-cover" />
            <div className="pad">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-lg">{p.name}</span>
                <span className="text-gold">₹{p.priceCents/100}</span>
              </div>
              <button onClick={() => addToCart(p.id)} className="btn w-full">Add to Bag</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}