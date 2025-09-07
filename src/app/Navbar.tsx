'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <nav className="navbar">
      <div className="logo">Windsurf Dashboard</div>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </div>

      <ul className={`links ${menuOpen ? 'mobile-active' : ''}`}>
        {/* Hide Home button on Home and Dashboard pages */}
        {pathname !== '/' && pathname !== '/dashboard' && (
          <li>
            <Link href="/" className="nav-btn" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
        )}

        {/* Hide Register button on Dashboard and Register pages */}
        {pathname !== '/dashboard' && pathname !== '/register' && (
          <li>
            <Link href="/register" className="nav-btn" onClick={() => setMenuOpen(false)}>Register</Link>
          </li>
        )}

        {/* Show Logout only on Dashboard */}
        {pathname === '/dashboard' && (
          <li>
            <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="logout-btn">Logout</button>
          </li>
        )}

        {/* Show Login only if not on Dashboard or Login page */}
        {pathname !== '/dashboard' && pathname !== '/login' && (
          <li>
            <Link href="/login" className="nav-btn" onClick={() => setMenuOpen(false)}>Login</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
