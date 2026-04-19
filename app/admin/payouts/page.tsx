'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  CheckCircle, 
  Clock, 
  XCircle, 
  Search, 
  Eye, 
  AlertCircle
} from 'lucide-react';
import { PayoutIcon } from '@/components/ThemedLoader';

export default function WinnersAdmin() {
  const [activeTab, setActiveTab] = useState('pending');
  const [winners, setWinners] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    paid: 0,
    totalPaidAmount: 0
  });

  useEffect(() => {
    fetchWinners();
  }, [activeTab]);

  const fetchWinners = async () => {
    setIsLoading(true);
    
    // Fetch count summary
    const { data: allWinners } = await supabase.from('winners').select('verification_status, payment_status, prize_amount');
    
    const s = { pending: 0, approved: 0, paid: 0, totalPaidAmount: 0 };
    allWinners?.forEach(w => {
       if (w.verification_status === 'pending') s.pending++;
       if (w.verification_status === 'approved') s.approved++;
       if (w.payment_status === 'paid') {
         s.paid++;
         s.totalPaidAmount += Number(w.prize_amount);
       }
    });
    setStats(s);

    // Fetch filtered list
    const { data } = await supabase
      .from('winners')
      .select('*, profiles(full_name, email)')
      .eq('verification_status', activeTab)
      .order('created_at', { ascending: false });
    
    setWinners(data || []);
    setIsLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from('winners')
      .update({ verification_status: status })
      .eq('id', id);
    if (!error) fetchWinners();
  };

  const tabs = [
    { id: 'pending', label: 'Review Queue', icon: <Clock size={14} />, count: stats.pending },
    { id: 'approved', label: 'Approved', icon: <CheckCircle size={14} />, count: stats.approved },
    { id: 'rejected', label: 'Rejected', icon: <XCircle size={14} /> },
  ];

  return (
    <div className="admin-winners">
      <div className="kpi-grid">
        <div className="kpi-card amber">
           <div className="kpi-label">Review Queue</div>
           <div className="kpi-value">{stats.pending}</div>
           <div className="kpi-sub">Awaiting verification</div>
        </div>
        <div className="kpi-card green">
           <div className="kpi-label">Ready for Payout</div>
           <div className="kpi-value">{stats.approved}</div>
           <div className="kpi-sub">Approved submissions</div>
        </div>
        <div className="kpi-card cyan">
           <div className="kpi-label">Total Payouts</div>
           <div className="kpi-value">£{(stats.totalPaidAmount).toLocaleString()}</div>
           <div className="kpi-sub">Sent to heroes</div>
        </div>
      </div>

      <div className="tab-container">
        <div className="pill-tabs">
          {tabs.map((tab) => (
            <button 
              key={tab.id} 
              className={`pill-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon} {tab.label} {tab.count !== undefined && <span className="tab-badge">{tab.count}</span>}
            </button>
          ))}
        </div>
        
        <div className="search-box">
           <Search size={16} />
           <input type="text" placeholder="Search winners..." />
        </div>
      </div>

      <div className="card glass-card">
        {isLoading ? (
          <div className="loading-state"><PayoutIcon className="animate-spin" /> Fetching ledger...</div>
        ) : winners.length === 0 ? (
          <div className="empty-state">
             <AlertCircle size={40} className="text-muted mb-4" />
             <p>No winners found in the {activeTab} queue.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="admin-table">
               <thead>
                 <tr>
                   <th>Winner Profile</th>
                   <th>Match Type</th>
                   <th>Prize Value</th>
                   <th>Proof</th>
                   <th className="text-right">Action</th>
                 </tr>
               </thead>
               <tbody>
                 {winners.map((w, i) => (
                   <tr key={i}>
                     <td>
                       <div className="winner-info">
                          <div className="w-name">{w.profiles?.full_name || 'Hero User'}</div>
                          <div className="w-email">{w.profiles?.email}</div>
                       </div>
                     </td>
                     <td><span className="match-tag">{w.match_type}-Match Result</span></td>
                     <td className="prize-cell">£{Number(w.prize_amount).toLocaleString()}</td>
                     <td>
                        <button className="proof-link"><Eye size={14} /> Review Proof</button>
                     </td>
                     <td>
                       {activeTab === 'pending' && (
                         <div className="actions-cell">
                           <button onClick={() => updateStatus(w.id, 'approved')} className="btn-v btn-v-green">Approve</button>
                           <button onClick={() => updateStatus(w.id, 'rejected')} className="btn-v btn-v-red">Reject</button>
                         </div>
                       )}
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        )}
      </div>

      <style jsx>{`
        .admin-winners { animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 32px; }
        .kpi-card { background: var(--card); border: 1px solid var(--border); padding: 24px; border-radius: 20px; }
        .kpi-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .kpi-value { font-family: 'Clash Display', sans-serif; font-size: 32px; font-weight: 700; margin-bottom: 4px; }
        .kpi-sub { font-size: 11px; color: var(--muted); }
        .amber .kpi-value { color: var(--amber); }
        .green .kpi-value { color: var(--green); }
        .cyan .kpi-value { color: var(--cyan); }

        .tab-container { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; gap: 20px; }
        
        .pill-tabs { display: flex; gap: 6px; background: rgba(255,255,255,0.04); border-radius: 12px; padding: 4px; }
        .pill-tab { 
          display: flex; align-items: center; gap: 10px; padding: 10px 18px; border-radius: 9px; 
          font-size: 13px; font-weight: 700; cursor: pointer; color: var(--muted); 
          transition: 0.2s; border: none; background: none;
        }
        .pill-tab.active { background: var(--card); color: #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.2); }
        .tab-badge { background: var(--red); color: #fff; font-size: 10px; padding: 1px 6px; border-radius: 100px; margin-left: 4px; }

        .search-box { position: relative; flex: 1; max-width: 300px; color: var(--muted); }
        .search-box input { width: 100%; background: none; border: 1px solid var(--border); border-radius: 12px; padding: 10px 16px 10px 42px; color: #fff; font-size: 14px; outline: none; }
        .search-box :global(svg) { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); }

        .glass-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; min-height: 400px; }
        
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; padding: 16px 24px; font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; background: rgba(255,255,255,0.02); }
        .admin-table td { padding: 18px 24px; border-bottom: 1px solid var(--border); font-size: 14px; }
        
        .winner-info { display: flex; flex-direction: column; gap: 2px; }
        .w-name { font-weight: 700; color: #fff; }
        .w-email { font-size: 12px; color: var(--muted); }

        .match-tag { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 6px; background: rgba(255,255,255,0.05); color: var(--muted); border: 1px solid var(--border); }
        .prize-cell { font-family: 'Clash Display', sans-serif; font-weight: 700; color: var(--cyan); font-size: 18px; }

        .proof-link { background: rgba(0,229,255,0.05); color: var(--cyan); border: 1px solid rgba(0,229,255,0.2); padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: 0.2s; }
        .proof-link:hover { background: var(--cyan-dim); }

        .actions-cell { display: flex; gap: 8px; justify-content: flex-end; }
        .btn-v { padding: 8px 16px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer; border: none; transition: 0.2s; }
        .btn-v-green { background: var(--green); color: #fff; }
        .btn-v-red { background: rgba(255,77,77,0.1); color: #ff4d4d; border: 1px solid rgba(255,77,77,0.2); }
        .btn-v:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.2); }

        .loading-state, .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 400px; color: var(--muted); }
        
        .text-right { text-align: right !important; }

        @media (max-width: 900px) {
          .kpi-grid { grid-template-columns: 1fr; }
          .tab-container { flex-direction: column; align-items: stretch; }
        }
      `}</style>
    </div>
  );
}
