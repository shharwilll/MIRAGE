// src/components/RedFlagList.jsx
import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function RedFlagList({ flags }) {
  if (!flags || flags.length === 0) return null;

  return (
    <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden shadow-sm h-full">
      {/* Card Header */}
      <div className="bg-error/5 px-6 py-4 border-b border-outline-variant flex justify-between items-center">
        <span className="text-[10px] font-bold text-error uppercase tracking-widest">
          Detected Red Flags
        </span>
        <AlertTriangle size={15} className="text-error" />
      </div>
      
      {/* Card Body */}
      <div className="p-6">
        <ul className="space-y-4">
          {flags.map((flag, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-error rounded-full shrink-0 mt-2"></span>
              <span className="text-[13px] text-on-surface leading-relaxed font-medium">
                {flag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

