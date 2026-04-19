'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { Plus, Search, Calendar, Target, Loader2 } from 'lucide-react';

export default function ScoresPage() {
  const [scores, setScores] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchScores() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('golf_scores')
          .select('*')
          .eq('user_id', user.id)
          .order('date', { ascending: false });
        setScores(data || []);
      }
      setIsLoading(false);
    }
    fetchScores();
  }, []);

  if (isLoading) return <div className="loading-state"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="scores-portal">
      <div className="card">
        <div className="table-toolbar">
          <div className="search-box">
             <Search size={18} className="text-muted" />
             <input placeholder="Search records by month or score..." />
          </div>
          <div className="filter-group">
            <button className="btn btn-ghost btn-sm"><Calendar size={14} /> Date Range</button>
            <button className="btn btn-grad btn-sm"><Plus size={16} /> Log New Score</button>
          </div>
        </div>

        <div className="score-rows">
           {scores.map((s, i) => (
             <div key={i} className="score-item">
                <div className="score-main">
                   <div className="score-vis">
                      <Target size={16} className="text-cyan" />
                      <span className="score-val">{s.score}</span>
                   </div>
                   <div className="score-info">
                      <div className="score-title">Stableford Entry #{scores.length - i}</div>
                      <div className="score-meta">{s.date} • Verified Round</div>
                   </div>
                </div>
                <div className="score-badges">
                   <span className="badge-pill">Published</span>
                   <button className="icon-btn-ghost">Edit</button>
                </div>
             </div>
           ))}
           {scores.length === 0 && (
             <div className="empty-state">No score records found for this period.</div>
           )}
        </div>
      </div>

      <style jsx>{`
        .scores-portal { display: flex; flex-direction: column; }
        .loading-state { height: 40vh; display: flex; align-items: center; justify-content: center; color: var(--cyan); }
        
        .card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; }
        
        .table-toolbar {
          padding: 24px; border-bottom: 1px solid var(--border);
          display: flex; justify-content: space-between; align-items: center;
          gap: 16px; flex-wrap: wrap;
        }
        .search-box {
           flex: 1; min-width: 260px; display: flex; align-items: center; gap: 12px;
           background: rgba(255,255,255,0.03); border: 1px solid var(--border);
           border-radius: 12px; padding: 0 16px; height: 44px;
        }
        .search-box input { background: none; border: none; outline: none; color: #fff; font-size: 14px; width: 100%; }
        
        .filter-group { display: flex; gap: 12px; }

        .score-rows { padding: 12px; }
        .score-item {
          display: flex; justify-content: space-between; align-items: center;
          padding: 18px 20px; border-radius: 14px; transition: 0.2s;
        }
        .score-item:hover { background: rgba(255,255,255,0.02); }
        
        .score-main { display: flex; align-items: center; gap: 20px; }
        .score-vis {
           width: 52px; height: 52px; background: var(--bg); border: 1px solid var(--border);
           border-radius: 14px; display: flex; flex-direction: column; gap: 2px;
           align-items: center; justify-content: center;
        }
        .score-val { font-family: 'Clash Display', sans-serif; font-size: 20px; font-weight: 700; color: #fff; }
        .text-cyan { color: var(--cyan); }

        .score-info .score-title { font-weight: 700; font-size: 15px; margin-bottom: 2px; }
        .score-meta { font-size: 12px; color: var(--muted); }

        .score-badges { display: flex; align-items: center; gap: 16px; }
        .badge-pill {
           font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;
           color: #00ff94; background: rgba(0,255,148,0.05); border: 1px solid rgba(0,255,148,0.1);
           padding: 4px 10px; border-radius: 100px;
        }
        
        .icon-btn-ghost {
          background: none; border: 1px solid var(--border); color: var(--muted);
          font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: 8px;
          cursor: pointer; transition: 0.2s;
        }
        .icon-btn-ghost:hover { color: #fff; border-color: rgba(255,255,255,0.2); }

        .btn { display: inline-flex; align-items: center; gap: 8px; border: none; font-weight: 700; cursor: pointer; border-radius: 10px; font-family: 'Satoshi', sans-serif; }
        .btn-grad { background: var(--grad); color: #fff; padding: 10px 20px; }
        .btn-ghost { background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: #fff; padding: 10px 16px; }
        .btn-sm { font-size: 12px; }

        .empty-state { text-align: center; color: var(--muted); padding: 60px; }

        @media (max-width: 768px) {
          .table-toolbar { flex-direction: column; align-items: stretch; }
          .score-badges { display: none; }
        }
      `}</style>
    </div>
  );
}
