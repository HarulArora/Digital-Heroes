'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  BarChart3, 
  Target, 
  Trophy, 
  Heart, 
  CreditCard, 
  Settings, 
  LogOut, 
  Bell,
  Sparkles
} from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [userProfile, setUserProfile] = useState<any>(null);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        setUserProfile(data || { full_name: 'Hero User', id: '—' });
      } else {
        // Fallback for demo/dev
        setUserProfile({ full_name: 'Harul Arora', id: '842' });
      }
    }
    fetchProfile();
  }, []);

  const menuItems = [
    { name: 'Dashboard', icon: '📊', iconL: BarChart3, href: '/dashboard' },
    { name: 'My Scores', icon: '⛳', iconL: Target, href: '/dashboard/scores' },
    { name: 'Draw Participation', icon: '🎯', iconL: Trophy, href: '/dashboard/draws' },
    { name: 'My Charity', icon: '💝', iconL: Heart, href: '/dashboard/charity' },
    { name: 'Winnings & Claims', icon: '🏆', iconL: CreditCard, href: '/dashboard/winnings' },
  ];

  const getPageInfo = () => {
    const current = menuItems.find(item => item.href === pathname) || menuItems[0];
    return {
      title: current.name,
      sub: `Welcome back, ${userProfile?.full_name?.split(' ')[0] || 'Hero'} — Your mission continues.`
    };
  };

  const pageInfo = getPageInfo();

  return (
    <div className="portal-root">
      {/* ══════════ SIDEBAR ══════════ */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Link href="/" className="logo-link">
            <div className="logo">DH<span>PORTAL</span></div>
          </Link>
          <div className="user-membership">
            <Sparkles size={12} className="icon-gold" /> Premium Hero
          </div>
        </div>

        <div className="sidebar-scrollable">
          <div className="nav-group">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="icon">{item.icon}</span>
                  <span className="name">{item.name}</span>
                  {isActive && <motion.div layoutId="nav-pill" className="nav-active-bg" />}
                </Link>
              );
            })}
          </div>

          <div className="nav-spacer" />

          <div className="nav-group">
            <Link href="/dashboard/settings" className="nav-item">
              <span className="icon"><Settings size={18} /></span>
              <span className="name">Settings</span>
            </Link>
            <button onClick={handleSignOut} className="nav-item signout-btn">
              <span className="icon"><LogOut size={18} /></span>
              <span className="name">Sign Out</span>
            </button>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="profile-mini">
            <div className="avatar">{userProfile?.full_name?.substring(0,2) || 'DH'}</div>
            <div className="profile-mini-info">
              <div className="name">{userProfile?.full_name || 'Loading...'}</div>
              <div className="id">ID #{userProfile?.id?.substring(0, 4) || '—'}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ══════════ MAIN ══════════ */}
      <div className="main">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="topbar-left">
            <h1>{pageInfo.title.toUpperCase()}</h1>
            <p>{pageInfo.sub}</p>
          </div>
          <div className="topbar-right">
            <div className="notif-btn">
              <Bell size={18} />
              <div className="notif-dot"></div>
            </div>
            <button className="topbar-btn primary">
               Participate in Draw
            </button>
          </div>
        </div>

        <div className="content">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        :root {
          --bg:       #020408;
          --bg2:      #05070c;
          --card:     #0b0e18;
          --border:   rgba(255,255,255,0.06);
          --cyan:     #00f5ff;
          --purple:   #7c3aed;
          --grad:     linear-gradient(135deg,#00f5ff,#7c3aed);
          --text:     #ffffff;
          --muted:    rgba(255,255,255,0.4);
          --sidebar-w:260px;
        }

        .portal-root {
          display: flex;
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          font-family: 'Satoshi', sans-serif;
        }

        /* ══ SIDEBAR ══ */
        .sidebar {
          width: var(--sidebar-w);
          background: var(--bg2);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          left: 0; bottom: 0;
          z-index: 50;
          padding: 32px 0 24px;
        }
        .sidebar-logo { padding: 0 24px 24px; border-bottom: 1px solid var(--border); margin-bottom: 24px; }
        .logo { font-family: 'Clash Display', sans-serif; font-size: 22px; font-weight: 700; letter-spacing: -0.5px; }
        .logo span { color: var(--cyan); }
        .user-membership {
          display: inline-flex; align-items: center; gap: 6px; margin-top: 8px;
          background: rgba(255,215,0,0.1); border: 1px solid rgba(255,215,0,0.2);
          color: #ffd700; font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 100px; text-transform: uppercase;
        }
        .icon-gold { color: #ffd700; }

        .sidebar-scrollable { flex: 1; display: flex; flex-direction: column; padding: 0 12px; }
        .nav-item {
          display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 12px;
          color: var(--muted); text-decoration: none; font-size: 14px; font-weight: 600;
          transition: all 0.2s; position: relative;
        }
        .nav-item:hover { color: #fff; background: rgba(255,255,255,0.03); }
        .nav-item.active { color: var(--cyan); }
        .nav-active-bg {
          position: absolute; inset: 0; background: rgba(0,245,255,0.06); 
          border: 1px solid rgba(0,245,255,0.1); border-radius: 12px; z-index: -1;
        }
        .nav-spacer { flex: 1; }
        .signout-btn { width: 100%; cursor: pointer; border: none; background: none; color: #ff4d4d !important; }

        .sidebar-footer { margin-top: auto; padding: 24px 16px 0; border-top: 1px solid var(--border); }
        .profile-mini { display: flex; align-items: center; gap: 12px; }
        .avatar {
          width: 40px; height: 40px; border-radius: 12px; background: var(--grad);
          display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px;
        }
        .profile-mini-info .name { font-size: 14px; font-weight: 700; color: #fff; }
        .profile-mini-info .id { font-size: 11px; color: var(--muted); }

        /* ══ MAIN ══ */
        .main { margin-left: var(--sidebar-w); flex: 1; display: flex; flex-direction: column; min-height: 100vh; }
        .topbar {
          background: rgba(2,4,8,0.8); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border);
          padding: 24px 40px; display: flex; justify-content: space-between; align-items: center;
          position: sticky; top: 0; z-index: 40;
        }
        .topbar-left h1 { font-family: 'Clash Display', sans-serif; font-size: 20px; font-weight: 800; letter-spacing: 2px; color: #fff; margin-bottom: 4px; }
        .topbar-left p { font-size: 13px; color: var(--muted); }
        .topbar-right { display: flex; align-items: center; gap: 16px; }
        .topbar-btn {
          background: var(--grad); border: none; color: #fff; padding: 10px 20px; border-radius: 10px;
          font-weight: 700; font-size: 13px; cursor: pointer; transition: 0.2s;
        }
        .notif-btn { width: 40px; height: 40px; background: rgba(255,255,255,0.04); border: 1px solid var(--border); border-radius: 12px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #fff; position: relative; }
        .notif-dot { position: absolute; top: 8px; right: 8px; width: 8px; height: 8px; background: #ff4d4d; border-radius: 50%; border: 2px solid var(--bg); }

        .content { padding: 40px; flex: 1; }

        @media (max-width: 1024px) {
          .sidebar { transform: translateX(-100%); transition: 0.3s; }
          .main { margin-left: 0; }
          .topbar { padding: 20px; }
          .content { padding: 20px; }
        }
      `}</style>
    </div>
  );
}
