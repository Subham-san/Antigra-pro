import React from 'react';
import { CheckCircle2, AlertTriangle, AlertOctagon, Info } from 'lucide-react';

export const FindingItem = ({ text, type = 'danger' }) => {
  const iconConfig = {
    safe: {
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/60 border-emerald-800/40',
    },
    warning: {
      icon: AlertTriangle,
      color: 'text-amber-400',
      bg: 'bg-amber-950/60 border-amber-800/40',
    },
    danger: {
      icon: AlertOctagon,
      color: 'text-rose-400',
      bg: 'bg-rose-950/60 border-rose-800/40',
    },
    info: {
      icon: Info,
      color: 'text-cyan-400',
      bg: 'bg-cyan-950/60 border-cyan-800/40',
    },
  };

  const current = iconConfig[type] || iconConfig.danger;
  const Icon = current.icon;

  return (
    <div className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs sm:text-sm text-slate-200 ${current.bg}`}>
      <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${current.color}`} />
      <span className="leading-snug">{text}</span>
    </div>
  );
};

export default FindingItem;

