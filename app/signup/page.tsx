'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [charities, setCharities] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    charity: '',
    plan: 'monthly' as 'monthly' | 'yearly'
  });

  useEffect(() => {
    async function fetchCharities() {
      const { data } = await supabase.from('charities').select('*');
      if (data) {
        setCharities(data);
        if (data.length > 0) setFormData(prev => ({ ...prev, charity: data[0].id }));
      }
    }
    fetchCharities();
  }, []);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            full_name: `${formData.firstName} ${formData.lastName}`,
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        await supabase
          .from('profiles')
          .insert({
            id: authData.user.id,
            full_name: `${formData.firstName} ${formData.lastName}`,
            charity_id: formData.charity,
            subscription_status: 'active',
            role: 'subscriber'
          });

        router.push('/dashboard');
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page animate-fade-up">
      <Navbar />
      
      <div className="auth-container" style={{ maxWidth: '560px' }}>
        <div className="auth-logo">
          <Link href="/" className="logo">DIGITAL<span>HEROES</span></Link>
        </div>
        
        <div className="auth-card">
          <h2>Become a Hero</h2>
          <p className="auth-sub">Join 14,000+ golfers making a real-world difference.</p>

          <form onSubmit={handleSignup}>
            <div style={{ marginBottom: '24px' }}>
              <div className="form-label" style={{ marginBottom: '12px' }}>Choose Your Plan</div>
              <div className="plan-selector">
                <div 
                  className={`plan-option ${formData.plan === 'monthly' ? 'selected' : ''}`} 
                  onClick={() => setFormData({...formData, plan: 'monthly'})}
                >
                  <div className="plan-name">Monthly</div>
                  <div className="plan-price">£9.99</div>
                  <div className="plan-period">per month</div>
                </div>
                <div 
                  className={`plan-option ${formData.plan === 'yearly' ? 'selected' : ''}`} 
                  onClick={() => setFormData({...formData, plan: 'yearly'})}
                >
                  <div className="plan-name">Yearly</div>
                  <div className="plan-price">£89.99</div>
                  <div className="plan-period">per year</div>
                  <div className="plan-badge">SAVE 25%</div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input 
                  className="form-input" 
                  placeholder="James" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input 
                  className="form-input" 
                  placeholder="Anderson" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                className="form-input" 
                type="email" 
                placeholder="you@example.com" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                className="form-input" 
                type="password" 
                placeholder="Minimum 8 characters" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Choose Your Charity</label>
              <div className="charity-select-grid no-scrollbar">
                {charities.map((c) => (
                  <div 
                    key={c.id}
                    className={`charity-select-item ${formData.charity === c.id ? 'selected' : ''}`}
                    onClick={() => setFormData({...formData, charity: c.id})}
                  >
                    <div className="icon">💧</div>
                    <div className="name">{c.name}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-box">
              ✅ 10% of your subscription goes to your chosen charity. You can increase this percentage anytime from your dashboard.
            </div>

            {error && (
              <div className="error-box" style={{ marginBottom: '20px' }}>
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <button className="btn-primary btn-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Create Account & Join →'}
            </button>
          </form>

          <div className="auth-link" style={{ marginTop: '16px' }}>
            Already a hero? <Link href="/login">Sign in</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .auth-page {
          background: radial-gradient(ellipse 60% 60% at 50% 0%, rgba(124,58,237,0.12), transparent 70%), var(--bg);
          display:flex; align-items:center; justify-content:center;
          min-height:100vh;
          padding-top: 80px;
        }
        .auth-container {
          width:100%; max-width:480px; margin:0 auto; padding:40px 24px 80px;
        }
        .auth-logo { text-align:center; margin-bottom:48px; }
        .auth-logo .logo { font-size:26px; font-family:'Clash Display',sans-serif; font-weight:700; color:#fff; text-decoration:none; }
        .auth-logo .logo span { color: var(--cyan); }
        
        .auth-card {
          background:var(--card); border:1px solid var(--border);
          border-radius:24px; padding:40px;
        }
        .auth-card h2 { font-family:'Clash Display',sans-serif; font-size:32px; font-weight:700; margin-bottom:6px; color:#fff; }
        .auth-card .auth-sub { color:var(--muted); font-size:14px; margin-bottom:32px; }
        
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .form-group { margin-bottom:20px; }
        .form-label { display:block; font-size:13px; font-weight:600; margin-bottom:8px; color:rgba(255,255,255,0.8); }
        .form-input {
          width:100%; background:rgba(255,255,255,0.05); border:1px solid var(--border);
          border-radius:12px; padding:14px 18px; color:#fff; font-size:15px;
          font-family:'Satoshi',sans-serif; outline:none; transition: border-color 0.2s;
        }
        .form-input:focus { border-color:rgba(0,229,255,0.4); }
        
        .plan-selector { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px; }
        .plan-option {
          background:rgba(255,255,255,0.04); border:2px solid var(--border);
          border-radius:14px; padding:16px; cursor:pointer; transition:all 0.2s;
          text-align:center;
        }
        .plan-option:hover { border-color:rgba(0,229,255,0.3); }
        .plan-option.selected { border-color:var(--cyan); background:rgba(0,229,255,0.06); }
        .plan-option .plan-name { font-weight:700; font-size:14px; margin-bottom:4px; color: #fff; }
        .plan-option .plan-price { font-family:'Clash Display',sans-serif; font-size:24px; font-weight:700; color:var(--cyan); }
        .plan-option .plan-period { font-size:12px; color:var(--muted); }
        .plan-option .plan-badge {
          display:inline-block; background:rgba(168,85,247,0.2); color:var(--purple2);
          font-size:10px; font-weight:700; padding:2px 8px; border-radius:100px;
          margin-top:6px; letter-spacing:1px;
        }

        .charity-select-grid { 
          display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-top:8px;
          max-height: 200px; overflow-y: auto; padding-right: 4px;
        }
        .charity-select-item {
          background:rgba(255,255,255,0.04); border:2px solid var(--border);
          border-radius:12px; padding:12px 10px; cursor:pointer; text-align:center;
          font-size:12px; transition:all 0.2s; color: var(--muted);
          min-height: 80px; display: flex; flex-direction: column; align-items: center; justify-content: center;
        }
        .charity-select-item .icon { font-size:22px; margin-bottom:6px; }
        .charity-select-item .name { font-weight: 500; font-size: 11px; }
        .charity-select-item:hover { border-color:rgba(0,229,255,0.3); }
        .charity-select-item.selected { border-color:var(--cyan); background:rgba(0,229,255,0.06); color:var(--cyan); }

        .info-box {
          background:rgba(0,229,255,0.05); border:1px solid rgba(0,229,255,0.15);
          border-radius:12px; padding:14px 16px; margin-bottom:24px;
          font-size:13px; color:rgba(255,255,255,0.7); line-height:1.6;
        }
        
        .btn-full { width:100%; padding:15px; font-size:15px; border-radius:12px; }
        .auth-link { text-align:center; margin-top:24px; color:var(--muted); font-size:14px; }
        .auth-link :global(a) { color:var(--cyan); text-decoration:none; font-weight:600; }
        
        .error-box {
          margin-bottom: 20px; padding: 12px 16px; background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 12px;
          color: #ef4444; font-size: 13px; display: flex; align-items: center; gap: 8px;
        }

        @media (max-width: 480px) {
          .auth-card { padding: 24px; }
          .form-row { grid-template-columns: 1fr; }
          .charity-select-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </main>
  );
}
