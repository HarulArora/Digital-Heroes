'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <main className="animate-fade-up">
      <Navbar />
      <div className="legal-content">
        <h1>Terms of Service</h1>
        <div className="legal-date">Last updated: April 2026 · Digital Heroes</div>

        <div className="legal-section">
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing or using Digital Heroes ("the Platform"), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this platform.</p>
        </div>
        <div className="legal-section">
          <h2>2. Subscription & Payment</h2>
          <p>Digital Heroes offers monthly and yearly subscription plans. All payments are processed securely via Stripe or an equivalent PCI-compliant payment provider. Subscriptions renew automatically unless cancelled.</p>
          <ul>
            <li>Monthly plans renew every 30 days</li>
            <li>Yearly plans renew annually at the discounted rate</li>
            <li>Cancellations take effect at the end of your current billing period</li>
            <li>Non-subscribers receive restricted access to platform features</li>
          </ul>
        </div>
        <div className="legal-section">
          <h2>3. Score Entry Rules</h2>
          <p>Users are required to enter their last 5 golf scores in Stableford format (range 1–45). Each score must include a date, and only one score is permitted per date. Duplicate scores for the same date are not allowed and existing entries may only be edited or deleted.</p>
        </div>
        <div className="legal-section">
          <h2>4. Draw & Prize Rules</h2>
          <p>Monthly draws are conducted once per calendar month. Prize pools are distributed across three match tiers: 5-Number Match (40%), 4-Number Match (35%), and 3-Number Match (25%). The 5-match jackpot carries forward to the next month if unclaimed.</p>
        </div>
        <div className="legal-section">
          <h2>5. Winner Verification</h2>
          <p>All winners are required to verify their scores by uploading a screenshot from their golf platform. Submissions are reviewed by Digital Heroes administrators, who reserve the right to approve or reject submissions based on validity.</p>
        </div>
        <div className="legal-section">
          <h2>6. Charity Contributions</h2>
          <p>A minimum of 10% of each subscription fee is directed to the charity selected by the user at signup. Users may voluntarily increase this percentage. Digital Heroes does not guarantee specific charitable outcomes and acts as a conduit for contributions.</p>
        </div>
        <div className="legal-section">
          <h2>7. Changes to Terms</h2>
          <p>Digital Heroes reserves the right to modify these terms at any time. Users will be notified of material changes via email. Continued use of the platform after any modifications constitutes acceptance of the new terms.</p>
        </div>
      </div>
      <Footer />

      <style jsx>{`
        .legal-content {
          max-width:780px; margin:0 auto; padding:120px 60px 80px;
        }
        .legal-content h1 { font-family:'Clash Display',sans-serif; font-size:48px; font-weight:700; letter-spacing:-1.5px; margin-bottom:8px; color: #fff; }
        .legal-date { color:var(--muted); font-size:14px; margin-bottom:48px; }
        .legal-section { margin-bottom:40px; }
        .legal-section h2 { font-family:'Clash Display',sans-serif; font-size:24px; font-weight:600; margin-bottom:14px; color: #fff; }
        .legal-section p, .legal-section li { color:var(--muted); font-size:15px; line-height:1.85; margin-bottom:12px; }
        .legal-section ul { padding-left:20px; }
        .legal-section li { margin-bottom:8px; }

        @media (max-width:900px) {
          .legal-content { padding: 100px 24px 60px; }
          .legal-content h1 { font-size: 32px; }
        }
      `}</style>
    </main>
  );
}
