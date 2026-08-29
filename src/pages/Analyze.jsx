import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Sparkles, 
  RotateCcw, 
  AlertCircle, 
  Mail, 
  User, 
  Tag, 
  FileText,
  CheckCircle2,
  HelpCircle,
  Zap,
  Upload,
  Image,
  X,
  Link as LinkIcon,
  ShieldAlert,
  ShieldCheck,
  ChevronDown,
  Loader2,
  ExternalLink,
  AlertTriangle,
  Video,
  Phone,
  Hash,
  BadgeCheck,
  Ban,
  Info
} from 'lucide-react';
import Button from '../components/Button';
import LoadingAnalysis from '../components/LoadingAnalysis';
import { DEMO_EMAILS } from '../data/demoEmails';
import { analyzeEmail } from '../services/api';

/* ─── URL Fraud Check (rule-based, client-side) ─────────────────────────── */
const checkUrl = (raw) => {
  const url = raw.trim();
  if (!url) return null;

  const warnings = [];
  const lower = url.toLowerCase();

  // Must start with http/https
  const hasScheme = lower.startsWith('http://') || lower.startsWith('https://');
  if (!hasScheme) warnings.push('Missing https:// — could be a disguised link');
  if (lower.startsWith('http://')) warnings.push('Unencrypted HTTP — credentials can be intercepted');

  // IP address as host
  if (/https?:\/\/\d{1,3}(\.\d{1,3}){3}/.test(lower)) warnings.push('IP address used instead of domain name');

  // Suspicious TLDs
  const suspiciousTLDs = ['.xyz', '.top', '.click', '.gq', '.tk', '.ml', '.cf', '.ga', '.pw', '.cc'];
  if (suspiciousTLDs.some(t => lower.includes(t))) warnings.push('Suspicious top-level domain (TLD)');

  // Lookalike brand names
  const brands = ['paypal', 'apple', 'microsoft', 'google', 'amazon', 'netflix', 'facebook', 'instagram', 'bank'];
  const domain = lower.replace(/https?:\/\//, '').split('/')[0];
  brands.forEach(b => {
    if (domain.includes(b) && !domain.endsWith(`.${b}.com`) && domain !== `${b}.com` && domain !== `www.${b}.com`) {
      warnings.push(`Brand name "${b}" in a non-official domain — possible lookalike`);
    }
  });

  // Excessive subdomains
  const parts = domain.split('.');
  if (parts.length > 4) warnings.push('Excessive subdomains — commonly used to obscure real destination');

  // URL shorteners
  const shorteners = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'buff.ly', 'rb.gy', 'cutt.ly'];
  if (shorteners.some(s => domain.includes(s))) warnings.push('URL shortener detected — real destination is hidden');

  // Hex/encoded characters
  if (/%[0-9a-f]{2}/i.test(url)) warnings.push('Encoded characters in URL — may disguise actual destination');

  // Overly long URL
  if (url.length > 200) warnings.push('Unusually long URL — often used to confuse users');

  const score = warnings.length;
  let verdict = 'safe';
  if (score >= 3) verdict = 'danger';
  else if (score >= 1) verdict = 'suspicious';

  return { verdict, warnings, url };
};

/* ─── Screenshot category options ───────────────────────────────────────── */
const SCREENSHOT_CATEGORIES = [
  { value: '', label: 'Select screenshot type…' },
  { value: 'email',        label: '📧 Suspicious Email Screenshot' },
  { value: 'sms',          label: '💬 SMS / Text Message' },
  { value: 'popup',        label: '⚠️ Browser Pop-up / Alert' },
  { value: 'login',        label: '🔐 Fake Login Page' },
  { value: 'social',       label: '📱 Social Media Message' },
  { value: 'payment',      label: '💳 Payment / Invoice Fraud' },
  { value: 'other',        label: '🗂️ Other Suspicious Content' },
];

/* ─── Video Checker category options ────────────────────────────────────── */
const VIDEO_CATEGORIES = [
  { value: '', label: 'Select video type…' },
  { value: 'deepfake',    label: '🤖 Deepfake / AI-Generated Video' },
  { value: 'scam_call',   label: '📹 Suspicious Video Call Recording' },
  { value: 'ad_fraud',    label: '📢 Misleading Advertisement Video' },
  { value: 'impersonation', label: '🎭 Impersonation / Fake Identity' },
  { value: 'phishing_vid', label: '🎣 Phishing via Video Link' },
  { value: 'extortion',   label: '🔒 Extortion / Sextortion Recording' },
  { value: 'other',       label: '🗂️ Other Suspicious Video' },
];

