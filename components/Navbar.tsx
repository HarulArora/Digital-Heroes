'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Charities', href: '/charities' },
    { name: 'Draws', href: '/draws' },
    { name: 'Impact', href: '/impact' },
    { name: 'How it Works', href: '/how-it-works' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className={`nav-container ${scrolled ? 'nav-scrolled' : ''}`}>
      <Link href="/" className="logo">
        DIGITAL<span>HEROES</span>
      </Link>

      <div className="nav-links">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={isActive(link.href) ? 'active' : ''}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="nav-actions-container desktop-btn">
        <div className="nav-actions">
          <Link 
            href="/login" 
            className={`signin-link ${isActive('/login') ? 'active' : ''}`}
          >
            Sign In
          </Link>
          <Link href="/signup" className="btn-primary">
            Join Mission
          </Link>
        </div>
      </div>

      <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={isActive(link.href) ? 'active' : ''}
              >
                {link.name}
              </Link>
            ))}
            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '5px 0' }} />
            <Link 
              href="/login" 
              onClick={() => setIsOpen(false)}
              className={isActive('/login') ? 'active' : ''}
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              onClick={() => setIsOpen(false)}
              className="btn-primary"
              style={{ marginTop: '10px' }}
            >
              Join Mission
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .nav-container {
          position: fixed; top:0; left:0; right:0; z-index:100;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 18px 60px;
          background: rgba(5,8,16,0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          transition: all 0.3s ease;
        }
        .nav-scrolled {
          padding: 12px 60px;
          background: rgba(5,8,16,0.95);
        }
        .logo { 
          font-family:'Clash Display',sans-serif; 
          font-size:22px; font-weight:700; 
          letter-spacing:-0.5px; 
          text-decoration: none;
          color: #fff;
          justify-self: start;
        }
        .logo span { color: var(--cyan); }
        
        .nav-links { 
          display:flex; gap:36px; align-items:center;
          justify-self: center;
        }
        .nav-links a {
          color: rgba(255,255,255,0.75); font-size:14px; font-weight:500;
          text-decoration:none; letter-spacing:0.3px;
          transition: color 0.2s;
        }
        .nav-links a:hover { color:#fff; }
        .nav-links a.active { color:#fff; }
        
        .nav-actions-container {
          display: flex; gap: 32px; align-items: center;
          justify-self: end;
        }

        .nav-actions { display:flex; gap:32px; align-items:center; }
        .signin-link {
          color: rgba(255,255,255,0.75); font-size:14px; font-weight:500;
          text-decoration:none; letter-spacing:0.3px;
          transition: color 0.2s;
        }
        .signin-link:hover { color:#fff; }
        .signin-link.active { color:#fff; }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
        }

        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--bg2);
          border-bottom: 1px solid var(--border);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .mobile-menu a {
          font-size: 16px;
          color: var(--muted);
          text-decoration: none;
        }
        .mobile-menu a.active {
          color: var(--cyan);
        }

        @media (max-width: 900px) {
          .nav-container { padding: 16px 24px; }
          .nav-links, .desktop-btn { display: none; }
          .mobile-toggle { display: block; }
        }
      `}</style>
    </nav>
  );
}
