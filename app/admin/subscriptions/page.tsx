'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter, 
  Download,
  TrendingUp,
  Receipt
} from 'lucide-react';
import { SubIcon } from '@/components/ThemedLoader';

export default function SubscriptionsAdmin() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  const subs = [
    { name: 'James Anderson', plan: 'Monthly', amount: '£19.00', status: 'Active', nextRenewal: 'May 18, 2026', started: 'Apr 18, 2026' },
    { name: 'Sarah Mitchell', plan: 'Yearly', amount: '£190.00', status: 'Active', nextRenewal: 'Apr 17, 2027', started: 'Apr 17, 2025' },
    { name: 'Tom Bradley', plan: 'Monthly', amount: '£19.00', status: 'Pending', nextRenewal: '—', started: 'Apr 17, 2026' },
    { name: 'Michael O\'Brien', plan: 'Monthly', amount: '£19.00', status: 'Lapsed', nextRenewal: 'Expired', started: 'Jan 15, 2026' },
  ];

  if (isLoading) return <div className="admin-loading"><SubIcon className="animate-spin" size={40} color="var(--cyan)" /></div>;

  return (
    <div className="admin-subscriptions">
      <div className="kpi-grid">
        <div className="kpi-card green">
           <div className="kpi-icon-box"><CheckCircle2 size={20} /></div>
           <div className="kpi-label">Active Hero Subs</div>
           <div className="kpi-value">11,940</div>
           <div className="kpi-sub">+124 since yesterday</div>
        </div>
        <div className="kpi-card purple">
           <div className="kpi-icon-box"><Receipt size={20} /></div>
           <div className="kpi-label">Projected MRR</div>
           <div className="kpi-value">£226k</div>
           <div className="kpi-sub">Estimated Monthly Revenue</div>
        </div>
        <div className="kpi-card amber">
           <div className="kpi-icon-box"><Clock size={20} /></div>
           <div className="kpi-label">Renewals (24h)</div>
           <div className="kpi-value">147</div>
           <div className="kpi-sub">Processing via Stripe</div>
        </div>
        <div className="kpi-card red">
           <div className="kpi-icon-box"><AlertCircle size={20} /></div>
           <div className="kpi-label">Payment Issues</div>
           <div className="kpi-value">24</div>
           <div className="kpi-sub">Action required</div>
        </div>
      </div>

      <div className="card glass-card">
        <div className="table-toolbar">
          <div className="search-wrap">
            <Search size={18} className="search-icon" />
            <input className="search-inp" placeholder="Find hero subscriptions…" />
          </div>
          <div className="tool-group">
            <div className="tool-btn"><Filter size={16} /> Advanced Filter</div>
            <button className="btn-tool"><Download size={14} /> Reports</button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Subscriber</th>
                <th>Heritage Plan</th>
                <th>Revenue</th>
                <th>Pulse Status</th>
                <th>Renewal Sync</th>
                <th className="text-right">Manage</th>
              </tr>
            </thead>
            <tbody>
              {subs.map((s, i) => (
                <tr key={i}>
                  <td>
                    <div className="sub-cell">
                       <span className="sub-name">{s.name}</span>
                       <span className="sub-start">Started {s.started}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`plan-badge ${s.plan.toLowerCase()}`}>
                       {s.plan} MISSION
                    </span>
                  </td>
                  <td className="font-bold cyan-text">{s.amount}</td>
                  <td>
                    <span className={`badge ${s.status.toLowerCase()}`}>
                       {s.status}
                    </span>
                  </td>
                  <td className="muted-cell">{s.nextRenewal}</td>
                  <td>
                    <div className="actions-cell">
                       <button className="action-btn">History</button>
                       <button className="action-btn primary">Invoicing</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .admin-subscriptions { animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-bottom: 32px; }
        .kpi-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 24px; }
        .kpi-icon-box { margin-bottom: 16px; color: var(--muted); }
        .kpi-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .kpi-value { font-family: 'Clash Display', sans-serif; font-size: 28px; font-weight: 700; color: #fff; margin-bottom: 4px; }
        .kpi-sub { font-size: 11px; color: var(--muted); }
        .green .kpi-value { color: var(--green); }
        .purple .kpi-value { color: var(--purple2); }
        .amber .kpi-value { color: var(--amber); }
        .red .kpi-value { color: #ff4d4d; }

        .glass-card { background: var(--card); border: 1px solid var(--border); border-radius: 24px; overflow: hidden; }
        .table-toolbar { padding: 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; gap: 20px; }
        
        .search-wrap { flex: 1; position: relative; max-width: 400px; }
        .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--muted); }
        .search-inp { width: 100%; background: rgba(5,8,16,0.5); border: 1px solid var(--border); border-radius: 12px; padding: 10px 10px 10px 42px; color: #fff; outline: none; transition: 0.2s; }
        .search-inp:focus { border-color: var(--cyan); }

        .tool-group { display: flex; gap: 12px; }
        .tool-btn { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 13px; font-weight: 700; padding: 10px 16px; border-radius: 10px; border: 1px solid var(--border); cursor: pointer; transition: 0.2s; }
        .btn-tool { background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: #fff; padding: 10px 18px; border-radius: 10px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 8px; }

        .table-responsive { width: 100%; overflow-x: auto; }
        .admin-table { width: 100%; border-collapse: collapse; min-width: 900px; }
        .admin-table th { text-align: left; padding: 16px 24px; font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; background: rgba(255,255,255,0.02); }
        .admin-table td { padding: 18px 24px; border-bottom: 1px solid var(--border); font-size: 14px; }

        .sub-cell { display: flex; flex-direction: column; gap: 2px; }
        .sub-name { font-weight: 700; color: #fff; }
        .sub-start { font-size: 11px; color: var(--muted); }

        .plan-badge { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 6px; }
        .plan-badge.monthly { background: rgba(0,229,255,0.1); color: var(--cyan); border: 1px solid rgba(0,229,255,0.2); }
        .plan-badge.yearly { background: rgba(168,85,247,0.1); color: var(--purple2); border: 1px solid rgba(168,85,247,0.2); }

        .badge { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 100px; text-transform: uppercase; }
        .badge.active { color: #00ff94; background: rgba(0,255,148,0.1); }
        .badge.pending { color: var(--amber); background: rgba(245,158,11,0.1); }
        .badge.lapsed { color: #ff4d4d; background: rgba(255,77,77,0.1); }

        .actions-cell { display: flex; gap: 8px; justify-content: flex-end; }
        .action-btn { background: rgba(255,255,255,0.03); border: 1px solid var(--border); color: #fff; padding: 6px 14px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; transition: 0.2s; }
        .action-btn.primary { background: var(--cyan-dim); border-color: var(--cyan); color: var(--cyan); }
        .action-btn:hover { background: rgba(255,255,255,0.08); }

        .admin-loading { height: 60vh; display: flex; align-items: center; justify-content: center; }
        .font-bold { font-weight: 700; }
        .cyan-text { color: var(--cyan); }
        .muted-cell { color: var(--muted); font-size: 13px; }
        .text-right { text-align: right !important; }
      `}</style>
    </div>
  );
}
