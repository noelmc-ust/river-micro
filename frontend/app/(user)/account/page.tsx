'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AccountPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(data => setUser(data.user));
  }, []);

  if (!user) return <div className="container py-20">Authenticating...</div>;

  return (
    <div className="container py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="card p-8 col-span-1">
          <div className="badge mb-4">Verified Member</div>
          <h2 className="text-xl mb-6">{user.name}</h2>
          <p className="text-muted text-sm mb-2">Email: {user.email}</p>
          <p className="text-muted text-sm">Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
          <button className="btn ghost w-full mt-10">Edit Profile</button>
        </div>
        
        <div className="col-span-2 space-y-6">
          <div className="card p-8 flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Recent Orders</h3>
              <p className="text-sm text-muted">Check status of your deliveries</p>
            </div>
            <Link href="/orders" className="text-gold">View All →</Link>
          </div>
          <div className="card p-8 flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Shipping Addresses</h3>
              <p className="text-sm text-muted">Manage your delivery locations</p>
            </div>
            <Link href="/addresses" className="text-gold">Manage →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}