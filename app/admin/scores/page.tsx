'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  Target, 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  Edit3, 
  Calendar, 
  TrendingUp,
  History
} from 'lucide-react';
import { ScoreIcon } from '@/components/ThemedLoader';

export default function ScoresAdmin() {
  const [scores, setScores] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalScores, setTotalScores] = useState(0);

  useEffect(() => {
    fetchScores();
  }, []);

  const fetchScores = async () => {
    setIsLoading(true);
    const { data, count } = await supabase
      .from('golf_scores')
      .select('*, profiles(full_name, email)', { count: 'exact' })
      .order('date', { ascending: false });
    
    setScores(data || []);
    setTotalScores(count || 0);
    setIsLoading(false);
  };

  const deleteScore = async (id: string) => {
    if (confirm('Permanently remove this score from the mission record?')) {
      const { error } = await supabase.from('golf_scores').delete().eq('id', id);
      if (!error) fetchScores();
    }
  };

  if (isLoading) return <div className="admin-loading"><ScoreIcon className="animate-spin" size={40} color="var(--cyan)" /></div>;

  return (
    <div className="admin-scores">
      <div className="header-stats">
        <div className="h-stat">
          <div className="h-icon"><History size={18} /></div>
          <div>
            <div className="h-label">Global Entries</div>
            <div className="h-val">{totalScores.toLocaleString()}</div>
          </div>
        </div>
        <div className="h-stat">
          <div className="h-icon green"><TrendingUp size={18} /></div>
          <div>
            <div className="h-label">Avg. Efficiency</div>
            <div className="h-val">34.2 pts</div>
          </div>
        </div>
      </div>

      <div className="card glass-card">
        <div className="table-toolbar">
          <div className="search-wrap">
            <Search size={18} className="search-icon" />
            <input className="search-inp" placeholder="Filter scores by hero name..." />
          </div>
          <div className="tool-group">
            <div className="tool-btn"><Calendar size={16} /> Date Filter</div>
            <button className="btn-grad btn-sm"><Plus size={16} /> Add Score</button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Hero Missionary</th>
                <th>Stabilized Score</th>
                <th>Mission Date</th>
                <th>Pool Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((s, i) => (
                <tr key={i}>
                  <td>
                    <div className="user-info">
                       <span className="u-name">{s.profiles?.full_name || 'Anonymous Hero'}</span>
                       <span className="u-email">{s.profiles?.email}</span>
                    </div>
                  </td>
                  <td>
                    <div className="score-cell">
                       <Target size={14} />
                       <span className="score-num">{s.score}</span>
                    </div>
                  </td>
                  <td className="muted-cell">{new Date(s.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td><span className="badge active">Authorized</span></td>
                  <td>
                    <div className="actions-cell">
                       <button className="icon-btn" title="Modify"><Edit3 size={15} /></button>
                       <button onClick={() => deleteScore(s.id)} className="icon-btn red" title="Purge"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {scores.length === 0 && (
                <tr>
                   <td colSpan={5} className="empty-row">No scores have been synchronized yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .admin-scores { animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .header-stats { display: flex; gap: 32px; margin-bottom: 32px; }
        .h-stat { display: flex; align-items: center; gap: 16px; background: var(--card); padding: 20px 28px; border-radius: 20px; border: 1px solid var(--border); }
        .h-icon { width: 44px; height: 44px; border-radius: 12px; background: rgba(0,229,255,0.05); color: var(--cyan); display: flex; align-items: center; justify-content: center; }
        .h-icon.green { color: var(--green); background: rgba(0,255,148,0.05); }
        .h-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }
        .h-val { font-family: 'Clash Display', sans-serif; font-size: 24px; font-weight: 700; color: #fff; }

        .glass-card { background: var(--card); border: 1px solid var(--border); border-radius: 24px; overflow: hidden; }
        .table-toolbar { padding: 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; gap: 20px; }

        .search-wrap { flex: 1; position: relative; max-width: 400px; }
        .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--muted); }
        .search-inp { width: 100%; background: rgba(5,8,16,0.5); border: 1px solid var(--border); border-radius: 12px; padding: 10px 10px 10px 42px; color: #fff; outline: none; }
        .search-inp:focus { border-color: var(--cyan); }

        .tool-group { display: flex; gap: 12px; }
        .tool-btn { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 13px; font-weight: 700; padding: 10px 16px; border-radius: 100px; border: 1px solid var(--border); cursor: pointer; transition: 0.2s; }
        
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; padding: 16px 24px; font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; background: rgba(255,255,255,0.02); }
        .admin-table td { padding: 18px 24px; border-bottom: 1px solid var(--border); font-size: 14px; }
        
        .user-info { display: flex; flex-direction: column; gap: 2px; }
        .u-name { font-weight: 700; color: #fff; }
        .u-email { font-size: 11px; color: var(--muted); }

        .score-cell { display: flex; align-items: center; gap: 8px; color: var(--cyan); }
        .score-num { font-family: 'Clash Display', sans-serif; font-size: 20px; font-weight: 700; }

        .badge { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 100px; text-transform: uppercase; }
        .badge.active { color: #00ff94; background: rgba(0,255,148,0.1); }

        .actions-cell { display: flex; gap: 8px; justify-content: flex-end; }
        .icon-btn { width: 34px; height: 34px; border-radius: 10px; border: 1px solid var(--border); background: rgba(255,255,255,0.02); color: var(--muted); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
        .icon-btn:hover { color: #fff; border-color: rgba(255,255,255,0.2); }
        .icon-btn.red:hover { color: #ff4d4d; border-color: rgba(255,77,77,0.2); }

        .btn-grad { background: var(--grad); color: #fff; border: none; padding: 11px 22px; border-radius: 11px; font-weight: 700; font-size: 13px; display: flex; align-items: center; gap: 10px; cursor: pointer; }
        .empty-row { padding: 60px; text-align: center; color: var(--muted); }

        .admin-loading { height: 60vh; display: flex; align-items: center; justify-content: center; }
        .muted-cell { color: var(--muted); font-size: 13px; }
        .text-right { text-align: right !important; }
      `}</style>
    </div>
  );
}
