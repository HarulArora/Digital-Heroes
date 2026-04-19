'use client';

import { motion } from 'framer-motion';
import { Target, Gift, Heart, ShieldCheck } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: 'Track Performance',
      description: 'Log your Stableford scores through a sleek, intuitive interface. We keep your last 5 rounds for a moving average.',
      icon: Target,
      color: 'var(--primary)',
    },
    {
      title: 'Support a Cause',
      description: 'Choose a charity at signup. A portion of every subscription goes directly to those in need—minimum 10%.',
      icon: Heart,
      color: '#FF4D94',
    },
    {
      title: 'Enter the Draw',
      description: 'Your golf rounds are your entry tickets. Participate in lifestyle-prize draws based on your performance.',
      icon: Gift,
      color: 'var(--secondary)',
    },
    {
      title: 'Verified Impact',
      description: 'Transparent payout tracking and winner verification ensures every dollar makes the difference it promised.',
      icon: ShieldCheck,
      color: 'var(--accent)',
    },
  ];

  return (
    <section className="section-padding bg-surface-base">
      <div className="container">
        <div className="features-header text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl text-6xl-md font-black mb-6"
          >
            How It <span className="gradient-text">Works</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-text-muted max-w-2xl mx-auto"
          >
            A seamless integration of golf, giving, and gaming. Designed for the modern player who wants their hobby to matter.
          </motion.p>
        </div>

        <div className="grid grid-cols-4-lg gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="feature-card glass-card"
            >
              <div 
                className="icon-box"
                style={{ 
                  backgroundColor: `${feature.color}10`, 
                  borderColor: `${feature.color}30`,
                  boxShadow: `0 10px 30px -5px ${feature.color}20`
                }}
              >
                <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
              </div>
              
              <h3 className="text-xl font-black mb-4">{feature.title}</h3>
              
              <p className="text-sm text-text-muted leading-relaxed font-medium">
                {feature.description}
              </p>

            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .bg-surface-base {
           background: rgba(10, 10, 11, 0.4);
           border-top: 1px solid var(--border);
           border-bottom: 1px solid var(--border);
        }
        .features-header { margin-bottom: 5rem; }
        .feature-card {
           display: flex;
           flex-direction: column;
           align-items: center;
           text-align: center;
           padding: 3rem 2rem !important;
           position: relative;
           height: 100%;
           overflow: hidden;
        }
        .icon-box {
           width: 5rem;
           height: 5rem;
           border-radius: 1.5rem;
           border: 1px solid transparent;
           display: flex;
           align-items: center;
           justify-content: center;
           margin-bottom: 2rem;
           transition: transform 0.4s ease;
           position: relative;
           z-index: 2;
        }
        .feature-card h3, .feature-card p { position: relative; z-index: 2; }
        .feature-card:hover .icon-box {
           transform: scale(1.1) rotate(5deg);
        }
        @media (max-width: 1023px) {
           .grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 639px) {
           .grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
