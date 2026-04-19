'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function VerifyPage() {
  return (
    <main className="verify-page">
      <Navbar />
      
      <div className="verify-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="verify-card glass-card"
        >
          <div className="icon-badge">
            <Mail size={32} className="text-cyan" />
          </div>
          
          <h2>Check Your Inbox</h2>
          <p className="sub-text">
            We've sent a verification link to your email. Please click the link to activate your Hero account.
          </p>
          
          <div className="info-box">
             <CheckCircle size={16} />
             <span>Once verified, you'll be able to log scores and support your chosen charity.</span>
          </div>

          <div className="actions">
            <Link href="/login" className="btn btn-grad">
              Back to Sign In <ArrowRight size={18} />
            </Link>
            <p className="resend-text">
              Didn't receive the email? <button className="resend-link">Click to resend</button>
            </p>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .verify-page {
          background: radial-gradient(ellipse 60% 60% at 50% 0%, rgba(124,58,237,0.12), transparent 70%), var(--bg);
          min-height: 100vh;
          display: flex; align-items: center; justify-content: center;
          padding-top: 80px;
        }
        .verify-container { width: 100%; max-width: 500px; padding: 24px; }
        
        .verify-card {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 28px; padding: 48px; text-align: center;
          backdrop-filter: blur(20px);
        }
        
        .icon-badge {
          width: 72px; height: 72px; background: var(--cyan-dim);
          border-radius: 20px; display: flex; align-items: center; justify-content: center;
          margin: 0 auto 24px; border: 1px solid rgba(0,229,255,0.2);
        }
        
        h2 { font-family: 'Clash Display', sans-serif; font-size: 32px; font-weight: 700; margin-bottom: 12px; color: #fff; }
        .sub-text { color: var(--muted); font-size: 15px; line-height: 1.6; margin-bottom: 32px; }
        
        .info-box {
          background: rgba(255,255,255,0.03); border: 1px solid var(--border);
          border-radius: 14px; padding: 16px; margin-bottom: 32px;
          display: flex; align-items: flex-start; gap: 12px;
          text-align: left; font-size: 13px; color: var(--muted);
        }
        .info-box :global(svg) { color: var(--cyan); flex-shrink: 0; margin-top: 2px; }

        .btn-grad {
          background: var(--grad); color: #fff; border: none;
          padding: 14px 28px; border-radius: 12px; font-weight: 700;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          text-decoration: none; transition: 0.2s; width: 100%; margin-bottom: 24px;
        }
        .btn-grad:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(124,58,237,0.3); }
        
        .resend-text { font-size: 14px; color: var(--muted2); }
        .resend-link { background: none; border: none; color: var(--cyan); font-weight: 600; cursor: pointer; padding: 0 4px; }
      `}</style>
    </main>
  );
}
