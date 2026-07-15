// src/components/ResultCard.jsx
import React from 'react';
import ScoreMeter from './ScoreMeter';
import RedFlagList from './RedFlagList';
import TrustSignalList from './TrustSignalList';
import { AlertCircle, ShieldAlert, ShieldCheck, HelpCircle } from 'lucide-react';

export default function ResultCard({ result }) {
  if (!result) return null;

  const { risk_score, risk_level, red_flags, trust_signals, explanation, recommended_action } = result;
  
  const isRisky = risk_score >= 50;

  return (
    <div className="grid grid-cols-12 gap-6 items-start">
      {/* 1. Risk Gauge & Score Card */}
      <div className="col-span-12 lg:col-span-4 bg-surface border border-outline-variant p-8 flex flex-col items-center justify-center text-center rounded-xl shadow-sm h-full">
        <ScoreMeter score={risk_score} />
        <div className="mt-4 text-center">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-1">
            Calculated Risk Tier
          </span>
          <span className={`text-xs font-bold uppercase tracking-wider ${
            isRisky ? 'text-error' : risk_score >= 25 ? 'text-amber-600' : 'text-emerald-600'
          }`}>
            {risk_level} Risk Detected
          </span>
        </div>
      </div>

      {/* 2. Heuristics & Analysis Summary Panel */}
      <div className="col-span-12 lg:col-span-8 bg-surface border border-outline-variant p-8 rounded-xl shadow-sm">
        <div className="border-b border-outline-variant pb-4 mb-6">
          <h3 className="text-lg font-bold text-on-surface">
            Quantitative Analysis Summary
          </h3>
        </div>
        
        <div className="text-on-surface-variant text-[14px] leading-relaxed space-y-4">
          <p>{explanation}</p>
          <p className="text-[12.5px] opacity-80">
            The MIRAGE analytical engines scanned semantic structures, header authenticity records, and related hyperlinks to compile this risk rating.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant">
          <h4 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">
            RECOMMENDED ACTION PLAN
          </h4>
          
          <div className="space-y-3">
            {/* Main Dynamic Action Alert */}
            <div className={`flex items-start gap-4 p-4 border rounded ${
              isRisky 
                ? 'bg-error-container/10 border-error/20 text-error' 
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600'
            }`}>
              {isRisky ? (
                <ShieldAlert className="shrink-0 mt-0.5" size={16} />
              ) : (
                <ShieldCheck className="shrink-0 mt-0.5" size={16} />
              )}
              <div>
                <p className="text-xs font-bold uppercase tracking-wide mb-0.5">Primary Directive</p>
                <p className="text-[13px] font-medium text-on-surface">{recommended_action}</p>
              </div>
            </div>

            {/* Static Educational Checklist */}
            <div className="flex items-start gap-4 p-4 bg-surface-container-low border border-outline-variant rounded">
              <HelpCircle className="text-secondary shrink-0 mt-0.5" size={16} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide mb-0.5 text-secondary">Defense Rule</p>
                <p className="text-[13px] text-on-surface-variant">
                  Verify requests through official academic channels; do not log in using links embedded in untrusted emails.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Red Flags & Trust Signals (Dual Row Panel) */}
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <RedFlagList flags={red_flags} />
        <TrustSignalList signals={trust_signals} />
      </div>
    </div>
  );
}

