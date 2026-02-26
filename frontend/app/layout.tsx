import './globals.css';
import Navbar from './Navbar';

export const metadata = { 
  title: 'LA RIVERA | Elegance Redefined',
  description: 'Luxury dresses for the modern woman.' 
};

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar /> 
        <main className="min-h-screen">{children}</main>
        <footer className="footer container">
          <div className="border-t border-white/5 py-10 mt-20 opacity-50 text-sm">
            © 2026 LA RIVERA. All Rights Reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}