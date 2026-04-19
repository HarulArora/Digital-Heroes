'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Trophy, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-section relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="glow-top" />
        <div className="glow-bottom" />
      </div>

      <div className="container relative z-10 hero-container">
        <div className="grid grid-cols-2-lg items-center gap-12-lg">
          <div className="hero-content text-center text-left-lg">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="hero-badge animate-float">
                <span className="dot" />
                JOIN THE REVOLUTION
              </div>
              
              <h1 className="hero-title text-5xl text-7xl-md font-black mb-8">
                Pars That <br />
                <span className="gradient-text">Actually</span> Matter.
              </h1>
              
              <p className="hero-desc text-lg text-text-muted mb-12 max-w-xl">
                The first platform where your golf performance directly fuels social impact. Play your best, choose your cause, and win premium rewards.
              </p>
              
              <div className="hero-actions flex flex-col flex-row-md gap-6 items-center">
                <Link href="/signup" className="btn-primary">
                  Become a Hero <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/charities" className="btn-secondary">
                  Partner Charities
                </Link>
              </div>

              <div className="hero-stats mt-20 flex flex-col flex-row-md items-center gap-12 lg:gap-24 justify-center justify-start-lg">
                <div className="stat-item flex flex-col items-center items-start-lg min-w-[200px]">
                  <span className="stat-value font-black text-4xl mb-2">$2.4M</span>
                  <span className="stat-label uppercase text-[10px] font-black tracking-[0.2em] text-primary leading-relaxed">Donated to Date</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="hero-visual relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
             <div className="visual-wrapper group">
                <div className="main-card glass-card">
                   <div className="visual-placeholder">
                      <img src="/hero-image.png" alt="Golf for Good" className="hero-img" />
                      <div className="img-overlay" />
                   </div>
                </div>

                <div className="badge-float badge-winner animate-float">
                  <div className="badge-icon icon-primary"><Trophy /></div>
                  <div className="badge-text">
                    <p className="label">New Winner</p>
                    <p className="value">$4.5k Payout</p>
                  </div>
                </div>

                <div className="badge-float badge-impact animate-float-delayed">
                   <div className="badge-icon icon-secondary"><Heart /></div>
                   <div className="badge-text">
                     <p className="label">Impact Made</p>
                     <p className="value">Water for 500</p>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .hero-container { padding-top: 8rem; padding-bottom: 5rem; }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          border-radius: 99px;
          color: var(--primary);
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          margin-bottom: 2rem;
        }
        .hero-badge .dot { width: 6px; height: 6px; background: var(--primary); border-radius: 50%; }
        
        .hero-title { line-height: 1; }
        .hero-desc { line-height: 1.6; margin-left: auto; margin-right: auto; }
        .stat-divider { width: 1px; height: 2.5rem; background: var(--border); }
        .stat-item { text-align: center; }

        @media (min-width: 1024px) {
           .items-start-lg { align-items: flex-start !important; }
           .justify-start-lg { justify-content: flex-start !important; }
           .stat-item { text-align: left; }
        }

        .visual-wrapper { position: relative; max-width: 500px; margin: 0 auto; }
        .main-card { padding: 1rem !important; border-radius: 3rem !important; aspect-ratio: 4/5; }
        .visual-placeholder {
           width: 100%; height: 100%; border-radius: 2.5rem;
           background: linear-gradient(135deg, #0A0A0B, #121214);
           display: flex; align-items: center; justify-content: center;
           position: relative; overflow: hidden;
        }
        .icon-glow { position: absolute; width: 12rem; height: 12rem; color: var(--primary); opacity: 0.1; filter: blur(40px); }
        .icon-main { width: 6rem; height: 6rem; color: var(--primary); opacity: 0.2; position: relative; z-index: 2; }
        .hero-img { width: 100%; height: 100%; object-fit: cover; border-radius: 2.5rem; }
        .img-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6)); border-radius: 2.5rem; }

        .badge-float {
           position: absolute;
           display: flex;
           align-items: center;
           gap: 1rem;
           padding: 1rem 1.5rem !important;
           border-radius: 1.5rem !important;
           background: rgba(10, 10, 11, 0.95) !important;
           border: 1px solid var(--border) !important;
           backdrop-filter: blur(10px);
           z-index: 20;
           box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
        }
        .badge-winner { bottom: -1rem; right: -2rem; }
        .badge-impact { top: 3rem; left: -3rem; animation-delay: 1.5s !important; }
        
        .badge-icon { width: 3rem; height: 3rem; border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; }
        .icon-primary { background: var(--primary); color: black; }
        .icon-secondary { background: var(--secondary); color: white; }
        
        .badge-text .label { font-size: 0.6rem; text-transform: uppercase; font-weight: 900; color: var(--text-muted); margin-bottom: 0.25rem; }
        .badge-text .value { font-size: 1rem; font-weight: 800; color: white; }

        .glow-top { position: absolute; top: -10%; right: -10%; width: 60%; height: 60%; background: radial-gradient(circle, var(--primary-glow) 0%, transparent 70%); }
        .glow-bottom { position: absolute; bottom: -10%; left: -10%; width: 60%; height: 60%; background: radial-gradient(circle, var(--secondary-glow) 0%, transparent 70%); }

        @media (min-width: 1024px) {
           .hero-desc { margin-left: 0; }
        }
        
        @media (max-width: 1023px) {
           .hero-container { padding-top: 6rem; }
           .badge-winner { right: 0; bottom: -2rem; }
           .badge-impact { left: 0; top: -1rem; }
           .visual-wrapper { margin-top: 4rem; }
           .stat-value { font-size: 2rem; }
        }

        .animate-float-delayed { animation: float 7s ease-in-out infinite; animation-delay: 2s; }
      `}</style>
    </section>
  );
}
