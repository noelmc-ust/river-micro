'use client';
import { useEffect, useState } from 'react';

export default function Wishlist() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/shop/wishlist').then(r => r.json()).then(data => setItems(data.products));
  }, []);

  return (
    <div className="container py-20">
      <h1 className="mb-10 italic">Your <span className="text-gold">Curated</span> Favourites</h1>
      {items.length === 0 ? (
        <div className="card p-20 text-center">
            <p className="text-muted mb-6">Your wishlist is empty.</p>
            <a href="/catalog" className="btn ghost">Discover Boutique</a>
        </div>
      ) : (
        <div className="grid">
          {items.map(p => (
            <div key={p.id} className="card">
              <img src={p.imageUrl} className="w-full h-64 object-cover" />
              <div className="pad">
                <h4>{p.name}</h4>
                <button className="btn w-full mt-4">Move to Bag</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}