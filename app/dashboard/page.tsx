'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  Plus, 
  Loader2, 
  CheckCircle2, 
  X,
  Target,
  Trophy,
  Zap,
  TrendingUp,
  Heart
} from 'lucide-react';

export default function DashboardPage() {
  const [scores, setScores] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [newScore, setNewScore] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Fetch User Profile
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        setUserProfile(profile);

        // Fetch Golf Scores
        const { data: scoreList } = await supabase
          .from('golf_scores')
          .select('*')
          .eq('user_id', user.id)
          .order('date', { ascending: false })
          .limit(5);
        setScores(scoreList || []);
      }
      setIsLoading(false);
    }
    fetchData();
  }, []);

  const handleAddScore = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(newScore);
    if (isNaN(val) || val < 1 || val > 45) return;

    setIsSubmitting(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
      const { error } = await supabase.from('golf_scores').insert([
        { user_id: user.id, score: val, date: new Date().toISOString().split('T')[0] }
      ]);
      
      if (!error) {
        // Refresh scores locally
        setScores([{ score: val, date: 'Today' }, ...scores.slice(0, 4)]);
      }
    }

    setIsSubmitting(false);
    setShowScoreModal(false);
    setNewScore('');
  };

  const handleDeleteScore = async (scoreId: string) => {
    const { error } = await supabase
      .from('golf_scores')
      .delete()
      .eq('id', scoreId);
    
    if (!error) {
      setScores(scores.filter(s => s.id !== scoreId));
    }
  };

  const avgEfficiency = scores.length > 0 
    ? (scores.reduce((a, b) => a + b.score, 0) / scores.length).toFixed(1)
    : '0.0';

  if (isLoading) return <div className="loading-state"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="dashboard-root">
      {/* ══════════ KPI GRID ══════════ */}
      <div className="kpi-grid">
        <div className="kpi-card cyan">
          <div className="kpi-icon">⛳</div>
          <div className="kpi-label">Average Efficiency</div>
          <div className="kpi-value">{avgEfficiency}</div>
          <span className="kpi-delta up"><TrendingUp size={12} /> Stable Performance</span>
        </div>
        <div className="kpi-card purple">
          <div className="kpi-icon">🎯</div>
          <div className="kpi-label">Active Entrant</div>
          <div className="kpi-value">April</div>
          <span className="kpi-delta up">Draw in 12 days</span>
        </div>
        <div className="kpi-card green">
          <div className="kpi-icon">💰</div>
          <div className="kpi-label">Next Jackpot</div>
          <div className="kpi-value">£42.5k</div>
          <span className="kpi-delta up">Est. Total</span>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-icon">💝</div>
          <div className="kpi-label">Impact Tier</div>
          <div className="kpi-value">Gold</div>
          <span className="kpi-delta up">Top 10% Hero</span>
        </div>
      </div>

      <div className="layout-grid">
        {/* Mission History */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3>Mission History</h3>
              <p>Your last 5 Stableford records</p>
            </div>
            <button onClick={() => setShowScoreModal(true)} className="btn btn-grad btn-sm">
              <Plus size={16} /> Log Score
            </button>
          </div>
          <div className="card-body">
            <div className="score-rows">
              {scores.map((s, i) => (
                  <div key={i} className="score-row group">
                    <div className="score-badge">{s.score}</div>
                    <div className="score-info">
                      <div className="score-title">Round Record #{scores.length - i}</div>
                      <div className="score-date text-muted">{s.date}</div>
                    </div>
                    <div className="score-actions flex items-center gap-4">
                       <div className="score-status text-green">Verified</div>
                       <button 
                          onClick={() => handleDeleteScore(s.id)}
                          className="delete-btn opacity-0 group-hover:opacity-100 transition-opacity"
                       >
                          <X size={16} className="text-red-500" />
                       </button>
                    </div>
                  </div>
              ))}
              {scores.length === 0 && (
                <div className="empty-state">No missions logged yet. Start your journey today!</div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions Stack */}
        <div className="stack">
          <div className="card highlight-card">
            <div className="card-body">
              <div className="h-top">
                <Heart className="icon-red" size={24} />
                <span className="h-tag">Current Mission</span>
              </div>
              <h4>Water Mission Int.</h4>
              <p className="text-muted">You are currently contributing 12.5% of your subscription to clean water access.</p>
              <div className="prog-bar"><div className="prog-fill" style={{ width: '45%' }} /></div>
              <button className="btn btn-ghost btn-full mt-4">Change Charity</button>
            </div>
          </div>

          <div className="card draw-cta">
            <div className="card-body">
               <Trophy className="icon-gold mb-3" size={32} />
               <h3>April Draw</h3>
               <p className="text-muted mb-4">5 Match wins £36,800</p>
               <button className="btn btn-grad btn-full">View Entry</button>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════ MODAL ══════════ */}
      <AnimatePresence>
        {showScoreModal && (
          <div className="modal-root">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               onClick={() => setShowScoreModal(false)}
               className="modal-overlay"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 20 }} 
               animate={{ opacity: 1, scale: 1, y: 0 }} 
               exit={{ opacity: 0, scale: 0.95, y: 20 }}
               className="modal-box"
            >
               <button onClick={() => setShowScoreModal(false)} className="close-btn"><X size={24} /></button>
               <header className="modal-header">
                  <div className="modal-icon"><Plus size={24} /></div>
                  <h2>Enter Golf Score</h2>
                  <p className="text-muted">Verified Stableford Entry (1-45)</p>
               </header>
               <form onSubmit={handleAddScore}>
                  <div className="input-wrap">
                    <input 
                       type="number" autoFocus value={newScore} onChange={(e) => setNewScore(e.target.value)}
                       placeholder="00" min="1" max="45"
                       className="score-input"
                    />
                  </div>
                  <button disabled={isSubmitting || !newScore} className="btn btn-grad btn-full btn-lg mt-8">
                     {isSubmitting ? <Loader2 className="animate-spin" /> : <>Finalize Entry <CheckCircle2 size={18}/></>}
                  </button>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .dashboard-root { display: flex; flex-direction: column; }
        .loading-state { height: 60vh; display: flex; align-items: center; justify-content: center; color: var(--cyan); }
        
        .layout-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
        .stack { display: flex; flex-direction: column; gap: 24px; }

        .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 24px; }
        .kpi-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 24px; position: relative; overflow: hidden; }
        .kpi-icon { font-size: 24px; margin-bottom: 12px; }
        .kpi-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
        .kpi-value { font-family: 'Clash Display', sans-serif; font-size: 32px; font-weight: 700; }
        .kpi-card.cyan .kpi-value { color: var(--cyan); }
        .kpi-delta { display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; margin-top: 8px; color: var(--muted); }

        .card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; }
        .card-header { padding: 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .card-header h3 { font-family: 'Clash Display', sans-serif; font-size: 18px; font-weight: 600; }
        .card-body { padding: 24px; }

        .score-row { display: flex; align-items: center; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--border); transition: 0.2s; }
        .score-row:last-child { border-bottom: none; }
        .delete-btn { background: none; border: none; cursor: pointer; padding: 4px; border-radius: 6px; }
        .delete-btn:hover { background: rgba(239, 68, 68, 0.1); }
        .score-badge { width: 44px; height: 44px; background: var(--bg); border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; color: var(--cyan); }
        .score-info { flex: 1; }
        .score-title { font-weight: 700; font-size: 14px; }
        .score-date { font-size: 12px; }
        .score-status { font-size: 11px; font-weight: 700; text-transform: uppercase; }

        .highlight-card { background: linear-gradient(145deg, rgba(255,255,255,0.03), transparent); }
        .h-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
        .h-tag { font-size: 10px; font-weight: 800; color: var(--muted); text-transform: uppercase; }
        .icon-red { color: #ff4d4d; }
        .icon-gold { color: #ffd700; }
        .prog-bar { height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; margin-top: 14px; overflow: hidden; }
        .prog-fill { height: 100%; background: var(--grad); border-radius: 3px; }

        .draw-cta { text-align: center; }

        .btn { display: inline-flex; align-items: center; gap: 8px; border: none; font-weight: 700; cursor: pointer; transition: 0.2s; font-family: 'Satoshi', sans-serif; }
        .btn-grad { background: var(--grad); color: #fff; padding: 10px 18px; border-radius: 10px; }
        .btn-sm { font-size: 12px; }
        .btn-lg { height: 54px; font-size: 16px; }
        .btn-full { width: 100%; justify-content: center; }
        .btn-ghost { background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: #fff; border-radius: 10px; padding: 10px; }

        .modal-root { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: center; justify-content: center; }
        .modal-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(10px); }
        .modal-box { position: relative; width: 100%; max-width: 440px; background: var(--bg2); border: 1px solid var(--border); border-radius: 24px; padding: 40px; text-align: center; }
        .close-btn { position: absolute; top: 20px; right: 20px; border: none; background: none; color: var(--muted); cursor: pointer; }
        .modal-icon { width: 56px; height: 56px; background: rgba(0,245,255,0.05); border: 1px solid rgba(0,245,255,0.1); border-radius: 16px; display: flex; align-items: center; justify-content: center; color: var(--cyan); margin: 0 auto 20px; }
        .score-input { width: 100%; border: none; background: none; font-size: 80px; font-family: 'Clash Display', sans-serif; font-weight: 800; color: var(--cyan); text-align: center; outline: none; }
        
        .empty-state { text-align: center; color: var(--muted); padding: 40px; font-size: 14px; }
        .text-green { color: #00ff94; }

        @media (max-width: 1100px) {
          .kpi-grid { grid-template-columns: 1fr 1fr; }
          .layout-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
