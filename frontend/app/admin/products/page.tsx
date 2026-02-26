'use client';
import { useEffect, useState } from 'react';

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch('/api/admin/products').then(r => r.json()).then(data => setProducts(data.products));
  }, []);

async function handleAddProduct(e: any) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Create a plain object from FormData
    const rawData = Object.fromEntries(formData.entries());
    
    // Construct the final object with the correct types
    const finalData = {
      ...rawData,
      priceCents: Number(rawData.price) * 100, // Convert to number here
      stock: Number(rawData.stock || 100)
    };

    // Remove the temporary 'price' string used for calculation
    delete (finalData as any).price;

    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(finalData)
    });

    if (res.ok) {
        setShowModal(false);
        window.location.reload();
    }
  }

  return (
    <div className="container py-20">
      <div className="flex justify-between items-center mb-10">
        <h1>Inventory <span className="text-gold">Management</span></h1>
        <button className="btn" onClick={() => setShowModal(true)}>+ Add Product</button>
      </div>

      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card p-4 flex items-center gap-6">
            <img src={p.imageUrl} className="w-20 h-20 object-cover rounded-lg" />
            <div className="flex-1">
              <h3 className="font-bold">{p.name}</h3>
              <p className="text-muted text-sm">SKU: {p.sku} | Stock: {p.stock}</p>
            </div>
            <div className="text-gold font-bold">₹{p.priceCents/100}</div>
            <button className="btn ghost py-1">Edit</button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <form className="form max-w-lg" onSubmit={handleAddProduct}>
            <h2>Add New Product</h2>
            <div className="field"><label>Name</label><input className="input" name="name" required /></div>
            <div className="field"><label>Price (INR)</label><input className="input" name="price" type="number" required /></div>
            <div className="field"><label>Image URL</label><input className="input" name="imageUrl" required /></div>
            <div className="field"><label>SKU</label><input className="input" name="sku" required /></div>
            <div className="flex gap-4 mt-6">
              <button className="btn flex-1">Save Product</button>
              <button className="btn ghost" type="button" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}