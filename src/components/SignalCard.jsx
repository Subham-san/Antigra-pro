import React from 'react';
import { UserCheck, Globe, MessageSquare, AlertTriangle, CheckCircle2, AlertOctagon } from 'lucide-react';
import FindingItem from './FindingItem';

export const SignalCard = ({ type, data }) => {
  if (!data) return null;

  const cardConfigs = {
    sender: {
      title: "1. Sender Analysis",
      icon: UserCheck,
      maxScore: 30,
      description: "Inspects sender email address, domain reputation, and lookalike characters.",
    },
    links: {
      title: "2. Link & Domain Analysis",
      icon: Globe,
      maxScore: 40,
      description: "Scans embedded URLs, unencrypted protocols, and deceptive domain names.",
    },
    language: {
      title: "3. Language & Tone Analysis",
      icon: MessageSquare,
      maxScore: 30,
      description: "Identifies urgent deadlines, credential demands, and fear-inducing triggers.",
    },
  };

  const config = cardConfigs[type] || cardConfigs.sender;
  const CardIcon = config.icon;

  const statusBadgeTheme = {
    safe: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    danger: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  };

  const currentBadge = statusBadgeTheme[data.statusColor] || statusBadgeTheme.safe;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:border-slate-700 transition-colors">
      
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-slate-100 font-semibold text-base sm:text-lg">
            <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
              <CardIcon className="w-4 h-4" />
            </div>
            <span>{config.title}</span>
          </div>

          <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${currentBadge}`}>
            {data.status}
          </span>
        </div>

        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          {config.description}
        </p>

        {/* Score & Sub-Metrics Bar */}
        <div className="bg-slate-950/80 rounded-lg p-3 border border-slate-800/80 mb-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-400">Signal Risk Weight:</span>
            <span className="font-mono font-bold text-slate-200">
              {data.score} / {config.maxScore} pts
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                data.statusColor === 'danger'
                  ? 'bg-rose-500'
                  : data.statusColor === 'warning'
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${(data.score / config.maxScore) * 100}%` }}
            />
          </div>
        </div>

        {/* Custom Data Specifics */}
        {type === 'sender' && (
          <div className="space-y-2 mb-4 text-xs font-mono">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 rounded bg-slate-950/60 border border-slate-850">
              <span className="text-slate-400">Sender Address:</span>
              <span className="text-slate-200 break-all">{data.sender || 'None'}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 rounded bg-slate-950/60 border border-slate-850">
              <span className="text-slate-400">Extracted Domain:</span>
              <span className="text-cyan-300 break-all">{data.domain || 'None'}</span>
            </div>
          </div>
        )}

        {type === 'links' && (
          <div className="space-y-2 mb-4 text-xs font-mono">
            <div className="flex items-center justify-between p-2 rounded bg-slate-950/60 border border-slate-850">
              <span className="text-slate-400">Detected Links Count:</span>
              <span className="text-slate-200 font-bold">{data.detectedCount}</span>
            </div>
            {data.links && data.links.length > 0 && (
              <div className="p-2 rounded bg-slate-950/60 border border-slate-850 space-y-1.5">
                <span className="text-slate-400 block text-[11px]">Primary Destination:</span>
                {data.links.map((link, idx) => (
                  <div key={idx} className="break-all text-xs text-cyan-300">
                    {link.domain}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {type === 'language' && data.patterns && data.patterns.length > 0 && (
          <div className="mb-4">
            <span className="text-slate-400 text-xs font-medium block mb-2">Detected Trigger Patterns:</span>
            <div className="flex flex-wrap gap-1.5">
              {data.patterns.map((pat, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2 py-1 rounded bg-slate-950 border border-slate-800 text-amber-300 font-medium"
                >
                  {pat}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Specific Findings List */}
      <div className="pt-3 border-t border-slate-800/80 space-y-2">
        <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
          Key Findings:
        </span>
        {data.reasons && data.reasons.length > 0 ? (
          data.reasons.map((reason, idx) => (
            <FindingItem key={idx} text={reason} type={data.statusColor} />
          ))
        ) : (
          <FindingItem text="No suspicious anomalies identified for this signal." type="safe" />
        )}
      </div>

    </div>
  );
};

export default SignalCard;

