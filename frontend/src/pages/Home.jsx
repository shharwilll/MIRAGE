// src/pages/Home.jsx
import React from 'react';
import { Mail, Link as LinkIcon, FlaskConical, BarChart3, Info, Shield, HelpCircle, Award, BookOpen } from 'lucide-react';

export default function Home({ setActiveTab }) {
  const features = [
    {
      id: 'email-analyzer',
      title: 'Email Risk Analyzer',
      desc: 'Heuristic dissection of institutional communication to identify structural and linguistic deception markers.',
      icon: Mail
    },
    {
      id: 'url-analyzer',
      title: 'URL Trust Analyzer',
      desc: 'Dynamic domain vetting against proprietary reputation databases and forensic redirects analysis.',
      icon: LinkIcon
    },
    {
      id: 'simulation-lab',
      title: 'Controlled Simulation Lab',
      desc: 'Generate safe, isolated environments for researchers to study phishing vectors and interaction behaviors.',
      icon: FlaskConical
    },
    {
      id: 'dashboard',
      title: 'Awareness Dashboard',
      desc: 'Aggregate institutional vulnerability metrics into high-level strategic summaries for executive decisioning.',
      icon: BarChart3
    }
  ];

  return (
    <div className="space-y-12 font-sans">
      {/* Hero Section */}
      <section className="py-8">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <p className="text-[10px] font-bold text-primary-container uppercase tracking-widest">
            Project Overview
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight">
            MIRAGE
          </h1>
          <p className="text-sm md:text-md text-on-surface-variant font-medium italic">
            A Controlled Phishing Simulation and Digital Trust Risk Analysis System
          </p>
          <div className="h-0.5 w-16 bg-primary mx-auto my-4"></div>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            An ethical cybersecurity awareness platform designed to analyze suspicious emails, evaluate risky URLs, simulate phishing decision-making safely, and guide users through explainable feedback.
          </p>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="text-[10px] font-bold text-secondary uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Risk Analysis Modules
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="bg-surface border border-outline-variant rounded-lg p-6 shadow-sm flex flex-col justify-between h-full hover:border-primary cursor-pointer transition-all duration-150"
              >
                <div>
                  <div className="w-10 h-10 bg-surface-container flex items-center justify-center rounded mb-4 text-primary shrink-0 border border-outline-variant">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-on-surface mb-2">{item.title}</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <button className="mt-4 text-primary font-bold text-[11px] flex items-center gap-1 uppercase tracking-wider hover:opacity-85">
                  Access Module &rarr;
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Student detail card & Academic contextual bio */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-surface-container-low border-l-4 border-primary rounded-r-lg p-6 border border-outline-variant border-l-primary flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4 text-primary">
            <Award size={16} />
            <h3 className="text-sm font-bold uppercase tracking-wider">Student Detail Card</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs text-on-surface">
            <div>
              <p className="text-[9px] text-on-surface-variant uppercase tracking-wider mb-0.5">Developed by</p>
              <p className="font-bold">Sharwil Bhujbal</p>
            </div>
            <div>
              <p className="text-[9px] text-on-surface-variant uppercase tracking-wider mb-0.5">Academic Details</p>
              <p className="font-bold">Third Year, School of Computing</p>
            </div>
            <div>
              <p className="text-[9px] text-on-surface-variant uppercase tracking-wider mb-0.5">Institution</p>
              <p className="font-bold">MIT ADT University</p>
            </div>
            <div>
              <p className="text-[9px] text-on-surface-variant uppercase tracking-wider mb-0.5">Project Context</p>
              <p className="font-bold">Training + Mini Project Summer Internship 2026</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-lg p-6 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <BookOpen size={160} />
          </div>
          <div className="text-primary/40 text-center space-y-2">
            <BookOpen size={48} className="mx-auto" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">Academic Sandbox</p>
          </div>
        </div>
      </section>

      {/* How MIRAGE Works */}
      <section className="bg-surface border border-outline-variant rounded-lg p-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h2 className="text-lg font-bold text-on-surface">How MIRAGE Works</h2>
          <p className="text-xs text-on-surface-variant">A structured methodological approach to risk verification.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {[
            { step: 1, title: "Input", desc: "Submission of email content or URL identifiers for forensic inspection." },
            { step: 2, title: "Analyze", desc: "Linguistic and structural dissection using established heuristic rules." },
            { step: 3, title: "Score", desc: "Calculating trust probability metrics based on weighted risk vectors." },
            { step: 4, title: "Educate", desc: "Providing explainable feedback to improve human-centric threat detection." }
          ].map((item) => (
            <div key={item.step} className="flex flex-col items-center text-center space-y-3 relative z-10">
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs shadow-sm">
                {item.step}
              </div>
              <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider">{item.title}</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hard Ethical Safety Callout */}
      <section className="bg-error-container/10 border border-error/25 rounded-lg p-5 flex gap-4 items-start shadow-sm">
        <div className="p-2 bg-surface-container border border-error/30 rounded text-error shrink-0 mt-0.5">
          <Info size={16} />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-[10px] font-bold text-error uppercase tracking-widest">Ethical Use Compliance & Safety Restraints</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            MIRAGE is an awareness-only defensive training workspace. All mailboxes, alerts, links, and databases are strictly simulated locally. The application is completely isolated: <strong>no SMTP servers are accessed</strong>, <strong>no credentials are harvested</strong>, and <strong>no real organization is targeted</strong>. Fictional examples are utilized to demonstrate safety boundaries.
          </p>
        </div>
      </section>

      {/* Credibility Strip */}
      <section className="border border-outline-variant rounded bg-surface-container-high px-6 py-4 flex flex-wrap justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Backend Status:</span>
          <span className="text-[10px] font-extrabold text-emerald-700 uppercase">FASTAPI ACTIVE</span>
        </div>
        <div className="flex items-center gap-4 border-l border-outline-variant pl-4">
          <div className="flex flex-col">
            <span className="text-[9px] text-on-surface-variant uppercase">Detection Heuristics</span>
            <span className="text-xs font-bold text-on-surface">Rule-based &amp; Explainable</span>
          </div>
        </div>
        <div className="flex items-center gap-4 border-l border-[#c0c8cb]/60 pl-4">
          <div className="flex flex-col">
            <span className="text-[9px] text-on-surface-variant uppercase">Simulated Dataset</span>
            <span className="text-xs font-bold text-on-surface">Controlled Dummy Samples</span>
          </div>
        </div>
        <div className="flex items-center gap-4 border-l border-[#c0c8cb]/60 pl-4">
          <div className="flex flex-col">
            <span className="text-[9px] text-on-surface-variant uppercase">Credential Protection</span>
            <span className="text-xs font-bold text-on-surface">No Real Input Captured</span>
          </div>
        </div>
        <div className="ml-auto">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Research Protocol 2026</span>
        </div>
      </section>
    </div>
  );
}

