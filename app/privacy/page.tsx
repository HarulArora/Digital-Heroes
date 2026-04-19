'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Privacy() {
  return (
    <main className="animate-fade-up">
      <Navbar />
      <div className="legal-content">
        <h1>Privacy Policy</h1>
        <div className="legal-date">Last updated: April 2026 · Digital Heroes</div>

        <div className="legal-section">
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us when you create an account, subscribe to our service, enter golf scores, or contact us for support.</p>
          <ul>
            <li>Name, email address, and account credentials</li>
            <li>Subscription and payment information (processed securely via Stripe)</li>
            <li>Golf scores and associated dates</li>
            <li>Charity selection and contribution preferences</li>
            <li>Winner verification documents (score screenshots)</li>
          </ul>
        </div>
        <div className="legal-section">
          <h2>2. How We Use Your Information</h2>
          <p>Your information is used to provide and improve the Digital Heroes platform, process subscriptions and prize payouts, operate the monthly draw system, and communicate draw results and winner notifications.</p>
        </div>
        <div className="legal-section">
          <h2>3. Data Security</h2>
          <p>We implement industry-standard security measures including JWT or session-based authentication, HTTPS enforcement across all platform pages, and encrypted storage of sensitive user data. We never sell your personal data to third parties.</p>
        </div>
        <div className="legal-section">
          <h2>4. Cookies</h2>
          <p>We use essential cookies for authentication and platform functionality. No advertising or tracking cookies are used. You may control cookie preferences through your browser settings.</p>
        </div>
        <div className="legal-section">
          <h2>5. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal data at any time. You may also request a copy of all data we hold about you. Contact us at hello@digitalheroes.co.in to exercise any of these rights.</p>
        </div>
        <div className="legal-section">
          <h2>6. Contact</h2>
          <p>For any privacy-related questions or requests, please contact our team at hello@digitalheroes.co.in or visit our Contact page.</p>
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
