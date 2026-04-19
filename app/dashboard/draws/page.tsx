'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { Trophy, Target, Calendar, Info, Ticket } from 'lucide-react';

export default function DrawsPage() {
  const [currentDraw, setCurrentDraw] = useState<any>({
    month: 'April',
    year: 2026,
    jackpot: '£42,500',
    status: 'Live',
    entrants: 11102
  });

  return (
    <div className="draws-portal">
      <div className="layout-grid">
        {/* Main Draw Display */}
        <div className="card draw-hero-card">
          <div className="card-header">
             <div className="flex items-center gap-3">
                <Trophy size={20} className="text-gold" />
                <h3 className="font-bold uppercase tracking-widest text-xs">Featured Mission Draw</h3>
             </div>
             <span className="badge-live">● Entries Open</span>
          </div>
          <div className="card-body">
             <div className="hero-content">
                <div className="hero-left">
                   <div className="draw-title">
                      <h1>{currentDraw.month} {currentDraw.year}</h1>
                      <p className="text-muted">Total jackpot for this month's successful heroes.</p>
                   </div>
                   <div className="jackpot-display">
                      <div className="jackpot-label">Estimated Jackpot</div>
                      <div className="jackpot-val">{currentDraw.jackpot}</div>
                   </div>
                </div>
                <div className="hero-right">
                   <div className="entry-status-card">
                      <div className="es-label">Your Entry Status</div>
                      <div className="es-val"><Ticket size={24} /> Verified Participant</div>
                      <div className="es-meta">Entered via Stableford efficiency on Apr 15.</div>
                   </div>
                </div>
             </div>

             <div className="winning-tiers mt-12">
                <h4 className="tiers-title">Prize Structure</h4>
                <div className="tiers-grid">
                   <div className="tier-item">
                      <div className="t-match">5 Match</div>
                      <div className="t-prize cyan">£36,800</div>
                   </div>
                   <div className="tier-item">
                      <div className="t-match">4 Match</div>
                      <div className="t-prize">£10,733</div>
                   </div>
                   <div className="tier-item">
                      <div className="t-match">3 Match</div>
                      <div className="t-prize">£1,643</div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Info Stack */}
        <div className="stack">
           <div className="card info-mini">
              <div className="card-body">
                 <Calendar className="text-cyan mb-3" size={24} />
                 <h3>Draw Date</h3>
                 <p className="text-muted text-sm">April 28, 2026 at 20:00 GMT. Results will be published instantly.</p>
              </div>
           </div>
           
           <div className="card info-mini">
              <div className="card-body">
                 <Info className="text-purple mb-3" size={24} />
                 <h3>How it Works</h3>
                 <p className="text-muted text-sm">Your Stableford score (1-45) acts as your mission entry. We match your efficiency against the draw numbers.</p>
                 <button className="text-link mt-4">Full Mission Rules →</button>
              </div>
           </div>
        </div>
      </div>

      <style jsx>{`
        .draws-portal { display: flex; flex-direction: column; }
        .layout-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
        .stack { display: flex; flex-direction: column; gap: 24px; }

        .card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; }
        .draw-hero-card { background: linear-gradient(145deg, #0b0e18, #05070c); }
        .card-header { padding: 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .card-body { padding: 32px; }

        .text-gold { color: #ffd700; }
        .badge-live { font-size: 10px; font-weight: 800; color: #00f5ff; background: rgba(0,245,255,0.05); padding: 4px 10px; border-radius: 100px; text-transform: uppercase; }

        .hero-content { display: flex; justify-content: space-between; gap: 40px; }
        .draw-title h1 { font-family: 'Clash Display', sans-serif; font-size: 40px; font-weight: 700; margin-bottom: 4px; }
        .draw-title p { font-size: 15px; }

        .jackpot-display { margin-top: 32px; }
        .jackpot-label { font-size: 12px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .jackpot-val { font-family: 'Clash Display', sans-serif; font-size: 56px; font-weight: 800; color: var(--cyan); line-height: 1; }

        .entry-status-card { background: rgba(0,245,255,0.04); border: 1px solid rgba(0,245,255,0.1); border-radius: 18px; padding: 24px; min-width: 240px; }
        .es-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; margin-bottom: 12px; }
        .es-val { font-size: 15px; font-weight: 700; display: flex; align-items: center; gap: 10px; color: #00ff94; margin-bottom: 8px; }
        .es-meta { font-size: 11px; color: var(--muted); line-height: 1.5; }

        .tiers-title { font-size: 12px; font-weight: 700; color: var(--muted); text-transform: uppercase; margin-bottom: 16px; border-bottom: 1px solid var(--border); padding-bottom: 8px; }
        .tiers-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .t-match { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; margin-bottom: 4px; }
        .t-prize { font-family: 'Clash Display', sans-serif; font-size: 22px; font-weight: 700; }
        .t-prize.cyan { color: var(--cyan); }

        .text-link { font-size: 12px; font-weight: 700; color: var(--cyan); background: none; border: none; cursor: pointer; padding: 0; }
        
        .info-mini h3 { font-family: 'Clash Display', sans-serif; font-size: 16px; font-weight: 600; margin-bottom: 4px; }

        @media (max-width: 1000px) {
          .layout-grid { grid-template-columns: 1fr; }
          .hero-content { flex-direction: column; }
          .tiers-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
