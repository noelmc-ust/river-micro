'use client';
import Link from 'next/link';
import { GalleryVerticalEnd } from "lucide-react";

export default function Login() {
  async function handleLogin(e: any) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (res.ok) window.location.href = '/catalog';
    else alert("Invalid credentials");
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-black p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 self-center font-medium text-white">
          <div className="flex size-8 items-center justify-center rounded-md bg-gold text-black">
            <GalleryVerticalEnd className="size-5" />
          </div>
          LA RIVERA
        </div>
        
        {/* Login Form Card */}
        <div className="rounded-xl border border-white/10 bg-surface p-8 shadow-2xl">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-white">Sign In</h1>
            <p className="text-sm text-muted mt-2">Enter your credentials to enter the boutique</p>
          </div>
          
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none text-muted">Email Address</label>
              <input 
                name="email" 
                type="email" 
                required 
                className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold" 
                placeholder="m@example.com" 
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium leading-none text-muted">Password</label>
                <a href="#" className="text-xs text-gold hover:underline">Forgot?</a>
              </div>
              <input 
                name="password" 
                type="password" 
                required 
                className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold" 
              />
            </div>
            <button className="w-full bg-gold py-2 rounded-md font-bold text-black hover:bg-gold/90 transition-colors mt-4">
              Enter Boutique
            </button>
          </form>
          
          <p className="mt-6 text-center text-sm text-muted">
            New to La Rivera? <Link href="/signup" className="text-gold underline hover:text-white">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}