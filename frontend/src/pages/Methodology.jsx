// src/pages/Methodology.jsx
import React from 'react';
import PageHeader from '../components/PageHeader';
import { BookOpen, Shield, Code, Cpu, Target, HelpCircle, GraduationCap, Compass } from 'lucide-react';

export default function Methodology() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto font-sans">
      <PageHeader 
        category="DOCUMENTATION"
        title="Methodology and Project Approach" 
        subtitle="MIRAGE uses controlled simulation, rule-based detection, and guided feedback to support phishing awareness and digital trust education."
      />

      {/* 1. Problem Context */}
      <section className="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 space-y-3 shadow-sm">
        <h2 className="text-sm font-bold text-on-surface uppercase tracking-widest flex items-center gap-2 border-b border-outline-variant pb-2">
          <BookOpen className="text-primary" size={16} /> 1. Problem Context
        </h2>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Phishing attacks manipulate trust through fake emails, suspicious links, urgency, and impersonation. Many users fail to identify these signals because the messages appear familiar or time-sensitive.
        </p>
      </section>

      {/* 2. Project Objective */}
      <section className="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 space-y-3 shadow-sm">
        <h2 className="text-sm font-bold text-on-surface uppercase tracking-widest flex items-center gap-2 border-b border-outline-variant pb-2">
          <Target className="text-primary" size={16} /> 2. Project Objective
        </h2>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          To build an ethical cybersecurity awareness system that analyzes suspicious emails and URLs, simulates phishing decisions safely, and explains risk through clear feedback.
        </p>
      </section>

      {/* 3. Ethical Boundaries */}
      <section className="bg-error-container/10 border border-error/25 rounded-lg p-6 md:p-8 space-y-3 shadow-sm animate-fade-in">
        <h2 className="text-sm font-bold text-error uppercase tracking-widest flex items-center gap-2 border-b border-error/20 pb-2">
          <Shield className="text-error" size={16} /> 3. Ethical Boundaries
        </h2>
        <ul className="space-y-2 text-xs text-on-surface-variant list-disc pl-5 leading-relaxed">
          <li>No real phishing emails are sent.</li>
          <li>No passwords or credentials are collected.</li>
          <li>No real users or organizations are targeted.</li>
          <li>All data is dummy and educational.</li>
          <li>The project is defensive and awareness-focused.</li>
        </ul>
      </section>

      {/* 4. Detection Method */}
      <section className="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 space-y-3 shadow-sm">
        <h2 className="text-sm font-bold text-on-surface uppercase tracking-widest flex items-center gap-2 border-b border-outline-variant pb-2">
          <Cpu className="text-primary" size={16} /> 4. Detection Method
        </h2>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          MIRAGE uses explainable rule-based analysis instead of black-box prediction. It checks sender details, message language, URL structure, link patterns, suspicious keywords, and attachment indicators.
        </p>
      </section>

      {/* 5. Risk Scoring Model */}
      <section className="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 space-y-4 shadow-sm">
        <h2 className="text-sm font-bold text-on-surface uppercase tracking-widest flex items-center gap-2 border-b border-outline-variant pb-2">
          <GraduationCap className="text-primary" size={16} /> 5. Risk Scoring Model
        </h2>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Each detected red flag adds weighted risk points. The final score is capped at 100 and mapped into Low, Medium, High, or Critical risk levels.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
          <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded text-center">
            <div className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider">Low Risk</div>
            <div className="text-xs font-bold text-on-surface mt-1">0 - 24</div>
          </div>
          <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded text-center">
            <div className="text-[9px] font-bold text-amber-600 uppercase tracking-wider">Medium Risk</div>
            <div className="text-xs font-bold text-on-surface mt-1">25 - 49</div>
          </div>
          <div className="p-3 bg-red-500/5 border border-red-500/20 rounded text-center">
            <div className="text-[9px] font-bold text-error uppercase tracking-wider">High Risk</div>
            <div className="text-xs font-bold text-on-surface mt-1">50 - 74</div>
          </div>
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded text-center">
            <div className="text-[9px] font-bold text-error uppercase tracking-wider">Critical Risk</div>
            <div className="text-xs font-bold text-on-surface mt-1">75 - 100</div>
          </div>
        </div>
      </section>

      {/* 6. Simulation Design */}
      <section className="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 space-y-3 shadow-sm">
        <h2 className="text-sm font-bold text-on-surface uppercase tracking-widest flex items-center gap-2 border-b border-outline-variant pb-2">
          <HelpCircle className="text-primary" size={16} /> 6. Simulation Design
        </h2>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Users are shown controlled mock scenarios and asked to choose a response. The system then provides a score, identifies missed red flags, shows the safer action, and gives a learning tip.
        </p>
      </section>

      {/* 7. Tools and Technologies */}
      <section className="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 space-y-4 shadow-sm">
        <h2 className="text-sm font-bold text-on-surface uppercase tracking-widest flex items-center gap-2 border-b border-outline-variant pb-2">
          <Code className="text-primary" size={16} /> 7. Tools and Technologies
        </h2>
        <div className="overflow-x-auto rounded border border-outline-variant bg-surface-container-low shadow-sm">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-outline-variant text-on-surface-variant bg-surface-container-low font-mono">
                <th className="p-3 font-bold uppercase tracking-widest text-[9.5px]">Resource</th>
                <th className="p-3 font-bold uppercase tracking-widest text-[9.5px]">Tech Stack</th>
                <th className="p-3 font-bold uppercase tracking-widest text-[9.5px]">Scope details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60 text-on-surface font-sans">
              <tr>
                <td className="p-3 font-bold text-on-surface">Frontend</td>
                <td className="p-3 font-semibold text-primary">React and Tailwind CSS</td>
                <td className="p-3 text-on-surface-variant">Component structures, state indicators, and client layouts.</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-on-surface">Backend</td>
                <td className="p-3 font-semibold text-primary">Python FastAPI</td>
                <td className="p-3 text-on-surface-variant">Asynchronous routing handlers, Pydantic schemas, and JWT auth middleware.</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-on-surface">Testing</td>
                <td className="p-3 font-semibold text-primary">Pytest</td>
                <td className="p-3 text-on-surface-variant">API endpoints tests, email analyzer verification, and simulation grading tests.</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-on-surface">Data</td>
                <td className="p-3 font-semibold text-primary">Dummy educational email and URL samples</td>
                <td className="p-3 text-on-surface-variant">Pre-compiled list of threat models and indicator marks.</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-on-surface">Documentation</td>
                <td className="p-3 font-semibold text-primary">Internship report, testing report, screenshots, and weekly task records</td>
                <td className="p-3 text-on-surface-variant">Complete documentation registry supporting project evaluation.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. Future Scope */}
      <section className="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 space-y-3 shadow-sm">
        <h2 className="text-sm font-bold text-on-surface uppercase tracking-widest flex items-center gap-2 border-b border-outline-variant pb-2">
          <Compass className="text-primary" size={16} /> 8. Future Scope
        </h2>
        <ul className="space-y-2 text-xs text-on-surface-variant list-disc pl-5 leading-relaxed">
          <li>Browser extension prototype</li>
          <li>ML-assisted phishing classification</li>
          <li>Organization-level awareness dashboard</li>
          <li>Real-time email plugin for defensive scanning</li>
          <li>Expanded multilingual awareness scenarios</li>
        </ul>
      </section>
    </div>
  );
}
