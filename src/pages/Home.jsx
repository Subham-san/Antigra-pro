import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Search, 
  Sparkles, 
  ArrowRight, 
  UserCheck, 
  Globe, 
  MessageSquare, 
  CheckCircle2, 
  Mail, 
  AlertTriangle,
  ChevronRight,
  Fingerprint,
  FileText
} from 'lucide-react';
import Button from '../components/Button';

export const Home = () => {
  return (
    <div className="space-y-16 sm:space-y-24 py-8 sm:py-12">
      
      {/* 1. HERO SECTION */}
      <section className="relative max-w-4xl mx-auto text-center px-4">
        
        {/* Subtle Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-cyan-400 text-xs font-mono font-medium mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>AI-Powered Email Security</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 leading-tight sm:leading-tight">
          Is this email <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">really safe?</span>
        </h1>

        {/* Subheading */}
        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Analyze suspicious emails and understand the signals that may indicate phishing. 
          Don’t just guess — see <strong className="text-slate-100 font-semibold">why</strong> an email was flagged.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link to="/analyze" className="w-full sm:w-auto">
            <Button size="lg" variant="primary" icon={Search} fullWidth>
              Analyze an Email
            </Button>
          </Link>
          <Link to="/analyze?demo=demo-high-risk" className="w-full sm:w-auto">
            <Button size="lg" variant="secondary" icon={ArrowRight} iconPosition="right" fullWidth>
              Try Demo Email
            </Button>
          </Link>
        </div>

        {/* Visual Pipeline Example Graphic */}
        <div className="mt-12 p-4 sm:p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl">
          <div className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4 flex items-center justify-center gap-2">
            <Fingerprint className="w-4 h-4 text-cyan-400" />
            <span>How Signals Are Processed</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center text-xs font-medium">
            
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 flex flex-col items-center">
              <Mail className="w-4 h-4 text-cyan-400 mb-1" />
              <span>1. Email Input</span>
            </div>

            <div className="hidden sm:flex justify-center text-slate-600">
              <ArrowRight className="w-4 h-4" />
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 flex flex-col items-center">
              <UserCheck className="w-4 h-4 text-amber-400 mb-1" />
              <span>2. Sender Check</span>
            </div>

            <div className="hidden sm:flex justify-center text-slate-600">
              <ArrowRight className="w-4 h-4" />
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 flex flex-col items-center">
              <Globe className="w-4 h-4 text-cyan-400 mb-1" />
              <span>3. Link Check</span>
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2 items-center text-xs font-medium max-w-xl mx-auto">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 flex flex-col items-center">
              <MessageSquare className="w-4 h-4 text-rose-400 mb-1" />
              <span>4. Language Check</span>
            </div>

            <div className="hidden sm:flex justify-center text-slate-600">
              <ArrowRight className="w-4 h-4" />
            </div>

            <div className="p-3 rounded-lg bg-cyan-950/60 border border-cyan-700/60 text-cyan-300 font-bold flex flex-col items-center shadow-sm">
              <ShieldCheck className="w-4 h-4 text-cyan-300 mb-1" />
              <span>5. Risk Score & Why</span>
            </div>
          </div>
        </div>

      </section>

      {/* 2. WHAT WE CHECK SECTION */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            What We Check
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Phishing Detective evaluates three key security signals to make email risks clear and understandable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 mb-4">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2">
              1. Sender Check
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Looks at sender information, typosquatting, lookalike letters (e.g. paypa1), and suspicious sender patterns.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 mb-4">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2">
              2. Link & Domain Check
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Checks links and highlights suspicious-looking domains, unencrypted HTTP protocols, and deceptive URLs.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 mb-4">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2">
              3. Language Check
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Looks for urgent, threatening, or suspicious language patterns like artificial deadlines and credential requests.
            </p>
          </div>

        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            How It Works
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            A simple 4-step workflow to help anyone assess email safety before making a mistake.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative">
            <div className="font-mono text-2xl font-black text-slate-700 mb-2">01</div>
            <h4 className="font-bold text-slate-100 text-base mb-1">Paste or Upload</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Paste the email sender, subject, and body text into the analyzer.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative">
            <div className="font-mono text-2xl font-black text-slate-700 mb-2">02</div>
            <h4 className="font-bold text-slate-100 text-base mb-1">Analyze Signals</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our analyzer extracts sender, domain, and urgency signals simultaneously.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative">
            <div className="font-mono text-2xl font-black text-slate-700 mb-2">03</div>
            <h4 className="font-bold text-slate-100 text-base mb-1">See Score & Why</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Review your 0–100 risk score and understand the exact reasons behind it.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative">
            <div className="font-mono text-2xl font-black text-slate-700 mb-2">04</div>
            <h4 className="font-bold text-slate-100 text-base mb-1">Decide Safely</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Follow practical recommendations before clicking links or typing passwords.
            </p>
          </div>

        </div>
      </section>

      {/* 4. BOTTOM CALL TO ACTION */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-8 sm:p-10 text-center">
          <ShieldCheck className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-100 mb-2">
            Ready to test an email?
          </h3>
          <p className="text-sm text-slate-300 max-w-md mx-auto mb-6">
            Try one of our built-in demo emails or paste your own message to explore the security findings.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/analyze">
              <Button size="md" variant="primary" icon={Search}>
                Open Analyzer
              </Button>
            </Link>
            <Link to="/about">
              <Button size="md" variant="outline">
                About Project
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;

