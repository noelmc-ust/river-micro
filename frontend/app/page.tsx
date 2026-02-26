import Link from 'next/link';

export default function Home() {
  return (
    <div className="hero-section relative h-[90vh] flex items-center overflow-hidden">
      <div className="container relative z-10">
        <span className="badge mb-4">New Arrival 2026</span>
        <h1 className="text-7xl font-light mb-6 leading-tight">
          Elegance in <br />
          <span className="italic text-gold">Every Stitch.</span>
        </h1>
        <p className="max-w-md text-muted mb-8 text-lg">
          Experience the pinnacle of luxury with our curated collection of evening wear.
        </p>
        <div className="flex gap-4">
          <Link href="/catalog" className="btn">Shop Collection</Link>
          <Link href="/signup" className="btn ghost">Explore More</Link>
        </div>
      </div>
      {/* Absolute positioned background image would go here */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-gold/10 to-transparent" />
    </div>
  );
}