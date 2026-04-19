'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  Heart, 
  Plus, 
  Settings2, 
  Star, 
  Trash2, 
  ExternalLink, 
  Users, 
  TrendingUp,
  Globe
} from 'lucide-react';
import { CharityIcon } from '@/components/ThemedLoader';

export default function CharitiesAdmin() {
  const [charities, setCharities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCharities();
  }, []);

  const fetchCharities = async () => {
    setIsLoading(true);
    const { data } = await supabase.from('charities').select('*').order('name');
    setCharities(data || []);
    setIsLoading(false);
  };

  const deleteCharity = async (id: string) => {
    if (confirm('Are you sure? This will remove the charity from the system.')) {
      const { error } = await supabase.from('charities').delete().eq('id', id);
      if (!error) fetchCharities();
    }
  };

  if (isLoading) return <div className="admin-loading"><CharityIcon className="animate-spin" size={40} color="var(--cyan)" /></div>;

  return (
    <div className="admin-charities">
      <div className="admin-page-header">
        <div className="stats-row">
           <div className="nano-stat">
              <span className="label">Total Partners</span>
              <span className="val">{charities.length}</span>
           </div>
           <div className="nano-stat">
              <span className="label">Monthly Impact</span>
              <span className="val cyan">£14,200</span>
           </div>
        </div>
        <button className="btn btn-grad"><Plus size={18} /> Add New Partner</button>
      </div>

      <div className="charity-grid">
        {charities.map((c, i) => (
          <motion.div 
            key={c.id} 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="charity-card"
          >
            <div className="card-top">
               <div className="charity-icon-shell">
                  {c.logo_url ? <img src={c.logo_url} alt={c.name} /> : <Globe size={24} />}
               </div>
               <div className="card-badges">
                  {c.is_featured && <span className="featured-badge"><Star size={10} fill="currentColor" /> Featured</span>}
                  <span className="status-badge">Active</span>
               </div>
            </div>

            <div className="card-content">
               <h3>{c.name}</h3>
               <p>{c.description || 'Dedicated to supporting global humanitarian missions and community health.'}</p>
               
               <div className="charity-stats">
                  <div className="cs-item">
                     <Users size={14} />
                     <span>4.6k Supporters</span>
                  </div>
                  <div className="cs-item">
                     <TrendingUp size={14} />
                     <span>32% Contribution</span>
                  </div>
               </div>

               <div className="progress-bar">
                  <div className="pb-fill" style={{ width: '65%' }} />
               </div>
            </div>

            <div className="card-actions">
               <button className="btn-icon"><Settings2 size={16} /></button>
               <button className="btn-icon"><ExternalLink size={16} /></button>
               <button onClick={() => deleteCharity(c.id)} className="btn-icon red"><Trash2 size={16} /></button>
            </div>
          </motion.div>
        ))}

        <button className="add-partner-card">
           <div className="add-icon"><Plus size={24} /></div>
           <div className="add-text">Partner Mission</div>
        </button>
      </div>

      <style jsx>{`
        .admin-charities { animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity:0; transform: translateY(10px); } to { opacity:1; transform: translateY(0); } }

        .admin-page-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px; }
        .stats-row { display: flex; gap: 40px; }
        .nano-stat { display: flex; flex-direction: column; gap: 4px; }
        .nano-stat .label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }
        .nano-stat .val { font-family: 'Clash Display', sans-serif; font-size: 24px; font-weight: 700; }
        .nano-stat .val.cyan { color: var(--cyan); }

        .charity-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 24px; }
        
        .charity-card { background: var(--card); border: 1px solid var(--border); border-radius: 24px; padding: 24px; display: flex; flex-direction: column; transition: 0.2s; }
        .charity-card:hover { border-color: rgba(255,255,255,0.15); transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }

        .card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
        .charity-icon-shell { width: 56px; height: 56px; background: rgba(5,8,16,0.5); border: 1px solid var(--border); border-radius: 16px; display: flex; align-items: center; justify-content: center; color: var(--cyan); overflow: hidden; }
        .charity-icon-shell img { width: 100%; height: 100%; object-fit: cover; }
        
        .card-badges { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
        .status-badge { font-size: 9px; font-weight: 800; padding: 4px 10px; border-radius: 100px; background: rgba(0,255,148,0.1); color: #00ff94; text-transform: uppercase; }
        .featured-badge { font-size: 9px; font-weight: 800; padding: 4px 10px; border-radius: 100px; background: var(--purple-dim); color: var(--purple2); text-transform: uppercase; display: flex; align-items: center; gap: 4px; }

        .card-content h3 { font-family: 'Clash Display', sans-serif; font-size: 20px; font-weight: 600; margin: 0 0 8px; }
        .card-content p { font-size: 13px; color: var(--muted); line-height: 1.6; min-height: 42px; margin-bottom: 20px; }

        .charity-stats { display: flex; gap: 20px; margin-bottom: 16px; }
        .cs-item { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; color: var(--muted2); }
        .cs-item :global(svg) { color: var(--cyan); }

        .progress-bar { height: 6px; background: rgba(255,255,255,0.05); border-radius: 100px; overflow: hidden; margin-bottom: 24px; }
        .pb-fill { height: 100%; background: var(--grad); border-radius: 100px; }

        .card-actions { margin-top: auto; display: flex; gap: 8px; }
        .btn-icon { width: 36px; height: 36px; border-radius: 10px; background: rgba(255,255,255,0.03); border: 1px solid var(--border); color: var(--muted); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
        .btn-icon:hover { color: #fff; border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.05); }
        .btn-icon.red:hover { color: #ff4d4d; border-color: rgba(255,77,77,0.2); }

        .add-partner-card { background: none; border: 2px dashed var(--border); border-radius: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; transition: 0.2s; min-height: 300px; }
        .add-partner-card:hover { border-color: var(--cyan); background: rgba(0,229,255,0.02); }
        .add-icon { width: 56px; height: 56px; border-radius: 50%; background: rgba(255,255,255,0.03); color: var(--muted); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; transition: 0.2s; }
        .add-partner-card:hover .add-icon { background: var(--cyan-dim); color: var(--cyan); transform: rotate(90deg); }
        .add-text { font-weight: 700; color: var(--muted); font-size: 14px; }

        .btn-grad { background: var(--grad); color: #fff; border: none; padding: 12px 24px; border-radius: 12px; font-weight: 700; display: flex; align-items: center; gap: 10px; cursor: pointer; transition: 0.2s; }
        .btn-grad:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124,58,237,0.3); }

        .admin-loading { height: 60vh; display: flex; align-items: center; justify-content: center; }
      `}</style>
    </div>
  );
}
