// src/components/PageHeader.jsx
import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ category, title, subtitle, children }) {
  return (
    <div className="border-b border-outline-variant pb-6 mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div className="space-y-1.5 max-w-3xl">
        {category && (
          <nav className="flex items-center gap-1 text-[10px] font-bold text-outline uppercase tracking-wider">
            <span>{category}</span>
            <ChevronRight size={10} className="text-outline-variant" />
            <span className="text-primary">Console</span>
          </nav>
        )}
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-on-surface">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {children && (
        <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
          {children}
        </div>
      )}
    </div>
  );
}

