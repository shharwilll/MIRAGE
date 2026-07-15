// src/components/RiskBadge.jsx
import React from 'react';

export default function RiskBadge({ level }) {
  const normalizedLevel = (level || "").trim().toLowerCase();

  let styles = "bg-secondary-container/20 text-secondary border border-outline-variant";
  if (normalizedLevel === "low" || normalizedLevel === "safe") {
    styles = "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20";
  } else if (normalizedLevel === "medium" || normalizedLevel === "warning") {
    styles = "bg-amber-500/10 text-amber-600 border border-amber-500/20";
  } else if (normalizedLevel === "high" || normalizedLevel === "critical") {
    styles = "bg-error/10 text-error border border-error/20";
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${styles}`}>
      {level || "Unknown"}
    </span>
  );
}

