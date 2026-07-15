// src/components/StatCard.jsx
import React from 'react';

export default function StatCard({ title, value, subtitle, icon: Icon, color = "border-outline-variant" }) {
  return (
    <div className={`bg-surface border ${color} rounded-lg p-6 shadow-sm flex flex-col justify-between h-full hover:border-primary/50 transition-all duration-200`}>
      <div>
        <p className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-4">
          {title}
        </p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight">
            {value}
          </span>
        </div>
      </div>
      {subtitle && (
        <p className="mt-4 text-xs text-on-surface-variant leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

