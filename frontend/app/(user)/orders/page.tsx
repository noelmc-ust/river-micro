'use client';
import { useEffect, useState } from 'react';

export default function OrderHistory() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/shop/orders').then(r => r.json()).then(data => setOrders(data.orders));
  }, []);

  const getStatusColor = (status: string) => {
    switch(status) {
        case 'delivered': return 'text-success';
        case 'shipped': return 'text-gold';
        default: return 'text-muted';
    }
  };

  return (
    <div className="container py-20">
      <h2 className="mb-10">Purchase <span className="text-gold">History</span></h2>
      <div className="space-y-6">
        {orders.map(o => (
          <div key={o.id} className="card p-8 border-l-4 border-l-gold">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">Order ID</p>
                <p className="font-mono">#LR-{o.id.toString().padStart(6, '0')}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold uppercase text-xs ${getStatusColor(o.status)}`}>{o.status}</p>
                <p className="text-lg font-bold">₹{o.totalCents/100}</p>
              </div>
            </div>
            <div className="border-t border-white/5 pt-4">
              {o.items.map((item: any) => (
                <div key={item.id} className="text-sm text-muted py-1 flex justify-between">
                  <span>{item.name} × {item.qty}</span>
                  <span>₹{item.subtotalCents/100}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}