// src/components/LoadingState.jsx
import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingState({ message = "Scanning intelligence vectors..." }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-surface border border-outline-variant rounded-xl shadow-sm space-y-5">
      <div className="relative flex items-center justify-center">
        {/* Double-ring rotating loader */}
        <div className="w-14 h-14 rounded-full border-2 border-transparent border-t-primary border-b-primary-fixed-dim animate-spin" />
        <div className="absolute text-primary">
          <Loader2 className="animate-pulse" size={18} />
        </div>
      </div>
      <p className="text-xs font-bold tracking-widest uppercase text-primary animate-pulse">
        {message}
      </p>
    </div>
  );
}

