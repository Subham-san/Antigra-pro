import React from 'react';
import { ShieldCheck, AlertTriangle, AlertOctagon, HelpCircle } from 'lucide-react';

export const RiskScore = ({ score = 0, classification = 'Looks Safe', riskLevel = 'Low Risk', riskTheme = 'safe', explanation = '' }) => {
  // SVG circular gauge calculations
  const size = 140;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.min(100, Math.max(0, score));
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  // Theme styling definitions
  const themeStyles = {
    safe: {
      colorClass: 'text-emerald-400',
      bgClass: 'bg-emerald-950/40',
      borderClass: 'border-emerald-800/50',
      badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      strokeColor: '#34d399',
      trackColor: '#064e3b',
      icon: ShieldCheck,
    },
    warning: {
      colorClass: 'text-amber-400',
      bgClass: 'bg-amber-950/40',
      borderClass: 'border-amber-800/50',
      badgeBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      strokeColor: '#fbbf24',
      trackColor: '#78350f',
      icon: AlertTriangle,
    },
    danger: {
      colorClass: 'text-rose-400',
      bgClass: 'bg-rose-950/40',
      borderClass: 'border-rose-800/50',
      badgeBg: 'bg-rose-500/10 text-rose-300 border-rose-500/30',
      strokeColor: '#fb7185',
      trackColor: '#881337',
      icon: AlertOctagon,
    },
  };

  const currentTheme = themeStyles[riskTheme] || themeStyles.safe;
  const StatusIcon = currentTheme.icon;

  return (
    <div className={`p-6 sm:p-7 rounded-xl border ${currentTheme.borderClass} ${currentTheme.bgClass} flex flex-col items-center text-center relative overflow-hidden`}>
      
      {/* Small Demo Badge */}
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-[11px] font-mono text-slate-400 mb-4">
        <span>DEMO RISK SCORE</span>
      </div>

      {/* Main Circular Gauge */}
      <div className="relative flex items-center justify-center my-2">
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background track circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={currentTheme.trackColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            className="opacity-40"
          />
          {/* Animated active progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={currentTheme.strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
          />
        </svg>

        {/* Center score readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-slate-100">
            {clampedScore}
          </span>
          <span className="text-xs font-mono text-slate-400 uppercase -mt-0.5">
            / 100
          </span>
        </div>
      </div>

      {/* Classification Result & Status Pill */}
      <div className="mt-3 flex flex-col items-center">
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider ${currentTheme.badgeBg}`}>
          <StatusIcon className="w-3.5 h-3.5" />
          <span>{riskLevel}</span>
        </div>

        <h3 className={`text-xl sm:text-2xl font-bold mt-2 tracking-tight ${currentTheme.colorClass}`}>
          {classification}
        </h3>
      </div>

      {/* Plain English "Why?" explanation */}
      <div className="mt-4 pt-4 border-t border-slate-800/80 w-full text-left">
        <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
          <span>Why this score?</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {explanation || "Signals extracted from the sender reputation, URLs, and text sentiment were evaluated."}
        </p>
      </div>

      {/* Range legend */}
      <div className="mt-4 pt-3 border-t border-slate-800/60 w-full flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> 0–30 Safe
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> 31–60 Suspicious
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-400 inline-block" /> 61–100 Phishing
        </span>
      </div>

    </div>
  );
};

export default RiskScore;

