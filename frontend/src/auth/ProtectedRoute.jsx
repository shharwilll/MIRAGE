// src/auth/ProtectedRoute.jsx
import React from 'react';
import { useAuth } from './AuthContext';
import SecureLogin from '../pages/SecureLogin';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin"></div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Securing Session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <SecureLogin />;
  }

  return children;
}
