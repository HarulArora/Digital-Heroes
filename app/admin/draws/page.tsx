'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  Trophy, 
  Settings, 
  Zap, 
  Calendar, 
  Dices, 
  Save, 
  ChevronRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { DrawsIcon } from '@/components/ThemedLoader';

export default function DrawsAdmin() {
  const [activeDraw, setActiveDraw] = useState<any>(null);
  const [pastDraws, setPastDraws] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchDraws();
  }, []);

  const fetchDraws = async () => {
    setIsLoading(true);
    // Fetch latest pending draw
    const { data: latest } = await supabase
      .from('draws')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();
    
    // Fetch past published draws
    const { data: past } = await supabase
      .from('draws')
      .select('*')
      .eq('status', 'published')
      .order('year', { ascending: false })
      .order('month', { ascending: false });

    setActiveDraw(latest || { month: 4, year: 2026, status: 'pending', prize_pool_total: 0 });
    setPastDraws(past || []);
    setIsLoading(false);
  };

  const handleGenerateNumbers = () => {
    const nums = new Set<number>();
    while(nums.size < 5) nums.add(Math.floor(Math.random() * 45) + 1);
    setActiveDraw({ ...activeDraw, winning_numbers: Array.from(nums).sort((a,b) => a-b) });
  };

  if (isLoading) return <div className="admin-loading"><DrawsIcon className="animate-spin" size={40} color="var(--cyan)" /></div>;

  return (
    <div className="admin-draws">
      <div className="layout-grid">
        {/* Draw Config */}
        <div className="card glass-card main-config">
          <div className="card-header">
            <div className="header-icon"><Settings size={18} /></div>
            <div className="header-text">
               <h3>Draw Configuration</h3>
               <p>Control the algorithm and scheduling</p>
            </div>
            <div className="status-pill active">LIVE PHASE</div>
          </div>

          <div className="card-body">
            <div className="form-grid">
              <div className="form-item">
                <label>Logic Engine</label>
                <div className="custom-select">
                   <Cpu size={14} className="sel-icon" />
                   <select>
                      <option>True Random (Standard)</option>
                      <option>Weighted Fairness v2.1</option>
                      <option>Proportional Distribution</option>
                   </select>
                </div>
              </div>

              <div className="form-item-row">
                 <div className="form-item">
                    <label>Draw Month</label>
                    <input type="number" defaultValue={activeDraw.month} />
                 </div>
                 <div className="form-item">
                    <label>Draw Year</label>
                    <input type="number" defaultValue={activeDraw.year} />
                 </div>
              </div>
            </div>

            <div className="stats-box">
               <div className="stat-line">
                  <span className="label">Current Pool</span>
                  <span className="value">£{(activeDraw.prize_pool_total || 0).toLocaleString()}</span>
               </div>
               <div className="stat-line">
                  <span className="label">Entrants</span>
                  <span className="value">11,204</span>
               </div>
               <div className="pool-visual">
                  <div className="pv-fill" style={{ width: '65%' }} />
               </div>
            </div>

            <div className="action-footer">
               <button className="btn btn-ghost"><Zap size={16} /> Run Simulation</button>
               <button className="btn btn-grad" disabled={isSaving}>
                  {isSaving ? <DrawsIcon className="animate-spin" /> : <><Save size={16} /> Save Configuration</>}
               </button>
            </div>
          </div>
        </div>

        {/* Numbers & Past */}
        <div className="side-stack">
           <div className="card glass-card">
              <div className="card-header">
                 <div className="header-icon"><Trophy size={18} /></div>
                 <h3>Winning Numbers</h3>
              </div>
              <div className="card-body centered">
                 <div className="ball-display">
                    <AnimatePresence mode="popLayout">
                       {(activeDraw.winning_numbers || [0,0,0,0,0]).map((n: number, i: number) => (
                         <motion.div 
                           key={`${n}-${i}`}
                           initial={{ scale: 0.5, opacity: 0 }}
                           animate={{ scale: 1, opacity: 1 }}
                           transition={{ delay: i * 0.1 }}
                           className={`number-ball ${n === 0 ? 'empty' : 'filled'}`}
                         >
                           {n === 0 ? '?' : n}
                         </motion.div>
                       ))}
                    </AnimatePresence>
                 </div>
                 <button onClick={handleGenerateNumbers} className="btn-action">
                    <Dices size={16} /> Shuffle Random Pool
                 </button>
              </div>
           </div>

           <div className="card glass-card past-list">
              <div className="card-header"><h3>Historic Cycles</h3></div>
              <div className="past-scroll">
                 {pastDraws.length === 0 ? (
                   <div className="empty-state">No past draws found.</div>
                 ) : (
                   pastDraws.map((d, i) => (
                    <div key={i} className="past-item">
                       <div className="item-info">
                          <span className="item-date">{d.month}/{d.year}</span>
                          <span className="item-badge">Finalized</span>
                       </div>
                       <div className="item-numbers">
                          {d.winning_numbers.map((n: number) => <span key={n}>{n}</span>)}
                       </div>
                    </div>
                  ))
                 )}
              </div>
           </div>
        </div>
      </div>

      <style jsx>{`
        .admin-draws { animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .layout-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 24px; }
        .side-stack { display: flex; flex-direction: column; gap: 24px; }

        .glass-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; }
        .card-header { padding: 24px; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 16px; }
        .header-icon { width: 40px; height: 40px; background: var(--cyan-dim); color: var(--cyan); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .header-text h3 { font-family: 'Clash Display', sans-serif; font-size: 18px; margin: 0; }
        .header-text p { font-size: 11px; color: var(--muted); margin: 2px 0 0; }

        .status-pill { margin-left: auto; font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 100px; background: rgba(0,255,148,0.1); color: #00ff94; border: 1px solid rgba(0,255,148,0.2); }

        .card-body { padding: 32px; }
        .form-grid { display: flex; flex-direction: column; gap: 24px; margin-bottom: 32px; }
        .form-item label { display: block; font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .form-item-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        
        .custom-select { position: relative; }
        .sel-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--cyan); }
        .custom-select select { 
          width: 100%; background: rgba(5,8,16,0.5); border: 1px solid var(--border); border-radius: 12px; 
          padding: 12px 12px 12px 40px; color: #fff; appearance: none; outline: none; cursor: pointer;
        }

        .form-item input {  width: 100%; background: rgba(5,8,16,0.5); border: 1px solid var(--border); border-radius: 12px; padding: 12px 16px; color: #fff; outline: none; }

        .stats-box { padding: 24px; background: rgba(255,255,255,0.02); border-radius: 16px; margin-bottom: 32px; border: 1px solid var(--border); }
        .stat-line { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px; }
        .stat-line .label { font-size: 13px; color: var(--muted); }
        .stat-line .value { font-family: 'Clash Display', sans-serif; font-size: 24px; font-weight: 700; color: var(--cyan); }
        
        .pool-visual { height: 6px; background: rgba(255,255,255,0.05); border-radius: 100px; overflow: hidden; }
        .pv-fill { height: 100%; background: var(--grad); border-radius: 100px; }

        .action-footer { display: flex; gap: 16px; }
        .action-footer button { flex: 1; }

        .centered { text-align: center; }
        .ball-display { display: flex; justify-content: center; gap: 12px; margin-bottom: 24px; }
        .number-ball { 
          width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-family: 'Clash Display', sans-serif; font-size: 20px; font-weight: 700; border: 2px solid var(--border);
        }
        .number-ball.empty { color: var(--muted2); border-style: dashed; }
        .number-ball.filled { background: var(--grad); color: #fff; border: none; box-shadow: 0 8px 20px rgba(124,58,237,0.3); }

        .btn-action { 
          width: 100%; background: rgba(0,229,255,0.05); color: var(--cyan); border: 1px solid rgba(0,229,255,0.2);
          padding: 12px; border-radius: 12px; font-weight: 700; font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; transition: 0.2s;
        }
        .btn-action:hover { background: var(--cyan-dim); transform: translateY(-2px); }

        .past-scroll { max-height: 300px; overflow-y: auto; }
        .past-item { padding: 16px 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .item-info { display: flex; flex-direction: column; gap: 4px; }
        .item-date { font-weight: 700; font-size: 14px; }
        .item-badge { font-size: 10px; color: var(--muted); text-transform: uppercase; }
        .item-numbers { display: flex; gap: 6px; }
        .item-numbers span { width: 28px; height: 28px; background: rgba(255,255,255,0.05); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; border: 1px solid var(--border); }

        .empty-state { padding: 40px; text-align: center; color: var(--muted); font-size: 13px; }

        .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 12px 24px; border-radius: 12px; font-weight: 700; cursor: pointer; border: none; transition: 0.2s; }
        .btn-grad { background: var(--grad); color: #fff; }
        .btn-ghost { background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: #fff; }

        .admin-loading { height: 60vh; display: flex; align-items: center; justify-content: center; }

        @media (max-width: 1200px) {
          .layout-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
