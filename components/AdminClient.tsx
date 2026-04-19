'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  ShieldAlert, 
  Lock, 
  ChevronRight,
  TrendingUp,
  BarChart3,
  Users,
  CreditCard,
  Target,
  Heart,
  Trophy,
  ShieldCheck,
  Play
} from 'lucide-react';
import Link from 'next/link';
import { DefaultIcon } from '@/components/ThemedLoader';

export default function AdminClient() {
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<any>({
    totalUsers: 0,
    activeSubs: 0,
    prizePool: 0,
    charityImpact: 0,
    pendingPayouts: 0,
    scoresEntered: 0,
    recentUsers: [],
    pendingVerifications: []
  });

  // Login Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [profileRole, setProfileRole] = useState<string>('');

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (profile?.role?.toLowerCase() === 'admin') {
        setIsAuthorized(true);
        fetchLiveData();
      } else {
        setIsAuthorized(false);
        setProfileRole(profile?.role || 'null');
      }
    } else {
      setIsAuthorized(null);
    }
    setIsLoading(false);
  };

  const fetchLiveData = async () => {
    const { count: userCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
    const { count: subCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('subscription_status', 'active');
    const { count: pendingCount } = await supabase.from('winners').select('*', { count: 'exact', head: true }).eq('verification_status', 'pending');
    const { data: recent } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(5);
    const { count: scoreCount } = await supabase.from('golf_scores').select('*', { count: 'exact', head: true });

    setStats({
      totalUsers: userCount || 0,
      activeSubs: subCount || 0,
      prizePool: (subCount || 0) * 19 * 0.25,
      charityImpact: (subCount || 0) * 19 * 0.125,
      pendingPayouts: pendingCount || 0,
      scoresEntered: scoreCount || 0,
      recentUsers: recent || [],
      pendingVerifications: []
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setLoginError(error.message);
      setIsLoggingIn(false);
    } else {
      checkAuth();
    }
  };

  if (isLoading) {
    return <div className="admin-loading"><DefaultIcon className="animate-spin" size={40} color="var(--cyan)" /></div>;
  }

  // ══════════ LOGIN PORTAL ══════════
  if (isAuthorized === null) {
    return (
      <div className="auth-portal">
         <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="login-glass">
            <div className="login-header">
               <div className="lock-icon"><Lock size={24} /></div>
               <h2>Command Center</h2>
               <p>Authorize access to Digital Heroes core systems</p>
            </div>
            <form onSubmit={handleLogin} className="login-form">
               <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@digitalheroes.com" required />
               </div>
               <div className="input-group">
                  <label>Access Key</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
               </div>
               {loginError && <div className="error-msg"><ShieldAlert size={14} /> {loginError}</div>}
               <button disabled={isLoggingIn} className="login-btn">
                  {isLoggingIn ? <DefaultIcon className="animate-spin" /> : <>Authorize Access <ChevronRight size={18} /></>}
               </button>
            </form>
            <div className="login-footer"><p>Verified Encrypted Session • Port 443 active</p></div>
          </motion.div>
          <style jsx>{`
            .auth-portal { height: 70vh; display: flex; align-items: center; justify-content: center; }
            .login-glass { width: 100%; max-width: 440px; background: rgba(15,18,32,0.8); backdrop-filter: blur(20px); border: 1px solid var(--border); border-radius: 24px; padding: 48px; }
            .login-header { text-align: center; margin-bottom: 32px; }
            .lock-icon { width: 56px; height: 56px; background: var(--cyan-dim); color: var(--cyan); border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; border: 1px solid rgba(0,229,255,0.2); }
            .login-header h2 { font-family: 'Clash Display', sans-serif; font-size: 26px; font-weight: 700; margin-bottom: 4px; }
            .login-header p { font-size: 13px; color: var(--muted); }
            .login-form { display: flex; flex-direction: column; gap: 20px; }
            .input-group label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--muted); margin-bottom: 8px; }
            .input-group input { width: 100%; background: rgba(5,8,16,0.5); border: 1px solid var(--border); border-radius: 12px; padding: 12px 16px; color: #fff; outline: none; }
            .error-msg { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #ff4d4d; background: rgba(255,77,77,0.1); padding: 10px; border-radius: 8px; }
            .login-btn { background: var(--grad); color: #fff; border: none; padding: 14px; border-radius: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; }
            .login-footer { margin-top: 32px; text-align: center; font-size: 10px; color: var(--muted2); text-transform: uppercase; letter-spacing: 1.5px; }
          `}</style>
      </div>
    );
  }

  // ══════════ ACCESS DENIED ══════════
  if (isAuthorized === false) {
    return (
      <div className="denied-portal">
         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="denied-card">
            <ShieldAlert size={64} className="text-red-500 mb-6" />
            <h2>Access Denied</h2>
            <p>Your account (role: <strong className="text-white">{profileRole || 'undefined'}</strong>) does not have administrator privileges.</p>
            <div className="btn-group">
               <Link href="/dashboard" className="btn btn-grad">Go to User Portal</Link>
               <button onClick={() => supabase.auth.signOut().then(() => checkAuth())} className="btn btn-ghost">Switch Account</button>
            </div>
          </motion.div>
          <style jsx>{`
            .denied-portal { height: 60vh; display: flex; align-items: center; justify-content: center; }
            .denied-card { max-width: 400px; text-align: center; padding: 40px; }
            .denied-card h2 { font-family: 'Clash Display', sans-serif; font-size: 32px; font-weight: 700; margin-bottom: 12px; color: #ff4d4d; }
            .btn-group { display: flex; flex-direction: column; gap: 12px; }
            .btn { display: flex; align-items: center; justify-content: center; padding: 12px; border-radius: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
            .btn-grad { background: var(--grad); color: #fff; }
            .btn-ghost { background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: #fff; }
          `}</style>
      </div>
    );
  }

  // ══════════ ACTUAL DASHBOARD (Authorized) ══════════
  const kpis = [
    { label: 'Total Users', value: stats.totalUsers.toLocaleString(), icon: <Users size={20} />, color: 'cyan' },
    { label: 'Active Heros', value: stats.activeSubs.toLocaleString(), icon: <CreditCard size={20} />, color: 'purple' },
    { label: 'Est. Prize Pool', value: `£${stats.prizePool.toLocaleString()}`, icon: <Trophy size={20} />, color: 'green' },
    { label: 'Charity Impact', value: `£${stats.charityImpact.toLocaleString()}`, icon: <Heart size={20} />, color: 'amber' },
  ];

  const chartData = [
    { label: 'Sep', h: 45 }, { label: 'Oct', h: 52 }, { label: 'Nov', h: 48 }, { label: 'Dec', h: 65 }, 
    { label: 'Jan', h: 58 }, { label: 'Feb', h: 72 }, { label: 'Mar', h: 68 }, { label: 'Apr', h: 85, highlight: true }
  ];

  return (
    <div className="admin-dashboard">
      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <div key={i} className={`kpi-card ${kpi.color}`}>
            <div className="kpi-icon-box">{kpi.icon}</div>
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-prog"><div className="kp-fill" /></div>
          </div>
        ))}
      </div>

      <div className="layout-grid">
        <div className="card glass-card chart-card">
          <div className="card-header">
            <div><h3>Projected Growth</h3><p>Platform scale estimation (2025-2026)</p></div>
            <button className="export-btn">CSV Export</button>
          </div>
          <div className="card-body">
            <div className="chart-area">
              {chartData.map((d, i) => (
                <div key={i} className={`chart-bar ${d.highlight ? 'highlight' : ''}`} style={{ height: `${d.h}%` }} />
              ))}
            </div>
          </div>
        </div>

        <div className="card glass-card stats-card">
          <div className="card-header"><h3>Platform Pulse</h3></div>
          <div className="card-body">
            <div className="pulse-item"><span className="p-key">Total Scores</span><span className="p-val">{stats.scoresEntered}</span></div>
            <div className="pulse-item"><span className="p-key">Draw Entrants</span><span className="p-val">0</span></div>
            <div className="pulse-item"><span className="p-key">Pending Claims</span><span className="p-val red">{stats.pendingPayouts}</span></div>
          </div>
        </div>
      </div>

      <div className="layout-grid second mt-8">
        <div className="card glass-card flex-1">
          <div className="card-header"><h3>Recent Recruits</h3></div>
          <div className="card-table-wrap">
            <table className="admin-table">
               <thead><tr><th>Hero</th><th>Join Date</th><th>Status</th></tr></thead>
               <tbody>
                  {stats.recentUsers.map((u: any, i: number) => (
                    <tr key={i}>
                      <td>{u.full_name || 'Anonymous Hero'}</td>
                      <td>{new Date(u.created_at).toLocaleDateString()}</td>
                      <td><span className={`badge ${u.subscription_status || 'inactive'}`}>{u.subscription_status || 'Inactive'}</span></td>
                    </tr>
                  ))}
               </tbody>
            </table>
          </div>
        </div>
        <div className="card glass-card flex-1">
          <div className="card-header"><h3>Payout Queue</h3></div>
          <div className="card-body flex items-center justify-center text-muted text-sm py-12">
             No pending verifications found in current pool.
          </div>
        </div>
      </div>

      <style jsx>{`
        .admin-dashboard { display: flex; flex-direction: column; width: 100%; animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-bottom: 32px; width: 100%; }
        .kpi-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 28px; position: relative; overflow: hidden; }
        .kpi-icon-box { margin-bottom: 20px; color: var(--muted); }
        .kpi-label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
        .kpi-value { font-family: 'Clash Display', sans-serif; font-size: 32px; font-weight: 700; margin-bottom: 16px; }
        .kpi-card.cyan .kpi-value { color: var(--cyan); }
        .kpi-card.purple .kpi-value { color: var(--purple2); }
        .kpi-card.green .kpi-value { color: var(--green); }
        .kpi-card.amber .kpi-value { color: var(--amber); }
        .kpi-prog { height: 4px; background: rgba(255,255,255,0.05); border-radius: 100px; overflow: hidden; }
        .kp-fill { height: 100%; width: 40%; background: currentColor; opacity: 0.3; }

        .layout-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
        .layout-grid.second { display: flex; gap: 24px; }

        .glass-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; }
        .card-header { padding: 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .card-header h3 { font-family: 'Clash Display', sans-serif; font-size: 18px; font-weight: 600; }
        .card-header p { font-size: 12px; color: var(--muted); }
        .card-body { padding: 24px; }

        .chart-area { height: 220px; display: flex; align-items: flex-end; gap: 10px; padding: 0 10px; }
        .chart-bar { flex: 1; background: rgba(0,229,255,0.1); border-radius: 6px 6px 0 0; min-width: 20px; }
        .chart-bar.highlight { background: var(--grad); }

        .pulse-item { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid var(--border); }
        .p-key { font-size: 13px; color: var(--muted); }
        .p-val { font-family: 'Clash Display', sans-serif; font-weight: 700; }
        .p-val.red { color: #ff4d4d; }

        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; padding: 16px 24px; font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; background: rgba(255,255,255,0.02); }
        .admin-table td { padding: 16px 24px; border-bottom: 1px solid var(--border); font-size: 14px; }
        .badge { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 100px; text-transform: uppercase; }
        .badge.active { color: #00ff94; background: rgba(0,255,148,0.1); }
        .badge.inactive { color: #ff4d4d; background: rgba(255,77,77,0.1); }

        .export-btn { background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: #fff; padding: 8px 16px; border-radius: 10px; font-size: 12px; cursor: pointer; }
        
        .admin-loading { height: 60vh; display: flex; align-items: center; justify-content: center; }
        .mt-8 { margin-top: 32px; }

        @media (max-width: 1100px) {
          .kpi-grid { grid-template-columns: 1fr 1fr; }
          .layout-grid { grid-template-columns: 1fr; }
          .layout-grid.second { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}
