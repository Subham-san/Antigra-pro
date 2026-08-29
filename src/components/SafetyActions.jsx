import React from 'react';
import { 
  ShieldAlert, 
  Ban, 
  ShieldCheck, 
  Lock, 
  AlertTriangle, 
  Eye, 
  ExternalLink, 
  PhoneCall, 
  CheckCircle, 
  MailCheck, 
  Shield 
} from 'lucide-react';

const iconMap = {
  Ban,
  ShieldCheck,
  Lock,
  AlertTriangle,
  Eye,
  ExternalLink,
  PhoneCall,
  CheckCircle,
  MailCheck,
  Shield,
  ShieldAlert,
};

export const SafetyActions = ({ actions = [], riskTheme = 'safe' }) => {
  const containerTheme = {
    safe: 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300',
    warning: 'bg-amber-950/20 border-amber-800/40 text-amber-300',
    danger: 'bg-rose-950/20 border-rose-800/40 text-rose-300',
  };

  const badgeTheme = {
    safe: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    danger: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  };

  return (
    <div className={`p-5 sm:p-6 rounded-xl border ${containerTheme[riskTheme] || containerTheme.safe} bg-slate-900 shadow-sm`}>
      
      {/* Title */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-cyan-400" />
          <h4 className="text-base sm:text-lg font-bold text-slate-100">
            What Should You Do?
          </h4>
        </div>
        <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono border ${badgeTheme[riskTheme]}`}>
          Recommended Next Steps
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-300 mb-5 leading-relaxed">
        {riskTheme === 'danger'
          ? 'Take immediate defensive precautions to protect your personal information and accounts.'
          : riskTheme === 'warning'
          ? 'Proceed cautiously and verify before interacting with the sender or links.'
          : 'Standard good practices when handling everyday email correspondence.'}
      </p>

      {/* Grid of action steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {actions.map((action, index) => {
          const IconComponent = iconMap[action.icon] || Shield;
          return (
            <div
              key={action.id || index}
              className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800/90 text-xs sm:text-sm text-slate-200"
            >
              <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-cyan-400 shrink-0 mt-0.5">
                {index + 1}
              </div>
              <div className="flex-1">
                <span className="leading-relaxed text-slate-200">{action.text}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Security Pro-Tip */}
      <div className="mt-4 pt-4 border-t border-slate-800/70 flex items-center gap-2 text-xs text-slate-400">
        <span className="font-semibold text-slate-300">💡 Student Tip:</span>
        <span>When in doubt, never click a link inside an email. Open your browser and navigate directly to the trusted service.</span>
      </div>

    </div>
  );
};

export default SafetyActions;