/* ─── Video fraud signal checks ─────────────────────────────────────────── */
const VIDEO_RED_FLAGS = {
  deepfake: [
    'Unnatural blinking or eye movement',
    'Blurry or distorted edges around face/hair',
    'Lip-sync slightly off from audio',
    'Inconsistent lighting on face vs. background',
    'Skin texture looks too smooth or waxy',
  ],
  scam_call: [
    'Caller claims to be from government/police/bank without verifiable ID',
    'Requests remote access to your device',
    'Asks for OTP, passwords or card numbers on video',
    'Threatens legal action to create urgency',
  ],
  ad_fraud: [
    'Unrealistic guarantees ("earn ₹50,000/day")',
    'Celebrity faces used without consent',
    'No verifiable company registration or contact',
    'Pressure to act within minutes',
  ],
  impersonation: [
    'Claims to be a well-known authority without proof',
    'Requests personal documents via video chat',
    'Refuses to verify identity through official channels',
  ],
  phishing_vid: [
    'Video description contains suspicious shortened links',
    'Redirects to external login pages',
    'Requests credentials to "unlock" full video',
  ],
  extortion: [
    'Contains fabricated or manipulated private content',
    'Demands payment to prevent sharing',
    'Contact details cannot be verified',
  ],
  other: [
    'Check the source platform and uploader credibility',
    'Reverse-image-search key frames for prior appearances',
    'Verify any claims independently through official sources',
  ],
};

/* ─── Number Verifier (rule-based) ──────────────────────────────────────── */
const verifyNumber = (raw) => {
  const num = raw.replace(/\s+/g, '').trim();
  if (!num) return null;

  const warnings = [];
  const info = [];

  // Strip country code for India (+91)
  const digits = num.replace(/^\+91/, '').replace(/^0/, '');

  // Basic length check
  if (digits.length !== 10) {
    warnings.push(`Number has ${digits.length} digits — Indian mobile numbers must be exactly 10 digits`);
  }

  // Must start with 6-9 for India mobile
  if (digits.length >= 1 && !/^[6-9]/.test(digits)) {
    warnings.push('Does not start with 6–9 — not a valid Indian mobile number');
  }

  // Known scam prefixes (commonly reported patterns)
  const scamPrefixes = ['9990', '9999', '8888', '7777', '9800', '9801', '9802'];
  if (scamPrefixes.some(p => digits.startsWith(p))) {
    warnings.push(`Starts with ${digits.slice(0, 4)} — prefix commonly associated with spam/fraud calls`);
  }

  // Premium / International-looking prefixes
  if (num.startsWith('+') && !num.startsWith('+91')) {
    warnings.push('International number — verify the country code before calling back');
    info.push('Never call back unknown international numbers — could be a toll-fraud scheme');
  }

  // Repeating pattern (e.g. 9999999999)
  if (/^(\d)\1{9}$/.test(digits)) {
    warnings.push('All identical digits — likely a fake or test number');
  }

  // Sequential digits
  if (/0123456789|9876543210/.test(digits)) {
    warnings.push('Sequential digits pattern — unlikely to be a real number');
  }

  // Known safe patterns
  if (['1800', '1860', '1900'].some(p => num.startsWith(p))) {
    info.push('Starts with toll-free / premium-rate prefix — verify the brand before sharing personal data');
  }

  const score = warnings.length;
  let verdict = 'clean';
  if (score >= 2) verdict = 'suspicious';
  if (score >= 3) verdict = 'fraud';

  return { verdict, warnings, info, digits, raw: num };
};

