// src/pages/SecureLogin.jsx
import React, { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { Shield, KeyRound, Mail, AlertTriangle, CheckCircle, Info, Server } from 'lucide-react';

export default function SecureLogin() {
  const { login, error: authError } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [serverOffline, setServerOffline] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setValidationError('');
    setServerOffline(false);

    if (!email.trim() || !password.trim()) {
      setValidationError("Please fill out both the email and password fields.");
      return;
    }

    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      console.error("Login failed:", err);
      if (err.message && err.message.toLowerCase().includes("failed to fetch")) {
        setServerOffline(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmail('sharwil@mirage.local');
    setPassword('Mirage@2026');
    setValidationError('');
    setServerOffline(false);
    setLoading(true);

    try {
      await login('sharwil@mirage.local', 'Mirage@2026');
    } catch (err) {
      console.error("Demo Login failed:", err);
      if (err.message && err.message.toLowerCase().includes("failed to fetch")) {
        setServerOffline(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex items-center justify-center p-4 md:p-8 font-sans">
      {/* Main Container: Fixed-Width Editorial Grid */}
      <main className="w-full max-w-[1100px] grid grid-cols-1 md:grid-cols-12 gap-0 border border-outline-variant bg-surface overflow-hidden shadow-sm rounded-lg">
        
        {/* Left Side: Editorial Context & Student Bio */}
        <section className="md:col-span-5 bg-surface-container-low p-8 md:p-12 flex flex-col justify-between border-r border-outline-variant relative overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 opacity-[0.03] pointer-events-none translate-x-1/4 -translate-y-1/4">
            <Shield size={240} className="text-primary" />
          </div>
          
          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary flex items-center justify-center rounded">
                <Shield className="text-on-primary" size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-primary tracking-tight">MIRAGE</h2>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Research System</p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-xl lg:text-2xl font-bold text-on-surface leading-snug">
                MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System.
              </h1>
              
              {/* System Chip tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "Ethical simulation",
                  "Dummy data only",
                  "Explainable scoring",
                  "No credential collection"
                ].map((chip) => (
                  <span 
                    key={chip} 
                    className="px-3 py-1 bg-surface-container-highest border border-outline-variant rounded-full text-[10px] font-bold text-on-surface-variant flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    <CheckCircle size={10} className="text-primary" /> 
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Student Bio details */}
          <div className="mt-16 relative z-10">
            <div className="pt-8 border-t border-outline-variant">
              <p className="text-[10px] font-bold text-on-surface-variant mb-1.5 uppercase tracking-wider">Developed by</p>
              <p className="text-sm font-bold text-on-surface">Sharwil Bhujbal</p>
              <p className="text-xs text-on-surface-variant">Third Year Student, School of Computing</p>
              <p className="text-xs text-on-surface-variant">MIT ADT University</p>
            </div>
          </div>
        </section>

        {/* Right Side: Interaction / Sign In Form */}
        <section className="md:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-surface">
          <div className="max-w-[420px] mx-auto w-full space-y-8">
            <header className="text-center md:text-left space-y-2">
              <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">Sign in to MIRAGE</h2>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Access the controlled phishing simulation and digital trust analysis dashboard.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Form validation errors */}
              {(validationError || authError || serverOffline) && (
                <div className="bg-error-container/10 border border-error/20 text-error p-4 rounded text-xs flex gap-2.5 items-start">
                  <AlertTriangle className="shrink-0 mt-0.5" size={14} />
                  <div>
                    {serverOffline ? (
                      <span><strong>Backend Offline:</strong> The FastAPI server could not be reached. Confirm it is running at `127.0.0.1:8000`.</span>
                    ) : (
                      <span>{validationError || authError}</span>
                    )}
                  </div>
                </div>
              )}

              {/* Email ID Field */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider" htmlFor="email">
                  Email or Student ID
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3 text-on-surface-variant" size={14} />
                  <input 
                    type="text" 
                    id="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sharwil@mirage.local" 
                    disabled={loading}
                    className="w-full pl-9 pr-4 py-2.5 bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-200 text-xs text-on-surface rounded"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider" htmlFor="password">
                    Password
                  </label>
                  <a className="text-[10px] font-bold text-primary hover:underline" href="#forgot">
                    Forgot Access?
                  </a>
                </div>
                <div className="relative flex items-center">
                  <KeyRound className="absolute left-3 text-on-surface-variant" size={14} />
                  <input 
                    type="password" 
                    id="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••" 
                    disabled={loading}
                    className="w-full pl-9 pr-4 py-2.5 bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-200 text-xs text-on-surface rounded"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 flex flex-col gap-3">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-on-primary py-3 px-6 text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 rounded disabled:opacity-50"
                >
                  {loading ? "Authenticating..." : "Sign In"}
                </button>
                <div className="relative py-1.5 flex items-center">
                  <div className="flex-grow border-t border-outline-variant"></div>
                  <span className="flex-shrink mx-4 text-[9px] font-bold text-on-surface-variant uppercase tracking-wider opacity-60">OR</span>
                  <div className="flex-grow border-t border-outline-variant"></div>
                </div>
                <button 
                  type="button"
                  onClick={handleDemoLogin}
                  disabled={loading}
                  className="w-full bg-transparent border border-outline text-on-surface-variant py-3 px-6 text-[10px] font-bold uppercase tracking-widest hover:bg-surface-container-low transition-all flex items-center justify-center gap-2 rounded disabled:opacity-50"
                >
                  Continue as Demo User
                </button>
              </div>
            </form>

            {/* Helper Evaluation Box & Security Note */}
            <div className="space-y-4 pt-4 border-t border-outline-variant">
              <div className="p-4 bg-surface-container-low border border-outline-variant border-l-4 border-l-amber-500 rounded">
                <div className="flex gap-2.5 items-start">
                  <Info className="text-amber-600 shrink-0 mt-0.5" size={14} />
                  <div>
                    <p className="text-[10px] font-bold text-on-surface uppercase tracking-wider mb-0.5">Security Note</p>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      MIRAGE uses controlled educational data only. No real credentials are collected for phishing simulation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Demo credentials info block */}
              <div className="p-4 bg-surface-container-low border border-outline-variant rounded space-y-1.5">
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-secondary uppercase tracking-widest">
                  <Server size={12} className="text-primary" /> Evaluation Credentials
                </div>
                <div className="font-mono text-[10px] text-on-surface-variant flex flex-col sm:flex-row sm:justify-between gap-1">
                  <div>Email: <span className="text-on-surface font-semibold">sharwil@mirage.local</span></div>
                  <div>Password: <span className="text-on-surface font-semibold">Mirage@2026</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

