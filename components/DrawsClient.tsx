'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';

interface Draw {
  id: string;
  month: number;
  year: number;
  winning_numbers: number[];
  status: 'pending' | 'simulated' | 'published';
  prize_pool_total: number;
}

interface GolfScore {
  id: string;
  score: number;
  date: string;
}

export default function DrawsClient() {
  const [latestDraw, setLatestDraw] = useState<Draw | null>(null);
  const [pastDraws, setPastDraws] = useState<Draw[]>([]);
  const [userScores, setUserScores] = useState<GolfScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [newScore, setNewScore] = useState(36);
  const [newScoreDate, setNewScoreDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      
      // Fetch latest and past draws
      const { data: drawsData } = await supabase
        .from('draws')
        .select('*')
        .order('year', { ascending: false })
        .order('month', { ascending: false });

      if (drawsData && drawsData.length > 0) {
        setLatestDraw(drawsData[0]);
        setPastDraws(drawsData.slice(1));
      }

      // Fetch user scores
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: scoresData } = await supabase
          .from('golf_scores')
          .select('*')
          .eq('user_id', user.id)
          .order('date', { ascending: false })
          .limit(5);
        
        if (scoresData) setUserScores(scoresData);
      }
      
      setLoading(false);
    }
    fetchData();
  }, []);

  const handleAddScore = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert("Please sign in to add scores.");
      return;
    }

    const { error } = await supabase.from('golf_scores').insert({
      user_id: user.id,
      score: newScore,
      date: newScoreDate
    });

    if (error) {
      alert(error.message);
    } else {
      setShowScoreModal(false);
      // Refresh scores
      const { data: scoresData } = await supabase
        .from('golf_scores')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .limit(5);
      if (scoresData) setUserScores(scoresData);
    }
  };

  const getMonthName = (month: number) => {
    return new Date(2026, month - 1, 1).toLocaleString('default', { month: 'long' });
  };

  return (
    <main className="animate-fade-up">
      <Navbar />

      <div className="page-hero">
        <div className="section-label">Monthly Draws</div>
        <h1>Win Big, <em>Give Back</em></h1>
        <p>Every month, subscribers enter the draw with their scores. Match 3, 4, or all 5 numbers to win a share of the prize pool.</p>
      </div>

      <div className="draws-layout">
        <div className="draw-main">
          {latestDraw ? (
            <div className="draw-card main-draw">
              <div className="draw-card-header">
                <div>
                  <div className="draw-label">{getMonthName(latestDraw.month)} {latestDraw.year} Draw</div>
                  <div className="draw-month">Monthly Draw</div>
                </div>
                <div className={`draw-status ${latestDraw.status === 'published' ? 'live' : 'upcoming'}`}>
                  ● {latestDraw.status === 'published' ? 'Live' : 'Upcoming'}
                </div>
              </div>
              <div className="draw-body">
                <div className="prize-tiers">
                  <div className="prize-tier jackpot">
                    <div className="match">5 Match</div>
                    <div className="amount">£{(latestDraw.prize_pool_total * 0.4).toLocaleString()}</div>
                    <div className="pct">Jackpot — 40% Pool</div>
                  </div>
                  <div className="prize-tier">
                    <div className="match">4 Match</div>
                    <div className="amount">£{(latestDraw.prize_pool_total * 0.35).toLocaleString()}</div>
                    <div className="pct">35% of Pool</div>
                  </div>
                  <div className="prize-tier">
                    <div className="match">3 Match</div>
                    <div className="amount">£{(latestDraw.prize_pool_total * 0.25).toLocaleString()}</div>
                    <div className="pct">25% of Pool</div>
                  </div>
                </div>
                
                {latestDraw.status === 'published' && (
                  <div style={{ marginBottom: '16px' }}>
                    <div className="section-label" style={{ marginBottom: '12px' }}>This Month's Draw Numbers</div>
                    <div className="draw-numbers">
                      {latestDraw.winning_numbers.map((num, i) => (
                        <div key={i} className={`draw-num ${i === 3 ? 'jackpot-num' : ''}`}>{num}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="empty-state">No active draws found.</div>
          )}

          {pastDraws.length > 0 && (
            <div className="past-draws-section">
              <h2 className="section-title" style={{ fontSize: '24px', marginBottom: '24px' }}>Past Results</h2>
              {pastDraws.map(draw => (
                <div className="draw-card past-draw" key={draw.id}>
                  <div className="draw-card-header">
                    <div>
                      <div className="draw-label">{getMonthName(draw.month)} {draw.year} Draw</div>
                      <div className="draw-month" style={{ fontSize: '20px' }}>Past Results</div>
                    </div>
                    <div className="draw-status closed">Closed</div>
                  </div>
                  <div className="draw-body">
                    <div className="draw-numbers">
                      {draw.winning_numbers.map((num, i) => (
                        <div key={i} className="draw-num small">{num}</div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="draw-sidebar">
          <div className="pool-card">
            <div className="pool-label">Current Prize Pool</div>
            <div className="pool-amount">£{latestDraw?.prize_pool_total.toLocaleString() || '0'}</div>
            <div className="pool-sub">Across all prize tiers · {getMonthName(latestDraw?.month || 1)} {latestDraw?.year || 2026}</div>
          </div>

          <div className="my-scores-card">
            <h3>Your Scores (Draw Entries)</h3>
            {userScores.length > 0 ? (
              userScores.map((score) => (
                <div className="score-row" key={score.id}>
                  <div><div className="score-date">{new Date(score.date).toLocaleDateString()}</div></div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="score-val">{score.score}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-scores">No scores logged yet.</div>
            )}
            <button className="btn-primary" style={{ width: '100%', marginTop: '20px' }} onClick={() => setShowScoreModal(true)}>
              + Add New Score
            </button>
          </div>
        </aside>
      </div>

      {/* SCORE MODAL */}
      <AnimatePresence>
        {showScoreModal && (
          <div className="modal-overlay">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="modal-card"
            >
              <h3>Log New Score</h3>
              <div className="form-group" style={{ marginTop: '20px' }}>
                <label className="form-label">Stableford Score (1-45)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={newScore} 
                  onChange={(e) => setNewScore(parseInt(e.target.value))} 
                  min="1" max="45"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Date of Round</label>
                <input 
                  type="date" 
                  className="form-input" 
                  value={newScoreDate} 
                  onChange={(e) => setNewScoreDate(e.target.value)} 
                />
              </div>
              <div className="modal-btns" style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button className="btn-ghost" style={{ flex: 1 }} onClick={() => setShowScoreModal(false)}>Cancel</button>
                <button className="btn-primary" style={{ flex: 1 }} onClick={handleAddScore}>Save Score</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />

      <style jsx>{`
        .draws-layout {
          max-width:1200px; margin:0 auto; padding:48px 60px 80px;
          display:grid; grid-template-columns:1fr 360px; gap:32px;
        }
        .draw-card {
          background:var(--card); border:1px solid var(--border);
          border-radius:24px; overflow:hidden; margin-bottom:24px;
        }
        .draw-card-header {
          padding:28px 32px; border-bottom:1px solid var(--border);
          display:flex; justify-content:space-between; align-items:center;
        }
        .draw-label { font-size:12px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px; }
        .draw-month { font-family:'Clash Display',sans-serif; font-size:28px; font-weight:700; color: #fff; }
        .draw-status {
          padding:6px 16px; border-radius:100px; font-size:11px;
          font-weight:700; letter-spacing:1px; text-transform:uppercase;
        }
        .draw-status.live { background:rgba(0,229,255,0.1); color:var(--cyan); border:1px solid rgba(0,229,255,0.2); }
        .draw-status.upcoming { background:rgba(168,85,247,0.1); color:var(--purple2); border:1px solid rgba(168,85,247,0.2); }
        .draw-status.closed { background:rgba(255,255,255,0.06); color:var(--muted); border:1px solid var(--border); }
        .draw-body { padding:32px; }

        .prize-tiers { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-bottom:28px; }
        .prize-tier {
          background:var(--card2); border:1px solid var(--border);
          border-radius:16px; padding:20px; text-align:center;
        }
        .prize-tier.jackpot { border-color:rgba(0,229,255,0.2); background:rgba(0,229,255,0.04); }
        .prize-tier .match { font-size:11px; font-weight:700; letter-spacing:1.5px; color:var(--muted); text-transform:uppercase; margin-bottom:8px; }
        .prize-tier .amount { font-family:'Clash Display',sans-serif; font-size:30px; font-weight:700; color:#fff; }
        .prize-tier.jackpot .amount { color:var(--cyan); }
        .prize-tier .pct { font-size:12px; color:var(--muted); margin-top:4px; }

        .draw-numbers { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px; }
        .draw-num {
          width:52px; height:52px; border-radius:50%;
          background:var(--card2); border:2px solid var(--border);
          display:flex; align-items:center; justify-content:center;
          font-family:'Clash Display',sans-serif; font-size:20px; font-weight:700; color:#fff;
        }
        .draw-num.jackpot-num { border-color:var(--purple2); background:rgba(168,85,247,0.1); color:var(--purple2); }
        .draw-num.small { width: 44px; height:44px; font-size: 16px; }

        .pool-card {
          background:linear-gradient(135deg,rgba(0,229,255,0.06),rgba(124,58,237,0.08));
          border:1px solid rgba(0,229,255,0.15);
          border-radius:20px; padding:28px 32px; margin-bottom:24px;
        }
        .pool-label { font-size:11px; font-weight:700; letter-spacing:2px; color:var(--cyan); text-transform:uppercase; margin-bottom:8px; }
        .pool-amount { font-family:'Clash Display',sans-serif; font-size:48px; font-weight:700; color:#fff; }
        .pool-sub { color:var(--muted); font-size:13px; margin-top:4px; }

        .my-scores-card {
          background:var(--card); border:1px solid var(--border);
          border-radius:20px; padding:28px 32px;
        }
        .my-scores-card h3 { font-family:'Clash Display',sans-serif; font-size:20px; font-weight:600; margin-bottom:20px; color:#fff; }
        .score-row {
          display:flex; justify-content:space-between; align-items:center;
          padding:12px 0; border-bottom:1px solid var(--border);
        }
        .score-row:last-child { border-bottom:none; }
        .score-date { color:var(--muted); font-size:13px; }
        .score-val { font-family:'Clash Display',sans-serif; font-size:22px; font-weight:700; color:var(--cyan); }
        .empty-scores { color: var(--muted); font-size: 14px; text-align: center; padding: 20px 0; }

        /* MODAL */
        .modal-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.8);
          backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center;
          z-index: 1000; padding: 24px;
        }
        .modal-card {
          background: var(--card2); border: 1px solid var(--border);
          border-radius: 24px; padding: 32px; width: 100%; max-width: 400px;
        }
        .modal-card h3 { font-family: 'Clash Display', sans-serif; font-size: 24px; color: #fff; }
        .form-group { margin-bottom: 20px; }
        .form-label { display: block; font-size: 13px; color: var(--muted); margin-bottom: 8px; }
        .form-input {
          width: 100%; padding: 12px 16px; background: rgba(255,255,255,0.05);
          border: 1px solid var(--border); border-radius: 12px; color: #fff;
          font-family: 'Satoshi', sans-serif;
        }

        @media (max-width:900px) {
          .draws-layout { grid-template-columns:1fr; padding:32px 24px 60px; }
          .prize-tiers { grid-template-columns:1fr; }
        }
      `}</style>
    </main>
  );
}
