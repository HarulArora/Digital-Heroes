'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';

interface CharityImpact {
  name: string;
  category: string;
  total_raised: number;
  progress: number;
}

export default function ImpactClient() {
  const [impactData, setImpactData] = useState<CharityImpact[]>([]);
  const [stats, setStats] = useState({
    totalDonated: '$2.4M',
    totalCharities: '38',
    activeMembers: '14k',
    countries: '57'
  });

  useEffect(() => {
    async function fetchImpact() {
      // Mocking some aggregated data based on charities
      const { data: charities } = await supabase.from('charities').select('name, description').limit(5);
      
      if (charities) {
        const mockImpact = charities.map((c, i) => ({
          name: c.name,
          category: 'Environment', // placeholder
          total_raised: Math.floor(Math.random() * 50000) + 10000,
          progress: 85 - (i * 10)
        })).sort((a,b) => b.total_raised - a.total_raised);
        
        setImpactData(mockImpact);
      }
    }
    fetchImpact();
  }, []);

  return (
    <main className="animate-fade-up">
      <Navbar />

      <div className="page-hero">
        <div className="section-label">Impact Model</div>
        <h1>Real Change, <em>Real Numbers</em></h1>
        <p>Every subscription. Every score. Every draw. Transparently tracked and reported — showing exactly where your contribution goes.</p>
      </div>

      <div className="impact-hero-stats">
        <div className="impact-stat"><div className="n"><em>{stats.totalDonated}</em></div><div className="l">Total Donated</div></div>
        <div className="impact-stat"><div className="n"><em>{stats.totalCharities}</em></div><div className="l">Partner Charities</div></div>
        <div className="impact-stat"><div className="n"><em>{stats.activeMembers}</em></div><div className="l">Active Members</div></div>
        <div className="impact-stat"><div className="n"><em>{stats.countries}</em></div><div className="l">Countries Reached</div></div>
      </div>

      <div className="impact-map-section">
        <div className="section-label" style={{ marginBottom: '16px' }}>Global Reach</div>
        <div className="impact-map">
          <img src="/map_impact.png" alt="Global Reach Map" className="map-img-bg" />
          <div className="map-dots">
            <div className="map-dot" style={{ top: '30%', left: '20%', animationDelay: '0s' }}></div>
            <div className="map-dot" style={{ top: '25%', left: '46%', animationDelay: '0.4s' }}></div>
            <div className="map-dot" style={{ top: '55%', left: '75%', animationDelay: '0.8s' }}></div>
            <div className="map-dot" style={{ top: '45%', left: '30%', animationDelay: '0.2s' }}></div>
            <div className="map-dot" style={{ top: '60%', left: '55%', animationDelay: '1.2s' }}></div>
            <div className="map-dot" style={{ top: '40%', left: '65%', animationDelay: '0.6s' }}></div>
            <div className="map-dot" style={{ top: '35%', left: '82%', animationDelay: '1s' }}></div>
          </div>
          <div className="map-content">
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🌍</div>
            <div className="map-title">{stats.countries} Countries & Counting</div>
            <div className="map-subtitle">Connecting performance to impact worldwide</div>
          </div>
        </div>
      </div>

      <div className="charity-impact-list">
        <div className="section-label" style={{ marginBottom: '24px' }}>Charity Leaderboard</div>
        {impactData.map((item, i) => (
          <div className="charity-impact-row" key={i}>
            <div className="charity-rank">{String(i + 1).padStart(2, '0')}</div>
            <div className="charity-impact-info">
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${item.progress}%` }}></div></div>
            </div>
            <div className="charity-impact-amount">
              <div className="v">£{item.total_raised.toLocaleString()}</div>
              <div className="l">raised</div>
            </div>
          </div>
        ))}
      </div>

      <Footer />

      <style jsx>{`
        .impact-hero-stats {
          max-width:1200px; margin:0 auto; padding:48px 60px;
          display:grid; grid-template-columns:repeat(4,1fr); gap:20px;
        }
        .impact-stat {
          background:var(--card); border:1px solid var(--border);
          border-radius:20px; padding:32px 28px;
          text-align:center; position:relative; overflow:hidden;
        }
        .impact-stat::before {
          content:''; position:absolute; top:-20px; right:-20px;
          width:80px; height:80px; border-radius:50%;
          background:radial-gradient(circle, rgba(0,229,255,0.12), transparent);
        }
        .impact-stat .n { font-family:'Clash Display',sans-serif; font-size:44px; font-weight:700; color: #fff; }
        .impact-stat .n em { font-style:normal; color:var(--cyan); }
        .impact-stat .l { color:var(--muted); font-size:13px; margin-top:6px; }

        .impact-map-section { max-width:1200px; margin:0 auto; padding:0 60px 48px; }
        .impact-map {
          background:var(--card); border:1px solid var(--border);
          border-radius:24px; height:420px;
          display:flex; align-items:center; justify-content:center;
          color:var(--muted); font-size:15px; position:relative; overflow:hidden;
        }
        .map-img-bg {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; opacity: 0.3; filter: saturate(0.5);
        }
        .impact-map::before {
          content:'';position:absolute;inset:0;
          background:radial-gradient(ellipse at 30% 50%, rgba(0,229,255,0.05), transparent 60%),
                     radial-gradient(ellipse at 70% 40%, rgba(124,58,237,0.06), transparent 60%);
          z-index: 1;
        }
        .map-dots { position:absolute; inset:0; z-index: 2; }
        .map-dot {
          position:absolute; width:10px; height:10px; border-radius:50%;
          background:var(--cyan); opacity:0.7;
          box-shadow:0 0 12px var(--cyan);
          animation: pulse 2s ease-in-out infinite;
        }
        .map-content { position:relative; z-index:3; text-align:center; }
        .map-title { font-family:'Clash Display',sans-serif; font-size:24px; font-weight:700; margin-bottom:8px; color: #fff; }
        .map-subtitle { color:var(--muted); font-size:14px; }

        .charity-impact-list { max-width:1200px; margin:0 auto; padding:0 60px 80px; }
        .charity-impact-row {
          display:grid; grid-template-columns:auto 1fr auto;
          gap:24px; align-items:center;
          background:var(--card); border:1px solid var(--border);
          border-radius:16px; padding:24px 28px; margin-bottom:16px;
          transition: border-color 0.3s;
        }
        .charity-impact-row:hover { border-color:rgba(0,229,255,0.2); }
        .charity-rank { font-family:'Clash Display',sans-serif; font-size:36px; font-weight:700; color:var(--border); width:48px; }
        .charity-impact-info h3 { font-family:'Clash Display',sans-serif; font-size:20px; font-weight:600; margin-bottom:4px; color: #fff; }
        .charity-impact-info p { color:var(--muted); font-size:13px; }
        .progress-bar { height:4px; background:rgba(255,255,255,0.08); border-radius:2px; margin-top:12px; }
        .progress-fill { height:100%; border-radius:2px; background:var(--grad); }
        .charity-impact-amount { text-align:right; }
        .charity-impact-amount .v { font-family:'Clash Display',sans-serif; font-size:28px; font-weight:700; color:var(--cyan); }
        .charity-impact-amount .l { color:var(--muted); font-size:12px; margin-top:2px; }

        @keyframes pulse {
          0%,100% { transform:scale(1); opacity:0.7; }
          50% { transform:scale(1.5); opacity:1; }
        }

        @media (max-width:900px) {
          .impact-hero-stats { grid-template-columns:repeat(2,1fr); padding:32px 24px; }
          .charity-impact-list { padding:0 24px 48px; }
          .charity-impact-row { grid-template-columns:1fr; }
        }
      `}</style>
    </main>
  );
}
