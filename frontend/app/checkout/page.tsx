'use client';
import { useEffect, useState } from 'react';

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  
  // Form State
  const [address, setAddress] = useState({
    fullName: '', line1: '', city: '', state: '', postalCode: '', phone: ''
  });

  useEffect(() => {
    fetch('/api/shop/cart')
      .then(r => r.json())
      .then(data => {
        setCartItems(data.items);
        const t = data.items.reduce((acc: any, i: any) => acc + (i.product.priceCents * i.qty), 0);
        setTotal(t);
      });
  }, []);

  async function handlePlaceOrder() {
    const res = await fetch('/api/shop/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        shippingAddress: address,
        appliedCode: promoCode,
        discountCents: discount
      })
    });

    if (res.ok) {
  const data = await res.json();
  // We use window.location to ensure the Navbar refreshes user state/cart counts
  window.location.href = `/orders?status=success&id=${data.orderId}`;
} else {
  const errorData = await res.json();
  alert(errorData.error || "Boutique error. Please try again.");
}
  }

  return (
    <div className="container py-20">
      <h1 className="mb-12 italic text-4xl">Finalize <span className="text-gold">Purchase</span></h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Shipping Details */}
        <div className="lg:col-span-2 space-y-8">
          <section className="form">
            <h3 className="mb-6 border-b border-white/5 pb-2">Shipping Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="field"><label>Full Name</label><input className="input" onChange={e => setAddress({...address, fullName: e.target.value})} /></div>
              <div className="field"><label>Phone</label><input className="input" onChange={e => setAddress({...address, phone: e.target.value})} /></div>
              <div className="field md:col-span-2"><label>Address Line 1</label><input className="input" onChange={e => setAddress({...address, line1: e.target.value})} /></div>
              <div className="field"><label>City</label><input className="input" onChange={e => setAddress({...address, city: e.target.value})} /></div>
              <div className="field"><label>Postal Code</label><input className="input" onChange={e => setAddress({...address, postalCode: e.target.value})} /></div>
            </div>
          </section>

          <section className="form">
            <h3 className="mb-6 border-b border-white/5 pb-2">Payment</h3>
            <p className="text-muted text-sm italic">Service is currently in 'Boutique Simulation' mode. No actual payment required.</p>
          </section>
        </div>

        {/* Right: Summary Bag */}
        <div className="lg:col-span-1">
          <div className="card p-8 sticky top-32">
            <h3 className="mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted">{item.product.name} × {item.qty}</span>
                  <span>₹{item.product.priceCents/100}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/5 pt-4 space-y-2">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{total/100}</span></div>
              <div className="flex justify-between text-gold"><span>Discount</span><span>-₹{discount/100}</span></div>
              <div className="flex justify-between text-xl font-bold mt-4">
                <span>Total</span>
                <span className="text-gold">₹{(total - discount)/100}</span>
              </div>
            </div>

            <button 
              className="btn w-full mt-8" 
              onClick={handlePlaceOrder}
              disabled={cartItems.length === 0}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}