export const Analyze = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ── Email form state ──────────────────────────────────────────────────────
  const [sender, setSender]   = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody]       = useState('');
  const [error, setError]     = useState('');
  const [isAnalyzing, setIsAnalyzing]     = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  // ── Screenshot uploader state ─────────────────────────────────────────────
  const [screenshot, setScreenshot]         = useState(null);   // { file, preview }
  const [screenshotCat, setScreenshotCat]   = useState('');
  const [isDragging, setIsDragging]         = useState(false);
  const [screenshotNote, setScreenshotNote] = useState('');
  const fileInputRef = useRef(null);

  // ── URL checker state ─────────────────────────────────────────────────────
  const [urlInput, setUrlInput]     = useState('');
  const [urlResult, setUrlResult]   = useState(null);
  const [urlChecking, setUrlChecking] = useState(false);

  // ── Video checker state ───────────────────────────────────────────────────
  const [videoCat, setVideoCat]         = useState('');
  const [videoUrl, setVideoUrl]         = useState('');
  const [videoResult, setVideoResult]   = useState(null);
  const videoFileRef = useRef(null);
  const [videoFileName, setVideoFileName] = useState('');

  // ── Number verifier state ─────────────────────────────────────────────────
  const [numInput, setNumInput]     = useState('');
  const [numResult, setNumResult]   = useState(null);
  const [numChecking, setNumChecking] = useState(false);

  // ── Demo loader ───────────────────────────────────────────────────────────
  useEffect(() => {
    const demoParam = searchParams.get('demo');
    if (demoParam) {
      const match = DEMO_EMAILS.find((d) => d.id === demoParam || d.id === `demo-${demoParam}`);
      if (match) populateDemo(match);
    }
  }, [searchParams]);

  const populateDemo = (demo) => {
    setSender(demo.sender);
    setSubject(demo.subject);
    setBody(demo.body);
    setError('');
  };

  const handleReset = () => {
    setSender(''); setSubject(''); setBody(''); setError('');
  };

  // ── Email analyze ─────────────────────────────────────────────────────────
  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    setError('');
    if (!sender.trim() && !subject.trim() && !body.trim()) { setError('Please enter an email before analyzing.'); return; }
    if (!sender.trim()) { setError('Sender information is missing.'); return; }
    if (!body.trim())   { setError('Email content is missing.'); return; }
    setIsAnalyzing(true);
    try {
      const result = await analyzeEmail({ sender, subject, body });
      setAnalysisResult(result);
    } catch (err) {
      console.error('Analysis failed:', err);
      setIsAnalyzing(false);
      setError('An unexpected error occurred while analyzing the email.');
    }
  };

  const handleLoadingComplete = () => {
    if (analysisResult) {
      setIsAnalyzing(false);
      navigate(`/result/${analysisResult.id}`, { state: { analysis: analysisResult } });
    }
  };

  // ── Screenshot handlers ───────────────────────────────────────────────────
  const acceptFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setScreenshotNote('⚠️ Only image files are accepted.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setScreenshotNote('⚠️ File too large. Max 10 MB.');
      return;
    }
    const preview = URL.createObjectURL(file);
    setScreenshot({ file, preview });
    setScreenshotNote('');
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    acceptFile(file);
  }, []);

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = () => setIsDragging(false);

  const removeScreenshot = () => {
    if (screenshot?.preview) URL.revokeObjectURL(screenshot.preview);
    setScreenshot(null);
    setScreenshotCat('');
    setScreenshotNote('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // ── URL checker ───────────────────────────────────────────────────────────
  const handleUrlCheck = (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setUrlChecking(true);
    setUrlResult(null);
    setTimeout(() => {
      const result = checkUrl(urlInput);
      setUrlResult(result);
      setUrlChecking(false);
    }, 900);
  };

  const verdictConfig = {
    safe:       { label: 'Looks Safe',    color: 'text-emerald-300', bg: 'bg-emerald-950/40 border-emerald-700/50', icon: ShieldCheck,  iconColor: 'text-emerald-400' },
    suspicious: { label: 'Suspicious',    color: 'text-amber-300',   bg: 'bg-amber-950/40 border-amber-700/50',     icon: AlertTriangle, iconColor: 'text-amber-400'  },
    danger:     { label: 'High Risk!',    color: 'text-rose-300',    bg: 'bg-rose-950/40 border-rose-700/50',       icon: ShieldAlert,  iconColor: 'text-rose-400'   },
  };

  // ── Video checker handler ─────────────────────────────────────────────────
  const handleVideoCheck = (e) => {
    e.preventDefault();
    if (!videoCat) return;
    const flags = VIDEO_RED_FLAGS[videoCat] || [];
    setVideoResult({ category: videoCat, flags, url: videoUrl, fileName: videoFileName });
  };

  const handleVideoFilePick = (e) => {
    const file = e.target.files?.[0];
    if (file) setVideoFileName(file.name);
  };

  // ── Number verifier handler ───────────────────────────────────────────────
  const handleNumCheck = (e) => {
    e.preventDefault();
    if (!numInput.trim()) return;
    setNumChecking(true);
    setNumResult(null);
    setTimeout(() => {
      setNumResult(verifyNumber(numInput));
      setNumChecking(false);
    }, 800);
  };

  const numVerdictConfig = {
    clean:      { label: 'Looks Legitimate', color: 'text-emerald-300', bg: 'bg-emerald-950/40 border-emerald-700/50', icon: BadgeCheck,    iconColor: 'text-emerald-400' },
    suspicious: { label: 'Suspicious',        color: 'text-amber-300',   bg: 'bg-amber-950/40 border-amber-700/50',     icon: AlertTriangle, iconColor: 'text-amber-400'  },
    fraud:      { label: 'Likely Fraud!',     color: 'text-rose-300',    bg: 'bg-rose-950/40 border-rose-700/50',       icon: Ban,           iconColor: 'text-rose-400'   },
  };

  return (
    <div className="max-w-4xl mx-auto py-6 sm:py-10 px-4 space-y-8">

      {/* ── Page Header ────────────────────────────────────────────────────── */}
      <div className="text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 mb-3">
          <Zap className="w-3.5 h-3.5" />
          <span>Interactive Security Analyzer</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">Analyze an Email</h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-400">
          Paste email content, upload a screenshot, check a URL, verify a number, or analyze suspicious videos.
        </p>
      </div>

      {/* ── Demo Email Quick Selector ───────────────────────────────────────── */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Try a Presets Demo:</span>
          </span>
          <span className="text-[11px] text-slate-400 font-mono">Fictional examples for testing</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {DEMO_EMAILS.map((demo) => {
            const isHigh = demo.id.includes('high');
            const isMed  = demo.id.includes('medium');
            const badgeColor = isHigh
              ? 'text-rose-400 border-rose-800/60 bg-rose-950/40'
              : isMed
              ? 'text-amber-400 border-amber-800/60 bg-amber-950/40'
              : 'text-emerald-400 border-emerald-800/60 bg-emerald-950/40';
            return (
              <button
                key={demo.id} type="button" onClick={() => populateDemo(demo)}
                className="flex flex-col text-left p-3 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors group"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">{demo.tag}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${badgeColor}`}>~{demo.expectedScore} pts</span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono truncate w-full">{demo.sender}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          TWO-COLUMN SECTION: Screenshot Uploader | URL Checker
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── Screenshot Uploader ─────────────────────────────────────────── */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Image className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Screenshot Uploader</h2>
          </div>
          <p className="text-xs text-slate-400">Upload a screenshot of a suspicious message or page for reference.</p>

          {/* Category dropdown */}
          <div className="relative">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Screenshot Type
            </label>
            <div className="relative">
              <select
                value={screenshotCat}
                onChange={(e) => setScreenshotCat(e.target.value)}
                className="w-full appearance-none bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 pr-9 transition-colors cursor-pointer"
              >
                {SCREENSHOT_CATEGORIES.map(opt => (
                  <option key={opt.value} value={opt.value} className="bg-slate-950">{opt.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
            </div>
          </div>

          {/* Drop zone */}
          {!screenshot ? (
            <div
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-4 py-8 cursor-pointer transition-all
                ${isDragging
                  ? 'border-cyan-500 bg-cyan-950/20 scale-[1.01]'
                  : 'border-slate-700 bg-slate-950/60 hover:border-cyan-600/60 hover:bg-slate-950'}`}
            >
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                <Upload className={`w-5 h-5 ${isDragging ? 'text-cyan-400' : 'text-slate-500'}`} />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-300">
                  {isDragging ? 'Drop to upload' : 'Drag & drop or click to browse'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">PNG, JPG, WEBP · Max 10 MB</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => acceptFile(e.target.files?.[0])}
              />
            </div>
          ) : (
            /* Preview */
            <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
              <img
                src={screenshot.preview}
                alt="Uploaded screenshot"
                className="w-full max-h-52 object-contain"
              />
              <button
                onClick={removeScreenshot}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-slate-900/90 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-rose-400 hover:border-rose-700 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="px-3 py-2 flex items-center justify-between bg-slate-900/80">
                <span className="text-[11px] text-slate-400 truncate max-w-[70%]">{screenshot.file.name}</span>
                {screenshotCat && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-300">
                    {SCREENSHOT_CATEGORIES.find(c => c.value === screenshotCat)?.label}
                  </span>
                )}
              </div>
            </div>
          )}

          {screenshotNote && (
            <p className="text-xs text-amber-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />{screenshotNote}
            </p>
          )}

          {screenshot && (
            <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-800/30 text-xs text-cyan-300">
              <strong className="block mb-0.5">Screenshot uploaded ✓</strong>
              Screenshot saved for reference. In a full backend version, this image would be scanned for embedded links and text using OCR.
            </div>
          )}
        </div>

        {/* ── URL Fraud Checker ───────────────────────────────────────────── */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <LinkIcon className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider">URL Fraud Checker</h2>
          </div>
          <p className="text-xs text-slate-400">Paste a suspicious link below to check it for common fraud signals.</p>

          <form onSubmit={handleUrlCheck} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Suspicious URL
              </label>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => { setUrlInput(e.target.value); setUrlResult(null); }}
                placeholder="https://paypa1-secure.example.xyz/login"
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 font-mono placeholder:text-slate-600 transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={!urlInput.trim() || urlChecking}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors"
            >
              {urlChecking
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Checking…</>
                : <><Search className="w-4 h-4" /> Check URL</>}
            </button>
          </form>

          {/* URL Result */}
          {urlResult && (() => {
            const cfg = verdictConfig[urlResult.verdict];
            const VIcon = cfg.icon;
            return (
              <div className={`rounded-xl border p-4 space-y-3 ${cfg.bg}`}>
                <div className="flex items-center gap-2">
                  <VIcon className={`w-5 h-5 shrink-0 ${cfg.iconColor}`} />
                  <span className={`font-bold text-sm ${cfg.color}`}>{cfg.label}</span>
                  <a
                    href={urlResult.url.startsWith('http') ? urlResult.url : `https://${urlResult.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {urlResult.warnings.length === 0 ? (
                  <p className="text-xs text-emerald-400">No suspicious signals detected in this URL.</p>
                ) : (
                  <ul className="space-y-1.5">
                    {urlResult.warnings.map((w, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-slate-900/60 flex items-center justify-center text-[9px] font-bold text-slate-400">{i + 1}</span>
                        {w}
                      </li>
                    ))}
                  </ul>
                )}

                <p className="text-[10px] text-slate-500 pt-1 border-t border-slate-800/50">
                  Rule-based check only · Always verify via official channels before visiting unknown links.
                </p>
              </div>
            );
          })()}

          {/* Quick test URLs */}
          {!urlResult && (
            <div className="space-y-1.5">
              <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Quick test examples</p>
              {[
                'http://paypa1-secure.xyz/login',
                'https://microsoft-login.fishy-domain.top/verify',
                'https://google.com',
              ].map(ex => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => { setUrlInput(ex); setUrlResult(null); }}
                  className="block w-full text-left text-[11px] text-slate-400 font-mono hover:text-cyan-300 px-2 py-1 rounded hover:bg-slate-800 transition-colors truncate"
                >
                  {ex}
                </button>
              ))}
            </div>
          )}
        </div>

      </div>{/* end two-column */}

      {/* ── Main Email Input Form ─────────────────────────────────────────── */}
      <form onSubmit={handleAnalyze} className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-7 shadow-lg space-y-5">
        <div className="flex items-center gap-2 pb-1">
          <Mail className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Email Content Analyzer</h2>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="p-3.5 rounded-lg bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs sm:text-sm flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            <div className="flex-1">
              <span className="font-semibold block mb-0.5">Validation Alert</span>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Sender */}
        <div>
          <label htmlFor="sender-input" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>Sender Address (From) <span className="text-rose-400">*</span></span>
            </span>
            <span className="text-[11px] font-normal text-slate-500 lowercase">e.g. security@paypa1-alert.example</span>
          </label>
          <input
            id="sender-input" type="text" value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="security@paypa1-alert.example"
            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 font-mono placeholder:text-slate-600 transition-colors"
          />
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject-input" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-cyan-400" />
              <span>Email Subject</span>
            </span>
            <span className="text-[11px] font-normal text-slate-500 lowercase">optional</span>
          </label>
          <input
            id="subject-input" type="text" value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Urgent: Your account access has been restricted"
            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors"
          />
        </div>

        {/* Body */}
        <div>
          <label htmlFor="body-input" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Email Message Body <span className="text-rose-400">*</span></span>
            </span>
            <span className="text-[11px] font-normal text-slate-500 lowercase">includes links &amp; message text</span>
          </label>
          <textarea
            id="body-input" rows={7} value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Paste the full email message content here including any URLs or links..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg p-3.5 text-sm text-slate-200 placeholder:text-slate-600 leading-relaxed font-sans transition-colors resize-y"
          />
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Button type="button" variant="ghost" size="sm" icon={RotateCcw} onClick={handleReset} disabled={!sender && !subject && !body}>
            Clear Fields
          </Button>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <Button type="button" variant="secondary" size="md" onClick={() => populateDemo(DEMO_EMAILS[0])}>
              Use Demo Email
            </Button>
            <Button type="submit" variant="primary" size="md" icon={Search} className="flex-1 sm:flex-initial">
              Analyze Email
            </Button>
          </div>
        </div>
      </form>

      {/* Loading Overlay */}
      {isAnalyzing && <LoadingAnalysis onComplete={handleLoadingComplete} />}

    </div>
  );
};

export default Analyze;


