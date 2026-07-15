// src/components/SimulationCard.jsx
import React from 'react';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';

export default function SimulationCard({ sender, subject, snippet, isSelected, score, onClick }) {
  const senderInitial = (sender || "P")[0].toUpperCase();
  
  let statusIcon = <Mail className="text-on-surface-variant/40" size={13} />;
  if (score === 100) {
    statusIcon = <CheckCircle className="text-emerald-600" size={13} />;
  } else if (score === 0) {
    statusIcon = <AlertCircle className="text-error" size={13} />;
  }

  let borderStyles = isSelected 
    ? "border-primary bg-surface-container-low font-medium" 
    : "border-outline-variant hover:bg-surface-container-low";

  return (
    <div 
      onClick={onClick}
      className={`p-4 border rounded cursor-pointer transition-all duration-150 flex gap-3.5 items-center select-none ${borderStyles}`}
    >
      {/* Avatar Badge */}
      <div className={`w-8.5 h-8.5 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
        isSelected 
          ? 'bg-primary text-on-primary' 
          : 'bg-surface-container border border-outline-variant text-on-surface-variant'
      }`}>
        {senderInitial}
      </div>

      {/* Text details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-secondary uppercase tracking-wider truncate">{sender}</span>
          <span className="shrink-0">{statusIcon}</span>
        </div>
        <h4 className="text-xs font-bold text-on-surface truncate mt-0.5">{subject}</h4>
        <p className="text-[10.5px] text-on-surface-variant truncate mt-0.5">{snippet}</p>
      </div>
    </div>
  );
}

