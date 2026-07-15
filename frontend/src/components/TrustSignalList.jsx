// src/components/TrustSignalList.jsx
import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function TrustSignalList({ signals }) {
  if (!signals || signals.length === 0) return null;

  return (
    <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden shadow-sm h-full flex flex-col justify-between">
      <div>
        {/* Card Header */}
        <div className="bg-primary/5 px-6 py-4 border-b border-outline-variant flex justify-between items-center">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
            Trust Signals
          </span>
          <ShieldAlert size={15} className="text-primary" />
        </div>
        
        {/* Card Body */}
        <div className="p-6">
          <ul className="space-y-4">
            {signals.map((signal, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0 mt-2"></span>
                <span className="text-[13px] text-on-surface leading-relaxed font-medium">
                  {signal}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Educational Disclaimer Note */}
      <div className="p-6 pt-0">
        <div className="pt-4 border-t border-outline-variant opacity-60 italic text-on-surface-variant text-[11px] leading-relaxed">
          Note: Presence of trust signals does not negate overall risk level. Malicious actors frequently mirror legitimate structures to bypass filters.
        </div>
      </div>
    </div>
  );
}

