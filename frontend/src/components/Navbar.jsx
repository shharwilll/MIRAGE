// src/components/Navbar.jsx
import React from 'react';
import { Shield, Mail, Link as LinkIcon, FlaskConical, BarChart3, BookOpen, LogOut, User } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function Navbar({ activeTab, setActiveTab }) {
  const { logout } = useAuth();

  const navItems = [
    { id: 'home', label: 'Home', icon: Shield },
    { id: 'email-analyzer', label: 'Email Analyzer', icon: Mail },
    { id: 'url-analyzer', label: 'URL Analyzer', icon: LinkIcon },
    { id: 'simulation-lab', label: 'Simulation Lab', icon: FlaskConical },
    { id: 'dashboard', label: 'Awareness Dashboard', icon: BarChart3 },
    { id: 'methodology', label: 'Methodology', icon: BookOpen },
  ];

  return (
    <>
      {/* Mobile Top Navbar (Hidden on Desktop) */}
      <header className="lg:hidden w-full bg-surface border-b border-outline-variant px-4 py-3 sticky top-0 z-50 flex items-center justify-between">
        <h1 className="text-lg font-bold text-primary tracking-tight">MIRAGE</h1>
        <div className="flex items-center gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={item.label}
                className={`p-2 rounded transition-all ${
                  isActive 
                    ? 'bg-primary-container/10 text-primary border border-primary/20' 
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <Icon size={16} />
              </button>
            );
          })}
          <button
            onClick={logout}
            title="Logout"
            className="p-2 text-error hover:bg-error-container/20 rounded transition-all border border-transparent"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* Desktop Sidebar Navigation (Hidden on Mobile) */}
      <aside className="hidden lg:flex h-screen w-64 fixed left-0 top-0 border-r border-outline-variant bg-surface flex-col py-6 px-4 z-50">
        {/* Brand/System Title */}
        <div className="mb-10 px-2 cursor-pointer select-none" onClick={() => setActiveTab('home')}>
          <h1 className="text-2xl font-bold text-primary tracking-tight">MIRAGE</h1>
          <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">
            Cybersecurity Research
          </p>
        </div>

        {/* Navigation Items */}
        <nav className="flex-grow space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded transition-all duration-150 text-left font-medium text-[13.5px] ${
                  isActive 
                    ? 'text-primary font-semibold border-r-2 border-primary bg-surface-container-low' 
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
              >
                <Icon size={16} className={isActive ? "text-primary" : "text-on-surface-variant"} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Developer Profile Block */}
        <div className="mt-auto pt-6 border-t border-outline-variant">
          <div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant">
            <p className="text-[9.5px] font-bold tracking-widest text-on-surface-variant mb-3 uppercase">
              Developer Profile
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary font-bold text-xs shrink-0">
                SB
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-on-surface truncate">Sharwil Bhujbal</p>
                <p className="text-[9px] text-on-surface-variant truncate uppercase">
                  Third Year Student
                </p>
              </div>
            </div>
          </div>
          
          {/* Logout Trigger */}
          <button
            onClick={logout}
            className="w-full mt-4 flex items-center justify-center gap-2 py-2 border border-outline-variant hover:bg-error-container/10 hover:text-error hover:border-error/20 text-on-surface-variant rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-150"
          >
            <LogOut size={13} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

