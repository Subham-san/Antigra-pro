import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  UserCheck, 
  Globe, 
  MessageSquare, 
  HelpCircle, 
  Award, 
  Code2, 
  AlertTriangle,
  Search,
  BookOpen,
  Mail,
  Phone
} from 'lucide-react';
import Button from '../components/Button';

export const About = () => {
  return (
    <div className="max-w-4xl mx-auto py-6 sm:py-10 px-4 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Project Overview & Mission</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          About Phishing Detective
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
          Phishing Detective is a student hackathon project designed to help users understand common warning signs in suspicious emails.
        </p>
      </div>

      {/* Core Philosophy Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-cyan-400" />
          <span>The Core Problem</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          Phishing emails are one of the most common vectors attackers use to trick people and steal sensitive credentials. Many everyday computer users struggle to tell whether an unexpected message is legitimate or dangerous.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          Most security tools just show a scary red warning without context. Our goal is different: 
          <strong className="text-cyan-300 font-semibold"> explain WHY an email looks suspicious in plain English</strong>, 
          empowering users to make informed decisions before clicking links or typing passwords.
        </p>
      </div>

      {/* What We Analyze Breakdown */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-100 tracking-tight">
          What We Analyze
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 mb-3">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm mb-1.5">
              1. Sender Reputation
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              We check for deceptive lookalikes (like replacing letters with numbers e.g. <code className="text-cyan-300 font-mono bg-slate-950 px-1 py-0.5 rounded">paypa1</code>), mismatched sender names, and free webmail posing as official security.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 mb-3">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm mb-1.5">
              2. Links & Domains
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              We scan embedded hyperlinks for unencrypted protocols (<code className="text-cyan-300 font-mono bg-slate-950 px-1 py-0.5 rounded">http://</code>), direct IP addresses, deceptive subdomains, and misleading destinations.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm mb-1.5">
              3. Language Patterns
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              We detect high-pressure social engineering tactics, such as urgent deadlines ("within 24 hours"), fear of account loss, and requests for direct credential verification.
            </p>
          </div>

        </div>
      </div>

      {/* Educational Disclaimer Banner */}
      <div className="bg-amber-950/20 border border-amber-800/40 rounded-xl p-5 sm:p-6 text-amber-200 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="block font-semibold text-amber-300 mb-1">
            Important Educational Note
          </strong>
          <span>
            This demo application is created for educational purposes during a student hackathon. 
            Automated detection is not a 100% guarantee that an email is safe or malicious. 
            Always verify unusual requests through official, independent communication channels.
          </span>
        </div>
      </div>

      {/* Hackathon Project Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400">
            <Award className="w-3.5 h-3.5" />
            <span>Built for Student Hackathon</span>
          </div>
          <h3 className="text-lg font-bold text-slate-100">
            Frontend Prototype v1.0
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            Developed with React, Tailwind CSS, Vite, and Lucide icons. Designed with a clean modular architecture ready for future backend API integration.
          </p>
        </div>

        <div className="shrink-0">
          <Link to="/analyze">
            <Button size="md" variant="primary" icon={Search}>
              Test an Email
            </Button>
          </Link>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-100 mb-5 flex items-center gap-2">
          <Phone className="w-5 h-5 text-cyan-400" />
          <span>Contact Us</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Email */}
          <a
            href="mailto:support@phishingdetective.dev"
            className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-xl p-4 hover:border-cyan-700/60 hover:bg-slate-900 transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0 group-hover:bg-cyan-950/40 transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-0.5 font-medium uppercase tracking-wide">Email Support</p>
              <p className="text-sm text-cyan-300 font-semibold group-hover:text-cyan-200 transition-colors">
                support@phishingdetective.dev
              </p>
            </div>
          </a>

          {/* Emergency Number */}
          <a
            href="tel:+911800001234"
            className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-xl p-4 hover:border-red-700/60 hover:bg-slate-900 transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-red-400 shrink-0 group-hover:bg-red-950/40 transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-0.5 font-medium uppercase tracking-wide">Emergency Helpline</p>
              <p className="text-sm text-red-300 font-semibold group-hover:text-red-200 transition-colors">
                1800-001-234 (24/7 Toll Free)
              </p>
            </div>
          </a>

        </div>
        <p className="mt-4 text-xs text-slate-500 leading-relaxed">
          If you believe you have been targeted by a phishing attack, contact our helpline immediately or report it via email. We're here to help.
        </p>
      </div>

    </div>
  );
};

export default About;

