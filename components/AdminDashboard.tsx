
import React, { useState } from 'react';
import { Users, ShieldCheck, UserMinus, UserPlus, Search, ShieldAlert, History } from 'lucide-react';
import { User, UserRole, UserStatus } from '../types';

const INITIAL_USERS: User[] = [
  { id: '1', email: 'admin@test.com', role: UserRole.ADMIN, status: UserStatus.APPROVED, activeSessions: 1, lastLogin: '2024-05-20 10:30' },
  { id: '2', email: 'user@test.com', role: UserRole.VIEWER, status: UserStatus.APPROVED, activeSessions: 2, lastLogin: '2024-05-21 14:15' },
  { id: '3', email: 'pending_user@corp.net', role: UserRole.VIEWER, status: UserStatus.PENDING, activeSessions: 0, lastLogin: 'Never' },
  { id: '4', email: 'leaker_detected@badactor.com', role: UserRole.VIEWER, status: UserStatus.BANNED, activeSessions: 0, lastLogin: '2024-05-18 09:00' },
];

const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [search, setSearch] = useState('');

  const updateStatus = (userId: string, status: UserStatus) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status } : u));
  };

  const filteredUsers = users.filter(u => u.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-400" />
            User Management Console
          </h1>
          <p className="text-slate-400 mt-1">Monitor access, approve new users, and revoke permissions for leaked content.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition w-full md:w-64"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Users" value={users.length} icon={<Users className="w-5 h-5 text-blue-400" />} />
        <StatCard label="Pending Approval" value={users.filter(u => u.status === UserStatus.PENDING).length} icon={<ShieldAlert className="w-5 h-5 text-amber-400" />} />
        <StatCard label="Banned (Leakers)" value={users.filter(u => u.status === UserStatus.BANNED).length} icon={<UserMinus className="w-5 h-5 text-red-400" />} />
        <StatCard label="Active Streams" value={users.reduce((acc, u) => acc + u.activeSessions, 0)} icon={<History className="w-5 h-5 text-green-400" />} />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-800/50">
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">User Details</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Active Sessions</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Last Login</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredUsers.map(user => (
              <tr key={user.id} className="hover:bg-slate-800/30 transition">
                <td className="p-4">
                  <div className="font-medium text-slate-200">{user.email}</div>
                  <div className="text-xs text-slate-500">{user.role}</div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                    user.status === UserStatus.APPROVED ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                    user.status === UserStatus.PENDING ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="p-4 text-slate-300">{user.activeSessions}</td>
                <td className="p-4 text-slate-500 text-sm">{user.lastLogin}</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {user.status === UserStatus.PENDING && (
                      <button 
                        onClick={() => updateStatus(user.id, UserStatus.APPROVED)}
                        className="p-2 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white rounded transition"
                        title="Approve"
                      >
                        <UserPlus className="w-4 h-4" />
                      </button>
                    )}
                    {user.status !== UserStatus.BANNED && (
                      <button 
                        onClick={() => updateStatus(user.id, UserStatus.BANNED)}
                        className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded transition"
                        title="Ban & Revoke"
                      >
                        <UserMinus className="w-4 h-4" />
                      </button>
                    )}
                    {user.status === UserStatus.BANNED && (
                      <button 
                        onClick={() => updateStatus(user.id, UserStatus.APPROVED)}
                        className="p-2 bg-slate-800 text-slate-400 hover:bg-indigo-600 hover:text-white rounded transition"
                        title="Reinstate"
                      >
                        <History className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
          <div className="p-12 text-center text-slate-500 italic">No users matching your search criteria.</div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon }: { label: string, value: string | number, icon: React.ReactNode }) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
    <div className="flex items-center justify-between mb-2">
      <span className="text-slate-400 text-sm font-medium">{label}</span>
      {icon}
    </div>
    <div className="text-3xl font-bold text-white">{value}</div>
  </div>
);

export default AdminDashboard;
