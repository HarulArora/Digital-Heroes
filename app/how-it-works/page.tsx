'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HowItWorks() {
  const hiwSteps = [
    {
      num: 1,
      title: 'Subscribe to the Platform',
      desc: 'Choose a monthly or yearly plan. Your subscription unlocks all platform features and feeds directly into the monthly prize pool and your chosen charity.',
      details: [
        'Monthly and yearly plans available (yearly is discounted)',
        'Powered by Stripe — secure, PCI-compliant payments',
        'Cancel, pause, or change your plan anytime',
        '10% minimum of your subscription goes to charity'
      ]
    },
    {
      num: 2,
      title: 'Choose Your Charity',
      desc: 'Browse 38 vetted partner charities across health, environment, education, and community. Select one at signup — you can change it at any time from your dashboard.',
      details: [
        'Minimum 10% of your subscription goes to your chosen charity',
        'Increase your charity % voluntarily at any time',
        'Independent donation option available (not tied to gameplay)',
        'View charity profiles, events, and impact stories'
      ]
    },
    {
      num: 3,
      title: 'Enter Your Stableford Scores',
      desc: 'After each round, log your Stableford score (1–45). Your 5 most recent scores are stored — they are your draw tickets. A new score automatically replaces your oldest.',
      details: [
        'Scores must be in Stableford format, range 1–45',
        'Only the latest 5 scores are kept at any time',
        'Each score requires a date — no duplicate dates allowed',
        'Scores display in reverse chronological order'
      ]
    },
    {
      num: 4,
      title: 'Enter the Monthly Draw',
      desc: 'Once per month, 5 numbers are drawn. Your 5 scores are compared. Match 3, 4, or all 5 to win your share of the prize pool.',
      details: [
        '5-Number Match: 40% of pool (Jackpot — rolls over if unclaimed)',
        '4-Number Match: 35% of pool (split equally among winners)',
        '3-Number Match: 25% of pool (split equally among winners)',
        'Draws run once per month, admin-controlled publish'
      ]
    },
    {
      num: 5,
      title: 'Verify & Get Paid',
      desc: 'Winners are notified and prompted to verify their scores by uploading a screenshot from their golf platform. Once approved by admin, your payout is processed.',
      details: [
        'Upload screenshot of your scores from your golf platform',
        'Admin review: Approve or Reject submission',
        'Payment states: Pending → Paid',
        'View all your winnings and payout status on your dashboard'
      ]
    }
  ];

  return (
    <main className="animate-fade-up">
      <Navbar />

      <div className="page-hero">
        <div className="section-label">How it Works</div>
        <h1>Simple to Play. <em>Powerful</em> to Impact.</h1>
        <p>Everything you need to know about subscriptions, scoring, draws, and charitable giving — all in one place.</p>
      </div>

      <div className="hiw-steps">
        {hiwSteps.map((step) => (
          <div className="hiw-step" key={step.num}>
            <div className="hiw-step-num">{step.num}</div>
            <div className="hiw-step-content">
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <div className="hiw-step-detail">
                <ul>
                  {step.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />

      <style jsx>{`
        .hiw-steps { max-width:900px; margin:48px auto 0; padding:0 60px 80px; }
        .hiw-step {
          display:grid; grid-template-columns:80px 1fr; gap:32px;
          margin-bottom:48px; position:relative;
        }
        .hiw-step:not(:last-child)::before {
          content:''; position:absolute; left:39px; top:80px; bottom:-48px;
          width:2px; background:linear-gradient(to bottom, rgba(0,229,255,0.3), rgba(124,58,237,0.1));
        }
        .hiw-step-num {
          width:80px; height:80px; border-radius:50%;
          background:var(--card); border:2px solid rgba(0,229,255,0.3);
          display:flex; align-items:center; justify-content:center;
          font-family:'Clash Display',sans-serif; font-size:28px; font-weight:700; color:var(--cyan);
          flex-shrink:0; position:relative; z-index:1;
        }
        .hiw-step-content { padding-top:16px; }
        .hiw-step-content h3 { font-family:'Clash Display',sans-serif; font-size:26px; font-weight:700; margin-bottom:10px; color: #fff; }
        .hiw-step-content p { color:var(--muted); font-size:15px; line-height:1.8; }
        .hiw-step-detail {
          background:var(--card); border:1px solid var(--border);
          border-radius:16px; padding:20px 24px; margin-top:20px;
        }
        .hiw-step-detail ul { list-style:none; }
        .hiw-step-detail li {
          padding:8px 0; border-bottom:1px solid var(--border);
          color:var(--muted); font-size:14px; display:flex; gap:10px; align-items:center;
        }
        .hiw-step-detail li:last-child { border-bottom:none; }
        .hiw-step-detail li::before { content:'→'; color:var(--cyan); flex-shrink:0; }

        @media (max-width:900px) {
          .hiw-steps { padding: 0 24px 60px; }
          .hiw-step { grid-template-columns: 1fr; gap: 16px; }
          .hiw-step:not(:last-child)::before { display: none; }
          .hiw-step-num { width: 60px; height: 60px; font-size: 20px; }
        }
      `}</style>
    </main>
  );
}
