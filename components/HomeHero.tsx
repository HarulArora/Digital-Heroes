'use client';

import Link from 'next/link';

export default function HomeHero() {
  return (
    <div className="hero-container">
      <div className="hero-left">
        <div className="hero-tag">Join the Revolution</div>
        <h1>Pars That <em>Actually</em> Matter.</h1>
        <p>The first platform where your golf performance directly fuels social impact. Play your best, choose your cause, and win premium rewards.</p>
        <div className="hero-btns">
          <Link href="/signup" className="btn-primary">Become a Hero →</Link>
          <Link href="/charities" className="btn-ghost">Partner Charities</Link>
        </div>
        <div className="hero-stat">
          <div className="num">$2.4M</div>
          <div className="label">Donated to Date</div>
        </div>
      </div>
      
      <div className="hero-visual">
        <div className="hero-img">
          <img src="/hero-image.png" alt="Premium Golf Course" className="full-img" />
        </div>
        <div className="float-card top">
          <div className="float-icon purple">💜</div>
          <div>
            <div className="float-card-label">Impact Made</div>
            <div className="float-card-val">Water for 500</div>
          </div>
        </div>
        <div className="float-card bottom">
          <div className="float-icon cyan">🏆</div>
          <div>
            <div className="float-card-label">New Winner</div>
            <div className="float-card-val">$4.5k Payout</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-container {
          display:grid; grid-template-columns:1fr 1fr;
          align-items:center; gap:60px;
          max-width:1200px; margin:0 auto; padding:80px 60px 100px;
          background: radial-gradient(ellipse 80% 60% at 70% 30%, rgba(124,58,237,0.15) 0%, transparent 70%),
                      radial-gradient(ellipse 50% 40% at 20% 80%, rgba(0,229,255,0.08) 0%, transparent 60%);
        }
        .hero-tag {
          display:inline-flex; align-items:center; gap:8px;
          background: rgba(0,229,255,0.08); border:1px solid rgba(0,229,255,0.2);
          padding:6px 16px; border-radius:100px;
          font-size:11px; font-weight:700; letter-spacing:1.5px; color:var(--cyan);
          text-transform:uppercase; margin-bottom:28px;
        }
        .hero-tag::before { content:''; width:6px; height:6px; background:var(--cyan); border-radius:50%; }
        .hero-left h1 {
          font-family:'Clash Display',sans-serif;
          font-size:68px; font-weight:700; line-height:1.05;
          letter-spacing:-2px; margin-bottom:24px;
        }
        .hero-left h1 em { font-style:normal; color:var(--cyan); }
        .hero-left p { color:var(--muted); font-size:17px; line-height:1.7; margin-bottom:40px; max-width:480px; }
        .hero-btns { display:flex; gap:14px; flex-wrap:wrap; }
        .hero-stat { margin-top:56px; }
        .hero-stat .num {
          font-family:'Clash Display',sans-serif;
          font-size:52px; font-weight:700; color:#fff;
        }
        .hero-stat .label { font-size:12px; font-weight:700; letter-spacing:2px; color:var(--muted); text-transform:uppercase; margin-top:4px; }

        .hero-visual { position:relative; }
        .hero-img {
          width:100%; border-radius:24px; overflow:hidden;
          border:1px solid var(--border);
          aspect-ratio:4/5; 
          background:var(--card);
          position:relative;
        }
        .full-img {
          width:100%; height:100%; object-fit:cover;
          opacity: 0.85; transition: opacity 0.3s;
        }
        .full-img:hover { opacity: 1; }
        .float-card {
          position:absolute; background:rgba(13,17,32,0.95);
          border:1px solid var(--border); border-radius:16px;
          padding:14px 20px; backdrop-filter:blur(20px);
          display:flex; align-items:center; gap:12px;
          z-index: 2;
        }
        .float-card.top { top:-20px; left:-30px; }
        .float-card.bottom { bottom:30px; right:-30px; }
        .float-icon {
          width:44px; height:44px; border-radius:12px;
          display:flex; align-items:center; justify-content:center;
          font-size:20px; flex-shrink:0;
        }
        .float-icon.purple { background: rgba(124,58,237,0.3); }
        .float-icon.cyan { background: rgba(0,229,255,0.2); }
        .float-card-label { font-size:10px; color:var(--muted); text-transform:uppercase; letter-spacing:1px; }
        .float-card-val { font-family:'Clash Display',sans-serif; font-size:18px; font-weight:700; }

        @media (max-width:900px) {
          .hero-container { grid-template-columns:1fr; padding:40px 24px 60px; }
          .hero-left h1 { font-size:44px; }
          .float-card.top { left: 0; }
          .float-card.bottom { right: 0; }
        }
      `}</style>
    </div>
  );
}
