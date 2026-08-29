import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Search, 
  History, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  FileCheck,
  Calendar,
  Share2,
  Check
} from 'lucide-react';
import Button from '../components/Button';
import RiskScore from '../components/RiskScore';
import EmailPreview from '../components/EmailPreview';
import SignalCard from '../components/SignalCard';
import SafetyActions from '../components/SafetyActions';
import EmptyState from '../components/EmptyState';
import { getAnalysisById } from '../services/api';

export const Result = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [analysis, setAnalysis] = useState(location.state?.analysis || null);
  const [loading, setLoading] = useState(!location.state?.analysis);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // If state already had analysis and matches id, we don't need to re-fetch
    if (analysis && (!id || analysis.id === id)) {
      setLoading(false);
      return;
    }

    if (id) {
      setLoading(true);
      getAnalysisById(id).then((res) => {
        setAnalysis(res);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [id]);

  const handleCopySummary = () => {
    if (!analysis) return;
    const summaryText = `Phishing Detective Report:
Result: ${analysis.classification} (${analysis.riskScore}/100 - ${analysis.riskLevel})
Sender: ${analysis.email?.sender}
Subject: ${analysis.email?.subject}
Explanation: ${analysis.primaryExplanation}`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="py-20 text-center max-w-md mx-auto">
        <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-400 font-mono">Loading analysis results...</p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="py-16 px-4">
        <EmptyState
          icon={ShieldAlert}
          title="Analysis Not Found"
          description="The requested email analysis could not be located in local memory or history."
          actionText="Analyze an Email"
          actionIcon={Search}
          onAction={() => navigate('/analyze')}
          secondaryActionText="Go to History"
          onSecondaryAction={() => navigate('/history')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-6 sm:py-10 px-4 space-y-8">
      
      {/* Top Bar / Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono mb-1">
            <Link to="/history" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
              <History className="w-3.5 h-3.5" />
              <span>History</span>
            </Link>
            <span>/</span>
            <span className="text-slate-200 truncate max-w-[200px] sm:max-w-xs">
              {analysis.email?.subject || 'Email Analysis'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            Email Analysis Result
          </h1>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Button
            size="sm"
            variant="secondary"
            icon={copied ? Check : Share2}
            onClick={handleCopySummary}
          >
            {copied ? "Copied Report" : "Copy Report"}
          </Button>

          <Link to="/analyze">
            <Button size="sm" variant="primary" icon={Search}>
              Analyze Another
            </Button>
          </Link>
        </div>
      </div>

      {/* Top Split Layout: Desktop Left (Email Preview) & Right (Risk Score Card) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Email Preview (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Analyzed Message
            </h3>
            <span className="text-xs text-slate-500 font-mono">
              {analysis.formattedDate}
            </span>
          </div>
          
          <EmailPreview email={analysis.email} signals={analysis.signals} />
        </div>

        {/* Right: Risk Score Card (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Detection Assessment
          </h3>

          <RiskScore
            score={analysis.riskScore}
            classification={analysis.classification}
            riskLevel={analysis.riskLevel}
            riskTheme={analysis.riskTheme}
            explanation={analysis.primaryExplanation}
          />
        </div>

      </div>

      {/* Signal Breakdown Section (3 Cards) */}
      <div className="space-y-4 pt-2">
        <div className="border-b border-slate-800 pb-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">
            Signal Breakdown
          </h2>
          <p className="text-xs text-slate-400">
            Individual inspection scores across sender credibility, embedded hyperlinks, and language tone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <SignalCard type="sender" data={analysis.signals?.sender} />
          <SignalCard type="links" data={analysis.signals?.links} />
          <SignalCard type="language" data={analysis.signals?.language} />
        </div>
      </div>

      {/* "Why This Email Was Flagged" Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-slate-100 font-bold text-base sm:text-lg">
          <FileCheck className="w-5 h-5 text-cyan-400" />
          <h3>Why This Email Was Flagged</h3>
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          Our rule-based evaluation flagged the following indicators:
        </p>

        <div className="space-y-2">
          {analysis.flaggedReasons?.map((reason, index) => (
            <div
              key={index}
              className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-950/80 border border-slate-850 text-xs sm:text-sm text-slate-200"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
              <span className="leading-snug">{reason}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-400 pt-2 border-t border-slate-800/80 italic">
          These signals together determine the cumulative risk classification.
        </p>
      </div>

      {/* "What Should You Do?" Action Guidance Box */}
      <SafetyActions actions={analysis.safetyActions} riskTheme={analysis.riskTheme} />

      {/* Bottom return bar */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <Link to="/analyze">
          <Button variant="ghost" size="sm" icon={ArrowLeft}>
            Analyze Another Email
          </Button>
        </Link>
        <Link to="/history">
          <Button variant="secondary" size="sm" icon={History}>
            View All History
          </Button>
        </Link>
      </div>

    </div>
  );
};

export default Result;

