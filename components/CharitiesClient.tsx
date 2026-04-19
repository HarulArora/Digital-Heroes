'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

interface Charity {
  id: string;
  name: string;
  description: string;
  logo_url: string;
  website_url: string;
  is_featured: boolean;
  category?: string; // We'll add categories in application logic or update schema later
  raised_total?: number;
}

export default function CharitiesClient() {
  const [charities, setCharities] = useState<Charity[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCharities() {
      setLoading(true);
      const { data, error } = await supabase
        .from('charities')
        .select('*')
        .order('name');
      
      if (data) {
        // For demonstration, let's assign some categories and random raised amounts if missing
        const enhancedData = data.map(c => ({
          ...c,
          category: c.category || ['Environment', 'Health', 'Education', 'Community'][Math.floor(Math.random() * 4)],
          raised_total: Math.floor(Math.random() * 50000) + 5000
        }));
        setCharities(enhancedData);
      }
      setLoading(false);
    }
    fetchCharities();
  }, []);

  const filters = ['All', 'Environment', 'Health', 'Education', 'Community'];
  
  const filteredCharities = charities.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All' || c.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const featuredCharity = charities.find(c => c.is_featured) || charities[0];

  return (
    <main className="animate-fade-up">
      <Navbar />

      <div className="page-hero">
        <div className="section-label">Partner Charities</div>
        <h1>Play for a <em>Cause</em></h1>
        <p>Choose from our vetted partner charities. Every subscription, every score, every draw — a portion goes directly to the cause you believe in.</p>
        <div className="search-bar">
          <input 
            className="search-input" 
            placeholder="🔍  Search charities…" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {filters.map(f => (
            <button 
              key={f}
              className={`filter-pill ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {!searchTerm && activeFilter === 'All' && featuredCharity && (
        <div className="featured-charity">
          <div className="featured-banner">
            <div className="featured-content">
              <h2>{featuredCharity.name}</h2>
              <p>{featuredCharity.description}</p>
              <div className="featured-meta">
                <div className="featured-meta-item"><div className="val">£43,200</div><div className="key">Raised This Month</div></div>
                <div className="featured-meta-item"><div className="val">1,840</div><div className="key">Supporters</div></div>
                <div className="featured-meta-item"><div className="val">57</div><div className="key">Countries</div></div>
              </div>
              <button className="btn-primary" style={{ marginTop: '24px' }}>Support This Charity →</button>
            </div>
          </div>
        </div>
      )}

      <div className="charities-grid">
        {loading ? (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '100px', color: 'var(--muted)' }}>
            Loading charities...
          </div>
        ) : filteredCharities.length > 0 ? (
          filteredCharities.map((charity) => {
            const categoryImageMap: {[key: string]: string} = {
              'Environment': '/charity_trees.png',
              'Health': '/charity_health.png',
              'Education': '/charity_education.png',
              'Community': '/charity_community.png',
              'Ocean': '/charity_ocean.png',
              'Water': '/charity_water.png'
            };
            const cardImg = categoryImageMap[charity.category || ''] || '/hero_charities.png';

            return (
              <div className="charity-card" key={charity.id}>
                <div className="charity-img">
                  <img src={cardImg} alt={charity.name} className="full-img" />
                </div>
                <div className="charity-body">
                  <div className="charity-tag">{charity.category}</div>
                  <h3>{charity.name}</h3>
                  <p>{charity.description}</p>
                  <div className="charity-footer">
                    <div>
                      <div className="charity-raised">£{(charity.raised_total! / 1000).toFixed(1)}k</div>
                      <div className="charity-raised-label">raised total</div>
                    </div>
                    <button className="btn-sm">Choose →</button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '100px', color: 'var(--muted)' }}>
            No charities found matching your search.
          </div>
        )}
      </div>

      <Footer />

      <style jsx>{`
        .search-bar {
          display:flex; gap:12px; margin-top:32px; flex-wrap:wrap;
        }
        .search-input {
          flex:1; min-width:240px;
          background: rgba(255,255,255,0.05); border:1px solid var(--border);
          border-radius:12px; padding:14px 20px; color:#fff; font-size:15px;
          font-family:'Satoshi',sans-serif; outline:none;
          transition: border-color 0.2s;
        }
        .search-input::placeholder { color:var(--muted2); }
        .search-input:focus { border-color:rgba(0,229,255,0.4); }
        .filter-pill {
          background:rgba(255,255,255,0.06); border:1px solid var(--border);
          border-radius:100px; padding:10px 20px; color:rgba(255,255,255,0.7);
          font-size:13px; cursor:pointer; font-family:'Satoshi',sans-serif;
          transition:all 0.2s; white-space:nowrap;
        }
        .filter-pill:hover, .filter-pill.active { background:rgba(0,229,255,0.1); border-color:rgba(0,229,255,0.3); color:var(--cyan); }

        .featured-charity {
          max-width:1200px; margin:0 auto; padding:48px 60px;
        }
        .featured-banner {
          background: linear-gradient(135deg, rgba(0,229,255,0.08) 0%, rgba(124,58,237,0.12) 100%);
          border:1px solid rgba(0,229,255,0.15);
          border-radius:24px; padding:40px 48px;
          display:grid; grid-template-columns:1fr; gap:40px; align-items:center;
          position:relative; overflow:hidden;
        }
        .featured-banner::before {
          content:'SPOTLIGHT';
          position:absolute; top:20px; right:20px;
          font-size:10px; font-weight:700; letter-spacing:2px; color:var(--cyan);
          background:rgba(0,229,255,0.1); border:1px solid rgba(0,229,255,0.2);
          padding:4px 12px; border-radius:100px;
        }
        .featured-content h2 { font-family:'Clash Display',sans-serif; font-size:32px; font-weight:700; margin-bottom:10px; color: #fff; }
        .featured-content p { color:var(--muted); font-size:15px; line-height:1.7; max-width:520px; }
        .featured-meta { display:flex; gap:32px; margin-top:24px; }
        .featured-meta-item .val { font-family:'Clash Display',sans-serif; font-size:28px; font-weight:700; color:var(--cyan); }
        .featured-meta-item .key { font-size:12px; color:var(--muted); margin-top:2px; }

        .charities-grid {
          max-width:1200px; margin:0 auto; padding:48px 60px 80px;
          display:grid; grid-template-columns:repeat(3,1fr); gap:24px;
        }
        .charity-card {
          background:var(--card); border:1px solid var(--border);
          border-radius:20px; overflow:hidden;
          transition: border-color 0.3s, transform 0.3s;
          display: flex;
          flex-direction: column;
        }
        .charity-card:hover { border-color:rgba(0,229,255,0.2); transform:translateY(-4px); }
        .charity-img {
          height:180px; background:linear-gradient(135deg,#1a1f3a,#0f1220);
          display:flex; align-items:center; justify-content:center;
          position:relative; overflow:hidden;
        }
        .charity-img img { width: 100%; height: 100%; object-fit: cover; opacity: 0.8; }
        .charity-img::after {
          content:''; position:absolute; inset:0;
          background:linear-gradient(to bottom, transparent 30%, var(--card) 100%);
        }
        .charity-body { padding:24px; flex: 1; display: flex; flex-direction: column; }
        .charity-tag {
          display:inline-block; background:rgba(0,229,255,0.08);
          border:1px solid rgba(0,229,255,0.15); color:var(--cyan);
          font-size:10px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase;
          padding:4px 12px; border-radius:100px; margin-bottom:14px;
          align-self: flex-start;
        }
        .charity-card h3 { font-family:'Clash Display',sans-serif; font-size:20px; font-weight:600; margin-bottom:8px; color: #fff; }
        .charity-card p { color:var(--muted); font-size:13px; line-height:1.7; margin-bottom:20px; flex: 1; }
        .charity-footer { display:flex; justify-content:space-between; align-items:center; padding-top:16px; border-top:1px solid var(--border); }
        .charity-raised { font-family:'Clash Display',sans-serif; font-size:22px; font-weight:700; color:var(--cyan); }
        .charity-raised-label { font-size:11px; color:var(--muted); }

        @media (max-width:900px) {
          .charities-grid, .featured-charity { padding: 32px 24px; }
          .charities-grid { grid-template-columns:1fr; }
        }
      `}</style>
    </main>
  );
}
