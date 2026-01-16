
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Shield, Layout as LayoutIcon, LogOut, Users, PlaySquare, AlertCircle } from 'lucide-react';
import { User, UserRole, UserStatus, AuthState } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import VideoPlayerView from './components/VideoPlayerView';
import AdminDashboard from './components/AdminDashboard';
import { authService } from './services/authService';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: authService.getCurrentUser(),
    token: localStorage.getItem('token')
  });

  const handleLogin = (user: User, token: string) => {
    setAuth({ user, token });
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    authService.logout();
    setAuth({ user: null, token: null });
    localStorage.removeItem('token');
  };

  // Fix: Explicitly defining ProtectedRoute props to make children optional and avoid TypeScript errors in some environments
  const ProtectedRoute = ({ children, role }: { children?: React.ReactNode; role?: UserRole }) => {
    if (!auth.user) return <Navigate to="/login" />;
    if (auth.user.status === UserStatus.BANNED) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6">
          <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
          <h1 className="text-2xl font-bold">Account Banned</h1>
          <p className="mt-2 text-slate-400">Access has been revoked due to a violation of our Terms of Service.</p>
          <button onClick={handleLogout} className="mt-6 px-6 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition">Log Out</button>
        </div>
      );
    }
    if (auth.user.status === UserStatus.PENDING) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6">
          <Shield className="w-16 h-16 text-amber-500 mb-4" />
          <h1 className="text-2xl font-bold">Approval Pending</h1>
          <p className="mt-2 text-slate-400">Your account is currently under review by an administrator.</p>
          <button onClick={handleLogout} className="mt-6 px-6 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition">Log Out</button>
        </div>
      );
    }
    if (role && auth.user.role !== role) return <Navigate to="/" />;
    return <>{children}</>;
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col unselectable bg-slate-950">
        {auth.user && (
          <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-400">
              <Shield className="w-6 h-6" />
              <span>SecureTrace</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link to="/" className="text-slate-300 hover:text-white transition flex items-center gap-1">
                <PlaySquare className="w-4 h-4" /> Library
              </Link>
              {auth.user.role === UserRole.ADMIN && (
                <Link to="/admin" className="text-slate-300 hover:text-white transition flex items-center gap-1">
                  <Users className="w-4 h-4" /> Admin
                </Link>
              )}
              <div className="h-6 w-px bg-slate-700"></div>
              <div className="text-sm text-slate-400 flex flex-col items-end">
                <span className="font-medium text-slate-200">{auth.user.email}</span>
                <span className="text-xs uppercase tracking-wider">{auth.user.role}</span>
              </div>
              <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-400 transition">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </nav>
        )}

        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/login" element={!auth.user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} />
            {/* Fix: Using explicit children prop to avoid 'Property children is missing' TypeScript errors in older/stricter environments */}
            <Route path="/" element={<ProtectedRoute children={<Dashboard />} />} />
            <Route path="/video/:id" element={<ProtectedRoute children={<VideoPlayerView user={auth.user} />} />} />
            <Route path="/admin" element={<ProtectedRoute role={UserRole.ADMIN} children={<AdminDashboard />} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="bg-slate-900 border-t border-slate-800 p-8 text-center text-slate-500 text-sm">
          <p>© 2024 SecureTrace Content Protection. Forensic watermarking enabled for all sessions.</p>
          <p className="mt-2 text-xs opacity-50">Leak detection and legal enforcement policy strictly applied.</p>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
