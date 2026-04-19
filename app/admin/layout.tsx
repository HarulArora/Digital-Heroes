'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { 
  BarChart3, 
  Users, 
  CreditCard, 
  Trophy, 
  Heart, 
  Target, 
  ShieldCheck, 
  TrendingUp,
  Settings,
  LogOut,
  Bell,
  Play
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    checkAdmin();
  }, [pathname]);

  const checkAdmin = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();
      setIsAdmin(profile?.role?.toLowerCase() === 'admin');
    } else {
      setIsAdmin(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setIsAdmin(false);
    router.push('/admin'); // Stay on admin to show login form
  };

  const menuGroups: {
    label: string;
    items: {
      name: string;
      icon: string;
      iconL: any;
      href: string;
      badge?: number;
      badgeColor?: string;
    }[];
  }[] = [
    {
      label: 'Overview',
      items: [
        { name: 'Dashboard', icon: '📊', iconL: BarChart3, href: '/admin' },
        { name: 'Analytics & Reports', icon: '📈', iconL: TrendingUp, href: '/admin/analytics' },
      ]
    },
    {
      label: 'Management',
      items: [
        { name: 'Users', icon: '👥', iconL: Users, href: '/admin/users', badge: 3 },
        { name: 'Subscriptions', icon: '💳', iconL: CreditCard, href: '/admin/subscriptions' },
        { name: 'Score Management', icon: '⛳', iconL: Target, href: '/admin/scores' },
        { name: 'Charities', icon: '💝', iconL: Heart, href: '/admin/charities' },
      ]
    },
    {
      label: 'Draw Engine',
      items: [
        { name: 'Draw Configuration', icon: '🎯', iconL: Trophy, href: '/admin/draws' },
        { name: 'Winners & Payouts', icon: '🏆', iconL: ShieldCheck, href: '/admin/payouts', badge: 5, badgeColor: 'amber' },
      ]
    }
  ];

  const getPageInfo = () => {
    const flatItems = menuGroups.flatMap(g => g.items);
    const current = flatItems.find(item => item.href === pathname) || flatItems[0];
    return {
      title: current.name,
      sub: pathname === '/admin' ? "Welcome back — here's what's happening today." : `Manage your platform's ${current.name.toLowerCase()}.`
    };
  };

  const pageInfo = getPageInfo();

  // ══════════ AUTHORIZATION WRAPPER ══════════
  // If not admin, we just show children (which will be the login form in AdminClient)
  if (!isAdmin) {
    return (
      <div className="admin-root login-view">
        <div className="login-overlay">
           <div className="logo-float">DIGITAL<span>HEROES</span></div>
           {children}
        </div>
        <style jsx>{`
          .admin-root.login-view { 
            background: radial-gradient(circle at center, #0a0e1a 0%, #050810 100%);
            min-height: 100vh;
            display: flex; align-items: center; justify-content: center;
          }
          .logo-float { 
            position: fixed; top: 40px; left: 50%; transform: translateX(-50%);
            font-family: 'Clash Display', sans-serif; font-size: 24px; font-weight: 700; color: #fff;
          }
          .logo-float span { color: #00e5ff; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="admin-root">
      {/* ══════════ SIDEBAR ══════════ */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Link href="/" className="logo-link">
            <div className="logo">DIGITAL<span>HEROES</span></div>
          </Link>
          <span className="admin-badge">Admin Panel</span>
        </div>

        <div className="sidebar-scrollable">
          {menuGroups.map((group, idx) => (
            <div key={idx} className="nav-group">
              <div className="sidebar-section-label">{group.label}</div>
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`nav-item ${isActive ? 'active' : ''}`}
                  >
                    <span className="icon">{item.icon}</span>
                    <span className="name">{item.name}</span>
                    {item.badge && (
                      <span className={`nav-badge ${item.badgeColor || ''}`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <button onClick={handleSignOut} className="admin-profile-btn">
            <div className="admin-profile">
              <div className="avatar">AH</div>
              <div className="admin-profile-info">
                <div className="profile-name">Sign Out</div>
                <div className="profile-role">End Session</div>
              </div>
            </div>
          </button>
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
              <Play size={14} fill="currentColor" /> Run Simulation
            </button>
          </div>
        </div>

        <div className="content">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {children}
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        :root {
          --bg:       #050810;
          --bg2:      #080b18;
          --sidebar:  #07091400;
          --card:     #0f1220;
          --card2:    #13172a;
          --border:   rgba(255,255,255,0.07);
          --border2:  rgba(255,255,255,0.12);
          --cyan:     #00e5ff;
          --cyan-dim: rgba(0,229,255,0.12);
          --purple:   #7c3aed;
          --purple2:  #a855f7;
          --green:    #22c55e;
          --green-dim:rgba(34,197,94,0.1);
          --red:      #ef4444;
          --red-dim:  rgba(239,68,68,0.1);
          --amber:    #f59e0b;
          --amber-dim:rgba(245,158,11,0.1);
          --grad:     linear-gradient(135deg,#00e5ff,#7c3aed);
          --text:     #ffffff;
          --muted:    rgba(255,255,255,0.5);
          --muted2:   rgba(255,255,255,0.2);
          --sidebar-w:260px;
        }

        .admin-root { display: flex; min-height: 100vh; background: var(--bg); color: var(--text); font-family: 'Satoshi', sans-serif; }
        .sidebar { width: var(--sidebar-w); background: var(--bg2); border-right: 1px solid var(--border); display: flex; flex-direction: column; position: fixed; top:0; left:0; bottom:0; z-index: 50; padding-bottom: 24px; }
        .sidebar-logo { padding: 28px 24px 20px; border-bottom: 1px solid var(--border); margin-bottom: 12px; }
        .logo { font-family: 'Clash Display', sans-serif; font-size: 20px; font-weight: 700; color: #fff; }
        .logo span { color: var(--cyan); }
        .admin-badge { display: inline-block; margin-top: 6px; background: rgba(124,58,237,0.2); border: 1px solid rgba(124,58,237,0.35); color: var(--purple2); font-size: 10px; font-weight: 700; padding: 3px 10px; border-radius: 100px; text-transform: uppercase; }

        .sidebar-scrollable { flex: 1; overflow-y: auto; }
        .sidebar-section-label { font-size: 10px; font-weight: 700; color: var(--muted2); text-transform: uppercase; padding: 16px 24px 8px; }
        .nav-item { display: flex; align-items: center; gap: 12px; padding: 11px 20px; margin: 2px 8px; border-radius: 12px; color: var(--muted); font-size: 14px; text-decoration: none; transition: 0.2s; }
        .nav-item:hover { background: rgba(255,255,255,0.05); color: #fff; }
        .nav-item.active { background: var(--cyan-dim); color: var(--cyan); border: 1px solid rgba(0,229,255,0.15); }
        .nav-badge { margin-left: auto; background: var(--red); color: #fff; font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 100px; }
        .nav-badge.amber { background: var(--amber); }

        .sidebar-footer { margin-top: auto; padding: 16px 8px 0; border-top: 1px solid var(--border); }
        .admin-profile-btn { width: 100%; border: none; background: none; cursor: pointer; text-align: left; }
        .admin-profile { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; transition: 0.2s; }
        .admin-profile:hover { background: rgba(255,255,255,0.05); }
        .avatar { width: 36px; height: 36px; border-radius: 10px; background: var(--grad); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; color: #fff; }
        .admin-profile-info .profile-name { font-size: 14px; font-weight: 600; color: #fff; }
        .admin-profile-info .profile-role { font-size: 11px; color: var(--muted); }

        .main { margin-left: var(--sidebar-w); flex: 1; display: flex; flex-direction: column; min-height: 100vh; }
        .topbar { position: sticky; top: 0; z-index: 40; background: rgba(5,8,16,0.9); backdrop-filter: blur(16px); border-bottom: 1px solid var(--border); padding: 16px 36px; display: flex; align-items: center; justify-content: space-between; }
        .topbar-left h1 { font-family: 'Clash Display', sans-serif; font-size: 26px; font-weight: 700; color: #fff; margin: 0; }
        .topbar-left p { color: var(--muted); font-size: 13px; margin: 2px 0 0; }
        .topbar-right { display: flex; align-items: center; gap: 12px; }
        .topbar-btn { background: rgba(255,255,255,0.06); border: 1px solid var(--border); color: #fff; padding: 9px 18px; border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; }
        .topbar-btn.primary { background: var(--grad); border: none; }
        .notif-btn { position: relative; width: 38px; height: 38px; background: rgba(255,255,255,0.06); border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #fff; }
        .notif-dot { position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--red); border: 2px solid var(--bg); }

        .content { padding: 32px 36px; flex: 1; }
      `}</style>
    </div>
  );
}
