'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Contact() {
  return (
    <main className="animate-fade-up">
      <Navbar />
      
      <div className="page-hero">
        <div className="section-label">Get In Touch</div>
        <h1>We'd Love to <em>Hear</em> from You</h1>
        <p>Whether you're a golfer, a charity partner, or a business looking to collaborate — reach out anytime.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <h2>Let's Start a Conversation</h2>
          <p>Our team typically responds within 24 hours. For urgent matters, please use the email address below.</p>
          
          <div className="contact-details">
            <div className="contact-detail">
              <div className="contact-icon">📧</div>
              <div className="contact-detail-text">
                <div className="t">Email</div>
                <div className="v">hello@digitalheroes.co.in</div>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-icon">🌐</div>
              <div className="contact-detail-text">
                <div className="t">Website</div>
                <div className="v">digitalheroes.co.in</div>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-icon">🤝</div>
              <div className="contact-detail-text">
                <div className="t">Charity Partnerships</div>
                <div className="v">charities@digitalheroes.co.in</div>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h3>Send Us a Message</h3>
          <form className="form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input className="form-input" placeholder="James" />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input className="form-input" placeholder="Anderson" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input className="form-input" placeholder="How can we help?" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-input" placeholder="Tell us more…" rows={5}></textarea>
            </div>
            <button className="btn-primary" style={{ width: '100%', padding: '16px' }}>Send Message →</button>
          </form>
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .contact-layout {
          max-width:1100px; margin:0 auto; padding:48px 60px 80px;
          display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:start;
        }
        .contact-info h2 { font-family:'Clash Display',sans-serif; font-size:42px; font-weight:700; letter-spacing:-1.5px; margin-bottom:16px; color: #fff; }
        .contact-info p { color:var(--muted); font-size:16px; line-height:1.8; margin-bottom:36px; }
        
        .contact-details { display: flex; flex-direction: column; gap: 24px; }
        .contact-detail { display:flex; gap:16px; align-items:flex-start; }
        .contact-icon {
          width:48px; height:48px; border-radius:14px;
          background:rgba(0,229,255,0.08); border:1px solid rgba(0,229,255,0.15);
          display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0;
        }
        .contact-detail-text .t { font-weight:600; margin-bottom:4px; color: #fff; }
        .contact-detail-text .v { color:var(--muted); font-size:14px; }
        
        .contact-form {
          background:var(--card); border:1px solid var(--border);
          border-radius:24px; padding:36px;
        }
        .contact-form h3 { font-family:'Clash Display',sans-serif; font-size:24px; font-weight:600; margin-bottom:28px; color: #fff; }
        
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .form-group { margin-bottom: 20px; }
        .form-label { display: block; font-size: 13px; color: var(--muted); margin-bottom: 8px; }
        .form-input {
          width: 100%; padding: 12px 16px; background: rgba(255,255,255,0.05);
          border: 1px solid var(--border); border-radius: 12px; color: #fff;
          font-family: 'Satoshi', sans-serif; outline: none; transition: border-color 0.2s;
        }
        .form-input:focus { border-color: rgba(0,229,255,0.4); }
        textarea.form-input { resize: vertical; min-height: 120px; }

        @media (max-width:900px) {
          .contact-layout { grid-template-columns: 1fr; padding: 40px 24px 60px; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
