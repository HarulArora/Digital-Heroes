'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo">
            DIGITAL<span>HEROES</span>
          </Link>
          <p>
            Empowering golfers to make a real-world impact. Join a community where every score counts towards a better future.
          </p>
          <div className="footer-social">
            <div className="social-icon">✈</div>
            <div className="social-icon">📸</div>
            <div className="social-icon">🌐</div>
          </div>
        </div>
        
        <div className="footer-col">
          <h4>Platform</h4>
          <Link href="/charities">Partner Charities</Link>
          <Link href="/draws">Monthly Draws</Link>
          <Link href="/impact">Impact Model</Link>
          <Link href="/signup">Join Mission</Link>
        </div>
        
        <div className="footer-col">
          <h4>Company</h4>
          <Link href="/how-it-works">How it Works</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2026 Digital Heroes. All rights reserved.</p>
        <p>Made with <span className="footer-heart">♥</span> for the Golf Community.</p>
      </div>

      <style jsx>{`
        .footer {
          background: #000;
          border-top: 1px solid var(--border);
          padding: 64px 60px 40px;
        }
        .footer-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 60px;
          margin-bottom: 48px;
        }
        .footer-brand .logo {
          font-size: 22px;
          margin-bottom: 20px;
          display: block;
          text-decoration: none;
          color: #fff;
          font-family: 'Clash Display', sans-serif;
          font-weight: 700;
        }
        .footer-brand .logo span { color: var(--cyan); }
        .footer-brand p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
          max-width: 320px;
        }
        .footer-social {
          display: flex;
          gap: 12px;
          margin-top: 24px;
        }
        .social-icon {
          width: 40px; height: 40px; border-radius: 10px;
          background: rgba(255,255,255,0.06); border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: all 0.2s; font-size: 16px; color: #fff;
        }
        .social-icon:hover {
          background: rgba(0,229,255,0.1);
          border-color: rgba(0,229,255,0.3);
        }
        .footer-col h4 {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-bottom: 20px;
        }
        .footer-col :global(a) {
          display: block;
          color: rgba(255,255,255,0.65);
          font-size: 14px;
          text-decoration: none;
          margin-bottom: 14px;
          transition: color 0.2s;
        }
        .footer-col :global(a):hover { color: #fff; }
        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;
          border-top: 1px solid var(--border);
          padding-top: 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }
        .footer-bottom p { color: var(--muted2); font-size: 13px; }
        .footer-heart { color: var(--purple2); }

        @media (max-width: 900px) {
          .footer { padding: 48px 24px 32px; }
          .footer-grid { grid-template-columns: 1fr; gap: 32px; }
          .footer-brand p { max-width: none; }
        }
      `}</style>
    </footer>
  );
}
