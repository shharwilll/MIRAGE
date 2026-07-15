// src/components/ScoreMeter.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ScoreMeter({ score }) {
  const cleanScore = Math.min(100, Math.max(0, score));
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (cleanScore / 100) * circumference;
  
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = cleanScore;
    if (start === end) {
      setDisplayScore(end);
      return;
    }
    const duration = 0.6;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayScore(end);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [score, cleanScore]);

  let strokeColor = "#10B981"; // Low / Safe
  let textColorClass = "text-emerald-600";
  let tierText = "LOW RISK";
  let badgeClass = "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";

  if (score >= 50) {
    strokeColor = "#ba1a1a"; // High / Critical
    textColorClass = "text-error";
    tierText = "CRITICAL";
    badgeClass = "bg-error/10 text-error border-error/20";
  } else if (score >= 25) {
    strokeColor = "#F59E0B"; // Medium / Warning
    textColorClass = "text-amber-600";
    tierText = "MEDIUM RISK";
    badgeClass = "bg-amber-500/10 text-amber-600 border-amber-500/20";
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-surface border border-outline-variant rounded-xl w-full max-w-[240px] shadow-sm relative overflow-hidden">
      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-6">
        Aggregate Risk Factor
      </span>
      
      <div className="relative w-40 h-40 flex items-center justify-center mb-6">
        <svg className="w-full h-full transform -rotate-90">
          {/* Base track */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke="#f1f0ec"
            strokeWidth="6"
          />
          {/* Progress circle */}
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke={strokeColor}
            strokeWidth="10"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: targetOffset }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              strokeDasharray: circumference,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-5xl font-extrabold tracking-tighter text-on-surface`}>
            {displayScore}
          </span>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest -mt-1">
            / 100
          </span>
        </div>
      </div>

      <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${badgeClass} flex items-center gap-1.5`}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: strokeColor }}></span>
        {tierText}
      </div>
    </div>
  );
}

