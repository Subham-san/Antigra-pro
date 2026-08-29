import React from 'react';
import { Mail, User, Tag, Clock, AlertTriangle, ExternalLink } from 'lucide-react';

export const EmailPreview = ({ email, signals }) => {
  const { sender = '', subject = '', body = '' } = email || {};

  // Simple formatter to detect URLs in body text and render with warning badges if suspicious
  const renderFormattedBody = () => {
    if (!body) return <span className="text-slate-500 italic">No email content provided.</span>;

    const urlRegex = /(https?:\/\/[^\s\)\],]+)/gi;
    const parts = body.split(urlRegex);

    return parts.map((part, index) => {
      if (urlRegex.test(part)) {
        // Check if this link was flagged as suspicious
        const isSuspicious = signals?.links?.links?.some(
          (l) => l.url === part && l.isSuspicious
        );

        return (
          <span key={index} className="inline-flex flex-wrap items-center gap-1 my-1">
            <span className={`font-mono text-xs px-2 py-0.5 rounded border break-all ${
              isSuspicious 
                ? 'bg-rose-950/70 border-rose-700/80 text-rose-300 font-medium' 
                : 'bg-cyan-950/50 border-cyan-800/60 text-cyan-300'
            }`}>
              {part}
            </span>
            {isSuspicious && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-400 bg-rose-950 px-1.5 py-0.5 rounded border border-rose-800">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                <span>suspicious link</span>
              </span>
            )}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
      
      {/* Email Header Bar */}
      <div className="bg-slate-950/80 px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
          <Mail className="w-4 h-4 text-cyan-400" />
          <span>Email Message Preview</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
          <Clock className="w-3.5 h-3.5" />
          <span>Received Message</span>
        </div>
      </div>

      {/* Email Metadata Grid */}
      <div className="p-4 sm:p-6 space-y-3 bg-slate-900/60 border-b border-slate-800/80 text-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
          <span className="text-slate-400 text-xs uppercase font-mono tracking-wider w-16 shrink-0 flex items-center gap-1">
            <User className="w-3.5 h-3.5" /> From:
          </span>
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <span className="font-mono text-slate-200 text-xs sm:text-sm bg-slate-950 px-2 py-0.5 rounded border border-slate-800 break-all">
              {sender || 'unknown-sender@example.test'}
            </span>
            {signals?.sender?.statusColor === 'danger' && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-400 bg-rose-950/80 px-1.5 py-0.5 rounded border border-rose-800">
                <AlertTriangle className="w-3 h-3" />
                <span>unverified sender</span>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
          <span className="text-slate-400 text-xs uppercase font-mono tracking-wider w-16 shrink-0 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> Subject:
          </span>
          <span className="text-slate-100 font-medium text-sm sm:text-base break-words">
            {subject || '(No subject)'}
          </span>
        </div>
      </div>

      {/* Email Body Content */}
      <div className="p-4 sm:p-6 bg-slate-900 text-slate-300 text-sm leading-relaxed whitespace-pre-line font-sans break-words selection:bg-cyan-500/20">
        {renderFormattedBody()}
      </div>

      {/* Footer warning note if suspicious */}
      {signals?.links?.detectedCount > 0 && (
        <div className="px-4 sm:px-6 py-2.5 bg-slate-950/60 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
          <span>Detected links: <strong className="text-slate-300 font-mono">{signals.links.detectedCount}</strong></span>
          <span className="text-[11px] text-slate-400">Do not visit unverified links</span>
        </div>
      )}
    </div>
  );
};

export default EmailPreview;

