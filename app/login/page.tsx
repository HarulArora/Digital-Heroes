'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;
      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page animate-fade-up">
      <Navbar />
      
      <div className="auth-container">
        <div className="auth-logo">
          <Link href="/" className="logo">DIGITAL<span>HEROES</span></Link>
        </div>
        
        <div className="auth-card">
          <h2>Welcome Back</h2>
          <p className="auth-sub">Sign in to your account and keep making an impact.</p>
          
          <button className="social-btn" style={{ marginBottom: '10px' }}>
            <span style={{ fontSize: '18px' }}>G</span> Continue with Google
          </button>
          <button className="social-btn">
            <span style={{ fontSize: '18px' }}>🍎</span> Continue with Apple
          </button>
          
          <div className="auth-divider">or continue with email</div>
          
          {error && (
            <div className="error-box">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                className="form-input" 
                type="email" 
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                className="form-input" 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <div className="form-footer">
              <label className="remember-me">
                <input type="checkbox" /> Remember me
              </label>
              <Link href="/forgot-password">Forgot password?</Link>
            </div>
            
            <button className="btn-primary btn-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In →'}
            </button>
          </form>
          
          <div className="auth-link">
            Don't have an account? <Link href="/signup">Join the mission</Link>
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
        
        .form-group { margin-bottom:20px; }
        .form-label { display:block; font-size:13px; font-weight:600; margin-bottom:8px; color:rgba(255,255,255,0.8); }
        .form-input {
          width:100%; background:rgba(255,255,255,0.05); border:1px solid var(--border);
          border-radius:12px; padding:14px 18px; color:#fff; font-size:15px;
          font-family:'Satoshi',sans-serif; outline:none; transition: border-color 0.2s;
        }
        .form-input:focus { border-color:rgba(0,229,255,0.4); }
        
        .form-footer { display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; }
        .remember-me { display:flex; align-items:center; gap:8px; font-size:13px; color:var(--muted); cursor:pointer; }
        .remember-me input { accent-color:var(--cyan); }
        .form-footer a { font-size:13px; color:var(--cyan); text-decoration:none; }
        
        .auth-divider { text-align:center; margin:24px 0; color:var(--muted2); font-size:13px; position:relative; }
        .auth-divider::before, .auth-divider::after {
          content:''; position:absolute; top:50%; width:30%; height:1px; background:var(--border);
        }
        .auth-divider::before { left:0; }
        .auth-divider::after { right:0; }
        
        .btn-full { width:100%; padding:15px; font-size:15px; border-radius:12px; }
        .social-btn {
          width:100%; background:rgba(255,255,255,0.05); border:1px solid var(--border);
          border-radius:12px; padding:13px; color:#fff; font-size:14px; font-weight:600;
          cursor:pointer; font-family:'Satoshi',sans-serif; display:flex; align-items:center;
          justify-content:center; gap:10px; transition:background 0.2s;
        }
        .social-btn:hover { background:rgba(255,255,255,0.09); }
        
        .auth-link { text-align:center; margin-top:24px; color:var(--muted); font-size:14px; }
        .auth-link :global(a) { color:var(--cyan); text-decoration:none; font-weight:600; }
        
        .error-box {
          margin-bottom: 20px; padding: 12px 16px; background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 12px;
          color: #ef4444; font-size: 13px; display: flex; align-items: center; gap: 8px;
        }

        @media (max-width: 480px) {
          .auth-card { padding: 24px; }
        }
      `}</style>
    </main>
  );
}
