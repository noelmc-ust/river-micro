"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setUser(data.user))
      .catch(() => setUser(null));
  }, []);

  const handleLogout = async () => {
    const res = await fetch('/api/auth/logout', { method: 'POST' });
    if (res.ok) {
      window.location.href = '/login';
    }
  };

  return (
    <nav className="nav">
      <div className="container" style={{display:'flex', justifyContent:'space-between', padding: '1rem 0', alignItems: 'center'}}>
        <Link href="/" className="brand">LA RIVERA</Link>
        
        <div className="flex gap-6 items-center">
          <Link href="/catalog" className="hover:text-gold transition-colors">Catalog</Link>
          {user ? (
            <>
              <Link href="/wishlist" className="hover:text-gold transition-colors">Wishlist</Link>
              <Link href="/account" className="hover:text-gold transition-colors">Account</Link>
              {user.isAdmin && (
                <Link href="/admin" className="text-gold font-bold">Admin</Link>
              )}
              <button onClick={handleLogout} className="btn ghost" style={{padding: '0.4rem 1rem'}}>
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="btn">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
}