'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { Heart, Globe, TrendingUp, Award, ExternalLink } from 'lucide-react';

export default function CharityPage() {
  const [userProfile, setUserProfile] = useState<any>(null);
  const [selectedCharity, setSelectedCharity] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*, charities(*)')
          .eq('id', user.id)
          .single();
        setUserProfile(profile);
        setSelectedCharity(profile?.charities || {
          name: 'Water Mission International',
          description: 'Providing sustainable clean water solutions to communities in developing nations and disaster areas.',
          logo_url: '💧',
          website_url: '#'
        });
      } else {
        // Demo fallback
        setSelectedCharity({
          name: 'Water Mission International',
          description: 'Providing sustainable clean water solutions to communities in developing nations and disaster areas.',
          logo_url: '💧',
          website_url: '#'
        });
      }
    }
    fetchData();
  }, []);

  return (
    <div className="charity-portal">
      <div className="layout-grid">
        {/* Active Charity Card */}
        <div className="card highlight-card">
          <div className="card-header">
             <div className="flex items-center gap-3">
                <Heart size={20} className="text-red-500" />
                <h3 className="font-bold uppercase tracking-widest text-xs">Active Mission</h3>
             </div>
             <span className="badge-live">● Verified Contribution</span>
          </div>
          <div className="card-body">
             <div className="charity-hero">
                <div className="charity-logo">{selectedCharity?.logo_url || '💝'}</div>
                <div className="charity-title">
                   <h2>{selectedCharity?.name}</h2>
                   <p className="text-muted">{selectedCharity?.description}</p>
                </div>
             </div>
             
             <div className="impact-stats">
                <div className="impact-item">
                   <div className="impact-label">Current Contribution</div>
                   <div className="impact-value cyan">12.5%</div>
                </div>
                <div className="impact-item">
                   <div className="impact-label">Lifetime Impact</div>
                   <div className="impact-value">£412.50</div>
                </div>
                <div className="impact-item">
                   <div className="impact-label">Hero Rank</div>
                   <div className="impact-value purple">Gold</div>
                </div>
             </div>

             <div className="action-row">
                <button className="btn btn-grad">Adjust Percentage</button>
                <button className="btn btn-ghost">Change Mission Charity</button>
             </div>
          </div>
        </div>

        {/* Impact Map/Stats Stack */}
        <div className="stack">
           <div className="card stat-mini">
              <div className="card-body">
                 <Globe className="text-blue-400 mb-3" size={24} />
                 <h3>Global Outreach</h3>
                 <p className="text-muted text-sm">Your contributions help power missions in over 57 countries.</p>
                 <div className="prog-bar mt-4"><div className="prog-fill" style={{ width: '68%' }} /></div>
              </div>
           </div>
           
           <div className="card stat-mini">
              <div className="card-body">
                 <TrendingUp className="text-green-400 mb-3" size={24} />
                 <h3>Community Growth</h3>
                 <p className="text-muted text-sm">+15.2% more heroes joined this mission last month.</p>
              </div>
           </div>
           
           <div className="card stat-mini">
              <div className="card-body">
                 <Award className="text-amber-400 mb-3" size={24} />
                 <h3>Certification</h3>
                 <p className="text-muted text-sm">Verified 501(c)(3) Impact. Download your Tax Receipt for 2026.</p>
                 <button className="btn btn-ghost btn-xs btn-full mt-4">Download PDF ↓</button>
              </div>
           </div>
        </div>
      </div>

      <style jsx>{`
        .charity-portal { display: flex; flex-direction: column; }
        .layout-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
        .stack { display: flex; flex-direction: column; gap: 24px; }

        .card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; }
        .highlight-card { background: linear-gradient(135deg, rgba(2,4,8,1), rgba(11,14,24,0.5)); position: relative; }
        .highlight-card::after { content: ''; position: absolute; top: -20px; right: -20px; width: 100px; height: 100px; background: radial-gradient(circle, rgba(124,58,237,0.15), transparent); pointer-events: none; }
        
        .card-header { padding: 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .card-body { padding: 32px; }

        .badge-live { font-size: 10px; font-weight: 800; color: #00ff94; background: rgba(0,255,148,0.05); padding: 4px 10px; border-radius: 100px; text-transform: uppercase; }

        .charity-hero { display: flex; gap: 24px; align-items: flex-start; margin-bottom: 40px; }
        .charity-logo { width: 80px; height: 80px; background: var(--bg); border: 1px solid var(--border); border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 40px; flex-shrink: 0; }
        .charity-title h2 { font-family: 'Clash Display', sans-serif; font-size: 28px; font-weight: 700; margin-bottom: 8px; }
        .charity-title p { font-size: 15px; line-height: 1.6; }

        .impact-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: 24px; background: rgba(255,255,255,0.02); border: 1px solid var(--border); border-radius: 16px; margin-bottom: 32px; }
        .impact-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
        .impact-value { font-family: 'Clash Display', sans-serif; font-size: 24px; font-weight: 700; }
        .impact-value.cyan { color: var(--cyan); }
        .impact-value.purple { color: var(--purple); }

        .action-row { display: flex; gap: 16px; }
        
        .stat-mini h3 { font-family: 'Clash Display', sans-serif; font-size: 16px; font-weight: 600; margin-bottom: 4px; }
        .prog-bar { height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden; }
        .prog-fill { height: 100%; background: var(--grad); border-radius: 3px; }

        .btn { display: inline-flex; align-items: center; gap: 8px; border: none; font-weight: 700; cursor: pointer; border-radius: 10px; font-family: 'Satoshi', sans-serif; transition: 0.2s; }
        .btn-grad { background: var(--grad); color: #fff; padding: 12px 24px; font-size: 14px; }
        .btn-ghost { background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: #fff; padding: 12px 24px; font-size: 14px; }
        .btn-xs { padding: 8px 16px; font-size: 11px; }
        .btn-full { width: 100%; justify-content: center; }

        @media (max-width: 1000px) {
          .layout-grid { grid-template-columns: 1fr; }
          .impact-stats { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
