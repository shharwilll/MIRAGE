// src/components/Layout.jsx
import React from 'react';
import Navbar from './Navbar';
import { Search } from 'lucide-react';

export default function Layout({ activeTab, setActiveTab, children }) {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col antialiased selection:bg-primary/20 selection:text-on-background">
      {/* Navigation Sidebar (Desktop) or Top Header (Mobile) */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Right Side Column (Shifted on Desktop) */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top Intelligence Console Header */}
        <header className="flex justify-between items-center h-16 px-6 lg:px-8 bg-surface border-b border-outline-variant sticky top-0 z-40">
          <div className="text-sm font-semibold text-primary tracking-tight">
            MIRAGE Research System
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden sm:flex items-center">
              <Search className="absolute left-3 text-on-surface-variant" size={14} />
              <input 
                className="pl-9 pr-4 py-1.5 bg-surface-container-low border border-outline-variant rounded-full text-xs focus:ring-1 focus:ring-primary focus:outline-none w-56 transition-all" 
                placeholder="Scan identifiers..." 
                type="text" 
                readOnly 
              />
            </div>
            <div className="flex items-center gap-4 text-on-surface-variant">
              <span className="px-2.5 py-0.5 rounded bg-surface-container-high text-[9px] font-bold text-secondary border border-outline-variant uppercase tracking-widest">
                Institutional Node
              </span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <div className="animate-fade-in">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-outline-variant bg-surface-container-lowest py-6 px-6 lg:px-8 text-xs text-secondary">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-bold uppercase tracking-widest text-primary">MIRAGE</span>
              <div className="flex gap-3">
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#ethics">Ethics</a>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#methodology" onClick={() => setActiveTab('methodology')}>Methodology</a>
                <a 
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer" 
                  onClick={() => alert(
                    "MIRAGE Privacy & Data Handling Policy:\n\n" +
                    "1. Local Environment Sandbox: MIRAGE operates completely within your local browser and local backend instance.\n" +
                    "2. Data Collection: No actual email scans, URL checks, user credentials, or passwords are uploaded to external servers.\n" +
                    "3. Stateless Sessions: Authentication is processed locally on your server; passwords are hashed using bcrypt, and sessions utilize stateless JWTs.\n" +
                    "4. Data Persistence: No inputs, analysis files, or credentials are saved to disk, ensuring complete privacy."
                  )}
                >
                  Privacy
                </a>
              </div>
            </div>
            <div>
              &copy; 2026 MIRAGE. Academic Mini Project.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

