'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeHero from "@/components/HomeHero";
import StatsBar from "@/components/StatsBar";
import Link from 'next/link';

export default function HomeClient() {
  const steps = [
    {
      num: '01',
      icon: '📋',
      title: 'Subscribe & Choose',
      desc: 'Pick a monthly or yearly plan. Select the charity closest to your heart. A portion of every subscription goes directly to them.'
    },
    {
      num: '02',
      icon: '⛳',
      title: 'Enter Your Scores',
      desc: 'Log your last 5 Stableford scores after each round. Your scores are your draw tickets — the better you play, the better your match odds.'
    },
    {
      num: '03',
      icon: '🎯',
      title: 'Win & Impact',
      desc: 'Monthly draws award 3, 4, and 5-number match prizes. Winners verify scores and receive payouts. The jackpot rolls over until claimed.'
    }
  ];

  return (
    <main className="main-container animate-fade-up">
      <Navbar />
      
      <section id="home" className="hero-section">
        <HomeHero />
      </section>

      <StatsBar />

      <section className="section">
        <div className="section-label">How It Works</div>
        <div className="section-title">Golf. Charity. Rewards.</div>
        <div className="section-sub">Three pillars working together to make every round you play count for something bigger.</div>
        <div className="steps">
          {steps.map((step, i) => (
            <div className="step-card" key={i}>
              <div className="step-num">{step.num}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED CHARITY SPOTLIGHT */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-label">Spotlight</div>
        <div className="section-title">This Month's Featured Charity</div>
        <div style={{ marginTop: '32px' }} className="featured-banner">
          <div className="featured-image">
            <img src="/charity_water.png" alt="Water Mission" className="spotlight-img" />
          </div>
          <div className="featured-content">
            <h2>💧 Water Mission International</h2>
            <p>Delivering clean water and sanitation solutions to communities in crisis across 57 countries. Every round you play helps build wells, filters, and sustainable water systems.</p>
            <div className="featured-meta">
              <div className="featured-meta-item"><div className="val">£43,200</div><div className="key">Raised This Month</div></div>
              <div className="featured-meta-item"><div className="val">1,840</div><div className="key">Supporters</div></div>
              <div className="featured-meta-item"><div className="val">500+</div><div className="key">Lives Impacted</div></div>
            </div>
            <Link href="/charities" className="btn-primary" style={{ marginTop: '28px' }}>
              View All Charities →
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        .main-container {
          min-height: 100vh;
        }
        .hero-section {
          padding-top: 80px;
        }
        .steps { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:56px; }
        .step-card {
          background:var(--card); border:1px solid var(--border);
          border-radius:20px; padding:32px;
          position:relative; overflow:hidden;
          transition: border-color 0.3s, transform 0.3s;
        }
        .step-card:hover { border-color:rgba(0,229,255,0.25); transform:translateY(-4px); }
        .step-num {
          font-family:'Clash Display',sans-serif; font-size:72px; font-weight:700;
          color:rgba(255,255,255,0.04); position:absolute; top:10px; right:20px; line-height:1;
        }
        .step-icon { font-size:28px; margin-bottom:20px; }
        .step-card h3 { font-family:'Clash Display',sans-serif; font-size:22px; font-weight:600; margin-bottom:10px; color: #fff; }
        .step-card p { color:var(--muted); font-size:14px; line-height:1.7; }

        .featured-banner {
          background: linear-gradient(135deg, rgba(0,229,255,0.08) 0%, rgba(124,58,237,0.12) 100%);
          border:1px solid rgba(0,229,255,0.15);
          border-radius:24px; padding:48px;
          display:grid; grid-template-columns:300px 1fr; gap:48px; align-items:center;
          position:relative; overflow:hidden;
        }
        .featured-image {
          width: 100%; height: 100%; border-radius: 16px; overflow: hidden;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .spotlight-img { width: 100%; height: 100%; object-fit: cover; opacity: 0.9; }

        .featured-banner::before {
          content:'SPOTLIGHT';
          position:absolute; top:20px; right:20px;
          font-size:10px; font-weight:700; letter-spacing:2px; color:var(--cyan);
          background:rgba(0,229,255,0.1); border:1px solid rgba(0,229,255,0.2);
          padding:4px 12px; border-radius:100px;
        }
        .featured-banner h2 { font-family:'Clash Display',sans-serif; font-size:32px; font-weight:700; margin-bottom:10px; color: #fff; }
        .featured-banner p { color:var(--muted); font-size:15px; line-height:1.7; max-width:520px; }
        .featured-meta { display:flex; gap:32px; margin-top:24px; flex-wrap: wrap; }
        .featured-meta-item .val { font-family:'Clash Display',sans-serif; font-size:28px; font-weight:700; color:var(--cyan); }
        .featured-meta-item .key { font-size:12px; color:var(--muted); margin-top:2px; }

        @media (max-width:900px) {
          .steps { grid-template-columns: 1fr; }
          .featured-banner { padding: 32px 24px; }
          .featured-banner h2 { font-size: 24px; }
        }
      `}</style>
    </main>
  );
}
