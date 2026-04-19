'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { Search, Filter, UserPlus, Eye, Edit2, ShieldAlert } from 'lucide-react';
import { UsersIcon } from '@/components/ThemedLoader';

export default function UsersAdmin() {
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    const { data, count } = await supabase
      .from('profiles')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false });
    
    setUsers(data || []);
    setTotalCount(count || 0);
    setIsLoading(false);
  };

  const deleteUser = async (id: string) => {
    if (confirm('Are you sure you want to delete this hero? Their associated data will be removed.')) {
      const { error } = await supabase.from('profiles').delete().eq('id', id);
      if (!error) fetchUsers();
    }
  };

  if (isLoading) return <div className="admin-loading"><UsersIcon className="animate-spin" size={40} color="var(--cyan)" /></div>;

  return (
    <div className="admin-users">
      <div className="card glass-card">
        <div className="table-toolbar">
          <div className="search-wrap">
            <Search size={18} className="search-icon" />
            <input className="search-inp" placeholder="Search heroic recruits by name or id…" />
          </div>
          <div className="filter-group">
            <div className="tool-btn"><Filter size={16} /> Filters</div>
            <button className="btn btn-grad btn-sm"><UserPlus size={16} /> Add Hero</button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Hero Profile</th>
                <th>Access Level</th>
                <th>Status</th>
                <th>Mission Start</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i}>
                  <td>
                    <div className="hero-cell">
                      <div className="hero-avatar">{u.full_name?.substring(0,2) || 'DH'}</div>
                      <div className="hero-info">
                        <div className="hero-name">{u.full_name || 'Anonymous Hero'}</div>
                        <div className="hero-uid">#{u.id?.substring(0,8)}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`role-tag ${u.role}`}>
                      {u.role?.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${u.subscription_status || 'inactive'}`}>
                      {u.subscription_status || 'Inactive'}
                    </span>
                  </td>
                  <td className="muted-cell">{new Date(u.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className="actions-cell">
                      <button className="icon-btn" title="View"><Eye size={16} /></button>
                      <button className="icon-btn" title="Edit"><Edit2 size={16} /></button>
                      <button onClick={() => deleteUser(u.id)} className="icon-btn red" title="Revoke"><ShieldAlert size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Showing {users.length} of {totalCount} total heroes</span>
          <div className="pagination">
            <button className="pg-btn disabled">Previous</button>
            <button className="pg-btn active">1</button>
            <button className="pg-btn">Next</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .admin-users { animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .glass-card { background: var(--card); border: 1px solid var(--border); border-radius: 24px; overflow: hidden; }

        .table-toolbar {
          padding: 24px; border-bottom: 1px solid var(--border);
          display: flex; justify-content: space-between; align-items: center; gap: 20px;
        }
        .search-wrap { flex: 1; position: relative; max-width: 400px; }
        .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--muted); }
        .search-inp {
          width: 100%; background: rgba(5,8,16,0.5); border: 1px solid var(--border);
          border-radius: 12px; padding: 10px 10px 10px 42px; color: #fff; outline: none; transition: 0.2s;
        }
        .search-inp:focus { border-color: var(--cyan); }

        .filter-group { display: flex; gap: 12px; align-items: center; }
        .tool-btn { 
          display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 13px; font-weight: 700;
          padding: 10px 16px; border-radius: 10px; border: 1px solid var(--border); cursor: pointer; transition: 0.2s;
        }
        .tool-btn:hover { background: rgba(255,255,255,0.03); color: #fff; }

        .table-responsive { width: 100%; overflow-x: auto; }
        .admin-table { width: 100%; border-collapse: collapse; min-width: 800px; }
        .admin-table th { text-align: left; padding: 16px 24px; font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; background: rgba(255,255,255,0.02); }
        .admin-table td { padding: 16px 24px; border-bottom: 1px solid var(--border); font-size: 14px; }
        
        .hero-cell { display: flex; align-items: center; gap: 14px; }
        .hero-avatar { width: 38px; height: 38px; background: var(--grad); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; color: #fff; }
        .hero-name { font-weight: 700; color: #fff; margin-bottom: 2px; }
        .hero-uid { font-size: 10px; font-family: monospace; color: var(--muted); }

        .role-tag { font-size: 10px; font-weight: 900; padding: 3px 8px; border-radius: 6px; letter-spacing: 0.5px; }
        .role-tag.admin { background: var(--purple-dim); color: var(--purple2); border: 1px solid rgba(168,85,247,0.2); }
        .role-tag.subscriber { background: var(--cyan-dim); color: var(--cyan); border: 1px solid rgba(0,229,255,0.2); }

        .badge { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 100px; text-transform: uppercase; }
        .badge.active { color: #00ff94; background: rgba(0,255,148,0.1); }
        .badge.inactive { color: #ff4d4d; background: rgba(255,77,77,0.1); }

        .actions-cell { display: flex; gap: 8px; justify-content: flex-end; }
        .icon-btn { width: 32px; height: 32px; border-radius: 8px; border: 1px solid var(--border); background: rgba(255,255,255,0.02); color: var(--muted); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
        .icon-btn:hover { color: #fff; border-color: rgba(255,255,255,0.2); }
        .icon-btn.red:hover { color: #ff4d4d; border-color: rgba(255,77,77,0.2); }

        .table-footer { padding: 20px 24px; display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: var(--muted); }
        .pagination { display: flex; gap: 6px; }
        .pg-btn { padding: 6px 14px; border-radius: 8px; border: 1px solid var(--border); background: none; color: #fff; cursor: pointer; transition: 0.2s; }
        .pg-btn.active { background: var(--cyan-dim); border-color: var(--cyan); color: var(--cyan); }
        .pg-btn.disabled { opacity: 0.3; cursor: not-allowed; }

        .admin-loading { height: 60vh; display: flex; align-items: center; justify-content: center; }

        .btn-grad { background: var(--grad); color: #fff; border: none; font-family: inherit; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 8px; }
        .btn-sm { font-size: 13px; padding: 10px 18px; border-radius: 10px; }

        .text-right { text-align: right !important; }
        .muted-cell { color: var(--muted); font-size: 13px; }
      `}</style>
    </div>
  );
}
