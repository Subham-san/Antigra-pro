import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Terminal, Heart, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950 mt-auto py-8 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="font-semibold text-slate-200">Phishing Detective</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Student Hackathon Prototype</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <Link to="/" className="hover:text-slate-200 transition-colors">Home</Link>
            <Link to="/analyze" className="hover:text-slate-200 transition-colors">Analyze</Link>
            <Link to="/history" className="hover:text-slate-200 transition-colors">History</Link>
            <Link to="/about" className="hover:text-slate-200 transition-colors">About & FAQ</Link>
          </div>

          <div className="text-xs text-slate-500 flex items-center gap-1">
            <span>Built for educational demo purposes</span>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-slate-500 mb-3">
          <a
            href="mailto:support@phishingdetective.dev"
            className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-cyan-500" />
            support@phishingdetective.dev
          </a>
          <span className="hidden sm:block text-slate-700">|</span>
          <a
            href="tel:+911800001234"
            className="flex items-center gap-1.5 hover:text-red-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-red-500" />
            Emergency: 1800-001-234 (24/7)
          </a>
        </div>

        <div className="text-center text-xs text-slate-500">
          Disclaimer: This demo application performs rule-based signal checks and is intended for educational purposes. Always practice cautious email hygiene.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

