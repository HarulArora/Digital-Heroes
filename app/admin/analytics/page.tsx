'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  TrendingUp, 
  BarChart3, 
  CreditCard, 
  Target, 
  Download,
  Zap,
  ArrowUpRight
} from 'lucide-react';
import { AnalyticsIcon } from '@/components/ThemedLoader';

export default function AnalyticsAdmin() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  const kpis = [
    { label: 'Projected Revenue', value: '£1.07M', delta: '↑ 22%', icon: <CreditCard size={20} />, color: 'cyan' },
    { label: 'Platform Growth', value: '14.2%', delta: '↑ 3%', icon: <TrendingUp size={20} />, color: 'purple' },
    { label: 'Total Missions', value: '684k+', delta: '↑ 12%', icon: <Target size={20} />, color: 'green' },
    { label: 'Viral Coeff.', value: '1.24', delta: '↑ 0.1', icon: <Zap size={20} />, color: 'amber' },
  ];

  const chartData = [
    { label: 'Sep', h: 55 }, { label: 'Oct', h: 62 }, { label: 'Nov', h: 58 }, { label: 'Dec', h: 70 }, 
    { label: 'Jan', h: 65 }, { label: 'Feb', h: 78 }, { label: 'Mar', h: 72 }, { label: 'Apr', h: 88, highlight: true },
  ];

  if (isLoading) return <div className="admin-loading"><AnalyticsIcon className="animate-spin" size={40} color="var(--cyan)" /></div>;

  return (
    <div className="admin-analytics">
      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <div key={i} className={`kpi-card ${kpi.color}`}>
            <div className="kpi-icon-box">{kpi.icon}</div>
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-footer"><ArrowUpRight size={14} /> {kpi.delta} vs LY</div>
          </div>
        ))}
      </div>

      <div className="layout-grid">
        <div className="card chart-card">
          <div className="card-header">
            <div>
               <h3>Market Performance</h3>
               <p>Revenue & Growth projections for 2026</p>
            </div>
            <button className="btn-tool"><Download size={14} /> Export Dataset</button>
          </div>
          <div className="card-body">
            <div className="chart-area">
               {chartData.map((d, i) => (
                 <div key={i} className={`bar-group`}>
                    <div className={`bar ${d.highlight ? 'highlight' : ''}`} style={{ height: `${d.h}%` }} />
                    <span className="bar-label">{d.label}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="card segments-card">
           <div className="card-header">
              <h3>Hero Segmentation</h3>
           </div>
           <div className="card-body">
              <div className="segment">
                 <div className="seg-info">
                    <span>Monthly Missionaries</span>
                    <span className="seg-perc">68%</span>
                 </div>
                 <div className="seg-bar"><div className="seg-fill" style={{ width: '68%' }} /></div>
              </div>
              <div className="segment">
                 <div className="seg-info">
                    <span>Yearly Legends</span>
                    <span className="seg-perc">32%</span>
                 </div>
                 <div className="seg-bar"><div className="seg-fill purple" style={{ width: '32%' }} /></div>
              </div>

              <div className="stats-mini-grid mt-6">
                 <div className="mini-stat">
                    <div className="m-label">Avg. Lifetime</div>
                    <div className="m-val">14.2 mo</div>
                 </div>
                 <div className="mini-stat">
                    <div className="m-label">Unit Revenue</div>
                    <div className="m-val">£19.00</div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="card mt-8">
         <div className="card-header">
            <h3>Mission Performance History</h3>
         </div>
         <div className="table-wrap">
            <table className="admin-table">
               <thead>
                  <tr>
                    <th>Cycle</th>
                    <th>Draw Numbers</th>
                    <th>Entrants</th>
                    <th>Charity Distribution</th>
                    <th className="text-right">Net Impact</th>
                  </tr>
               </thead>
               <tbody>
                  {[
                    { cycle: 'April 2026', nums: '12, 7, 31, 22, 9', entrants: '11,102', charity: '£14,200', impact: '↑ 12%' },
                    { cycle: 'March 2026', nums: '8, 19, 4, 33, 27', entrants: '10,841', charity: '£13,850', impact: '↑ 8%' },
                    { cycle: 'February 2026', nums: '15, 3, 28, 11, 36', entrants: '10,204', charity: '£13,100', impact: '↑ 15%' },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td className="font-bold">{row.cycle}</td>
                      <td><div className="num-chips">{row.nums.split(', ').map(n => <span key={n}>{n}</span>)}</div></td>
                      <td>{row.entrants}</td>
                      <td className="green-text">{row.charity}</td>
                      <td className="text-right font-bold cyan-text">{row.impact}</td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      <style jsx>{`
        .admin-analytics { animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-bottom: 32px; }
        .kpi-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 24px; position: relative; }
        .kpi-icon-box { color: var(--muted); margin-bottom: 16px; }
        .kpi-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
        .kpi-value { font-family: 'Clash Display', sans-serif; font-size: 28px; font-weight: 700; color: #fff; margin-bottom: 12px; }
        .kpi-footer { font-size: 11px; font-weight: 700; color: var(--green); display: flex; align-items: center; gap: 4px; }
        
        .kpi-card.cyan .kpi-value { color: var(--cyan); }
        .kpi-card.purple .kpi-value { color: var(--purple2); }
        .kpi-card.green .kpi-value { color: var(--green); }
        .kpi-card.amber .kpi-value { color: var(--amber); }

        .layout-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
        .card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; }
        .card-header { padding: 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .card-header h3 { font-family: 'Clash Display', sans-serif; font-size: 18px; margin: 0; }
        .card-header p { font-size: 11px; color: var(--muted); margin: 4px 0 0; }

        .chart-area { height: 260px; display: flex; align-items: flex-end; gap: 12px; padding: 24px; }
        .bar-group { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 12px; }
        .bar { width: 100%; border-radius: 6px; background: rgba(255,255,255,0.03); min-width: 30px; transition: 0.3s; }
        .bar.highlight { background: var(--grad); }
        .bar-label { font-size: 10px; color: var(--muted); font-weight: 600; text-transform: uppercase; }

        .segment { margin-bottom: 20px; }
        .seg-info { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 13px; font-weight: 600; }
        .seg-perc { color: var(--cyan); }
        .seg-bar { height: 6px; background: rgba(255,255,255,0.05); border-radius: 100px; overflow: hidden; }
        .seg-fill { height: 100%; background: var(--cyan); opacity: 0.4; }
        .seg-fill.purple { background: var(--purple2); }

        .mini-stat { padding: 16px; background: rgba(255,255,255,0.02); border-radius: 12px; border: 1px solid var(--border); }
        .m-label { font-size: 10px; font-weight: 700; color: var(--muted); text-transform: uppercase; margin-bottom: 4px; }
        .m-val { font-family: 'Clash Display', sans-serif; font-size: 18px; font-weight: 700; color: #fff; }

        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; padding: 16px 24px; font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; background: rgba(255,255,255,0.02); }
        .admin-table td { padding: 18px 24px; border-bottom: 1px solid var(--border); font-size: 14px; }
        
        .num-chips { display: flex; gap: 6px; }
        .num-chips span { width: 26px; height: 26px; background: rgba(255,255,255,0.05); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; border: 1px solid var(--border); }

        .btn-tool { background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: #fff; padding: 8px 14px; border-radius: 10px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 8px; }
        
        .admin-loading { height: 60vh; display: flex; align-items: center; justify-content: center; }
        .font-bold { font-weight: 700; }
        .green-text { color: var(--green); }
        .cyan-text { color: var(--cyan); }
        .text-right { text-align: right !important; }
        .mt-8 { margin-top: 32px; }
        .mt-6 { margin-top: 24px; }

        @media (max-width: 1200px) {
          .kpi-grid { grid-template-columns: 1fr 1fr; }
          .layout-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
