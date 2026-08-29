import React, { useState, useEffect } from 'react';
import {
  X,
  Phone,
  ShieldAlert,
  CreditCard,
  Globe,
  MessageCircleWarning,
  UserX,
  Lock,
  Headphones,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';

const EMERGENCY_CONTACTS = [
  {
    id: 'cybercrime',
    label: 'Cyber Crime Helpline',
    icon: ShieldAlert,
    color: 'text-rose-400',
    bg: 'bg-rose-950/40 border-rose-800/50 hover:border-rose-600/70',
    number: '1930',
    detail: 'National Cyber Crime Reporting Portal (India)',
    link: 'https://cybercrime.gov.in',
    available: '24/7',
  },
  {
    id: 'cyberfraud',
    label: 'Cyber Financial Fraud',
    icon: CreditCard,
    color: 'text-amber-400',
    bg: 'bg-amber-950/40 border-amber-800/50 hover:border-amber-600/70',
    number: '1930',
    detail: 'Report bank/UPI/card fraud immediately',
    link: 'https://cybercrime.gov.in',
    available: '24/7',
  },
  {
    id: 'phishing',
    label: 'Phishing / Email Scam',
    icon: Globe,
    color: 'text-cyan-400',
    bg: 'bg-cyan-950/40 border-cyan-800/50 hover:border-cyan-600/70',
    number: 'report@phishing.gov.in',
    detail: 'Forward suspicious emails directly',
    link: 'mailto:report@phishing.gov.in',
    available: 'Email',
  },
  {
    id: 'identitytheft',
    label: 'Identity Theft',
    icon: UserX,
    color: 'text-purple-400',
    bg: 'bg-purple-950/40 border-purple-800/50 hover:border-purple-600/70',
    number: '155260',
    detail: 'Report misuse of personal identity documents',
    link: 'https://cybercrime.gov.in',
    available: '24/7',
  },
  {
    id: 'social',
    label: 'Social Media Fraud',
    icon: MessageCircleWarning,
    color: 'text-pink-400',
    bg: 'bg-pink-950/40 border-pink-800/50 hover:border-pink-600/70',
    number: '1930',
    detail: 'Fake profiles, account hacking, online harassment',
    link: 'https://cybercrime.gov.in',
    available: '24/7',
  },
  {
    id: 'ransomware',
    label: 'Ransomware / Malware',
    icon: Lock,
    color: 'text-orange-400',
    bg: 'bg-orange-950/40 border-orange-800/50 hover:border-orange-600/70',
    number: 'incident@cert-in.org.in',
    detail: 'Report to CERT-IN for malware/ransomware attacks',
    link: 'mailto:incident@cert-in.org.in',
    available: 'Email',
  },
  {
    id: 'certin',
    label: 'CERT-In (National CSIRT)',
    icon: Headphones,
    color: 'text-emerald-400',
    bg: 'bg-emerald-950/40 border-emerald-800/50 hover:border-emerald-600/70',
    number: '+91-11-24368572',
    detail: 'Indian Computer Emergency Response Team',
    link: 'https://cert-in.org.in',
    available: '24/7',
  },
];

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded-md hover:bg-slate-700/60 transition-colors text-slate-500 hover:text-slate-300"
      title="Copy"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
};

export const EmergencyModal = ({ onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />

      {/* Panel */}
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-slate-900 border-b border-slate-800 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-rose-950/60 border border-rose-700/60 flex items-center justify-center animate-pulse">
              <Phone className="w-4 h-4 text-rose-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">24/7 Emergency Contacts</h2>
              <p className="text-[11px] text-slate-400">Cyber Security Helplines · India</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Warning Banner */}
        <div className="mx-5 mt-4 p-3 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs text-rose-300 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
          <span>If you are currently under attack or your accounts are compromised, call <strong className="text-rose-200">1930</strong> immediately.</span>
        </div>

        {/* Contact Cards */}
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EMERGENCY_CONTACTS.map((contact) => {
            const Icon = contact.icon;
            const isPhone = !contact.number.includes('@');
            return (
              <div
                key={contact.id}
                className={`flex flex-col gap-2 rounded-xl border p-4 transition-all ${contact.bg}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 shrink-0 ${contact.color}`} />
                    <span className="text-sm font-semibold text-slate-200">{contact.label}</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-slate-900/70 border border-slate-700 text-slate-400 shrink-0">
                    {contact.available}
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">{contact.detail}</p>

                <div className="flex items-center gap-1 mt-1">
                  <code className={`flex-1 text-xs font-bold font-mono ${contact.color}`}>
                    {contact.number}
                  </code>
                  <CopyButton text={contact.number} />
                  <a
                    href={isPhone ? `tel:${contact.number}` : contact.link}
                    target={isPhone ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-colors
                      ${isPhone
                        ? 'bg-rose-950/60 border-rose-800/60 text-rose-300 hover:bg-rose-900/60'
                        : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'}`}
                  >
                    {isPhone ? <><Phone className="w-3 h-3" /> Call</> : <><ExternalLink className="w-3 h-3" /> Open</>}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-5 pb-5">
          <p className="text-[10px] text-slate-600 text-center">
            Numbers are India-specific. For other countries, search your national cyber crime helpline.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmergencyModal;
