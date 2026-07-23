import React from 'react';
import { Difficulty } from '../../types';

interface BadgeProps {
  type?: 'difficulty' | 'category' | 'company' | 'language' | 'custom';
  text: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ type = 'custom', text, className = '' }) => {
  if (type === 'difficulty') {
    const diff = text as Difficulty;
    let colorClasses = 'bg-white/5 text-slate-300 border-white/10';
    if (diff === 'Easy') {
      colorClasses = 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    } else if (diff === 'Medium') {
      colorClasses = 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    } else if (diff === 'Hard') {
      colorClasses = 'bg-rose-500/15 text-rose-400 border-rose-500/30';
    }

    return (
      <span className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-full border whitespace-nowrap inline-flex items-center gap-1.5 ${colorClasses} ${className}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${diff === 'Easy' ? 'bg-emerald-400' : diff === 'Medium' ? 'bg-amber-400' : 'bg-rose-400'}`}></span>
        {text}
      </span>
    );
  }

  if (type === 'company') {
    return (
      <span className={`px-2 py-0.5 text-[11px] font-mono font-medium rounded-md bg-blue-500/15 text-blue-400 border border-blue-500/30 whitespace-nowrap inline-flex items-center gap-1 ${className}`}>
        <span className="font-bold text-[9px] uppercase tracking-wider text-blue-500">Co</span>
        {text}
      </span>
    );
  }

  if (type === 'category') {
    return (
      <span className={`px-2 py-0.5 text-[11px] font-medium rounded-md bg-violet-500/15 text-violet-300 border border-violet-500/30 whitespace-nowrap ${className}`}>
        {text}
      </span>
    );
  }

  if (type === 'language') {
    return (
      <span className={`px-2 py-0.5 text-[11px] font-mono font-semibold rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 whitespace-nowrap ${className}`}>
        {text}
      </span>
    );
  }

  return (
    <span className={`px-2 py-0.5 text-[11px] font-medium rounded-md bg-white/5 text-slate-300 border border-white/10 whitespace-nowrap ${className}`}>
      {text}
    </span>
  );
};
