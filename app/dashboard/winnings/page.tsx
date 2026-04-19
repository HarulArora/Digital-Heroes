'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { Trophy, CreditCard, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function WinningsPage() {
  const wins = [
    { id: 1, draw: 'March 2026', match: '3-Match', amount: '£125', status: 'Paid', date: 'Apr 2, 2026' },
  ];

  return (
    <div className="winnings-portal">
      <div className="kpi-grid">
         <div className="kpi-card cyan">
            <div className="kpi-icon">🏆</div>
            <div className="kpi-label">Total Winnings</div>
            <div className="kpi-value">£125</div>
         </div>
         <div className="kpi-card green">
            <div className="kpi-icon">💸</div>
            <div className="kpi-label">Total Claimed</div>
            <div className="kpi-value">£125</div>
         </div>
         <div className="kpi-card purple">
            <div className="kpi-icon">📈</div>
            <div className="kpi-label">Win Count</div>
            <div className="kpi-value">1</div>
         </div>
         <div className="kpi-card amber">
            <div className="kpi-icon">⏳</div>
            <div className="kpi-label">Pending Claims</div>
            <div className="kpi-value">0</div>
         </div>
      </div>

      <div className="card">
        <div className="card-header">
           <div>
              <h3>History & Settlement</h3>
              <p>Your lifetime win records and payout status</p>
           </div>
        </div>
        <div className="win-list">
           {wins.map((w) => (
             <div key={w.id} className="win-item">
                <div className="win-main">
                   <div className="win-icon-box">
                      <Trophy size={20} className="text-cyan" />
                   </div>
                   <div className="win-info">
                      <div className="win-title">{w.match} — {w.draw} Draw</div>
                      <div className="win-meta text-muted">Settled on {w.date}</div>
                   </div>
                </div>
                <div className="win-amount">{w.amount}</div>
                <div className="win-status">
                   <span className="status-badge paid"><CheckCircle2 size={12} /> {w.status}</span>
                   <button className="icon-btn"><ChevronRight size={16} /></button>
                </div>
             </div>
           ))}
           {wins.length === 0 && (
             <div className="empty-state">No winnings recorded in your history yet. Your next draw entry is active!</div>
           )}
        </div>
      </div>

      <div className="card mt-8 p-8 payout-info">
         <div className="flex gap-6 items-start">
            <div className="info-icon"><AlertCircle size={24} className="text-cyan" /></div>
            <div>
               <h4 className="font-bold mb-2">How do I claim my prize?</h4>
               <p className="text-muted text-sm leading-relaxed">When you land a winning match, it will appear here under <strong>Pending Claims</strong>. You will need to click "Claim Prize" and provide proof of your Stableford score (screenshot of your golf app/card). Our admirals usually verify and settle payments within 48 hours.</p>
            </div>
         </div>
      </div>

      <style jsx>{`
        .winnings-portal { display: flex; flex-direction: column; }
        .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 32px; }
        .kpi-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 24px; }
        .kpi-icon { font-size: 24px; margin-bottom: 12px; }
        .kpi-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
        .kpi-value { font-family: 'Clash Display', sans-serif; font-size: 28px; font-weight: 700; }
        .kpi-card.cyan .kpi-value { color: var(--cyan); }

        .card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; }
        .card-header { padding: 24px 32px; border-bottom: 1px solid var(--border); }
        .card-header h3 { font-family: 'Clash Display', sans-serif; font-size: 18px; font-weight: 600; }
        
        .win-list { padding: 12px; }
        .win-item { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-radius: 14px; transition: 0.2s; }
        .win-item:hover { background: rgba(255,255,255,0.02); }
        
        .win-main { display: flex; align-items: center; gap: 20px; }
        .win-icon-box { width: 44px; height: 44px; background: var(--bg); border: 1px solid var(--border); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .text-cyan { color: var(--cyan); }

        .win-info .win-title { font-weight: 700; font-size: 15px; margin-bottom: 2px; }
        .win-meta { font-size: 11px; }

        .win-amount { font-family: 'Clash Display', sans-serif; font-size: 20px; font-weight: 700; color: #fff; }
        
        .win-status { display: flex; align-items: center; gap: 16px; }
        .status-badge { font-size: 10px; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 100px; display: flex; align-items: center; gap: 4px; }
        .status-badge.paid { color: #00ff94; background: rgba(0,255,148,0.05); border: 1px solid rgba(0,255,148,0.1); }
        
        .icon-btn { background: none; border: none; color: var(--muted); cursor: pointer; transition: 0.2s; }
        .icon-btn:hover { color: #fff; transform: translateX(2px); }

        .payout-info { background: rgba(0,245,255,0.02); border: 1px dashed rgba(0,245,255,0.15); }
        .info-icon { margin-top: 4px; }

        @media (max-width: 1100px) {
          .kpi-grid { grid-template-columns: 1fr 1fr; }
          .win-item { flex-direction: column; align-items: flex-start; gap: 16px; }
          .win-status { width: 100%; justify-content: space-between; }
        }
      `}</style>
    </div>
  );
}
