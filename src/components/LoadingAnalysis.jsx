import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, Circle, ShieldCheck } from 'lucide-react';

const STEPS = [
  { id: 1, label: "Reading email content and headers", duration: 350 },
  { id: 2, label: "Checking sender address and spoofing patterns", duration: 400 },
  { id: 3, label: "Scanning embedded links & target domains", duration: 400 },
  { id: 4, label: "Analyzing language urgency & verification triggers", duration: 400 },
  { id: 5, label: "Calculating demo risk score & generating breakdown", duration: 300 },
];

export const LoadingAnalysis = ({ onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    let timeoutId;
    
    if (currentStepIndex < STEPS.length) {
      timeoutId = setTimeout(() => {
        setCurrentStepIndex((prev) => prev + 1);
      }, STEPS[currentStepIndex].duration);
    } else {
      // Completed all steps
      timeoutId = setTimeout(() => {
        if (onComplete) onComplete();
      }, 300);
    }

    return () => clearTimeout(timeoutId);
  }, [currentStepIndex, onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-850 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Header with animated spinner */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Loader2 className="w-5 h-5 animate-spin" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">
              Analyzing Email Signals...
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Running heuristic demo pipeline
            </p>
          </div>
        </div>

        {/* Step-by-step checklist */}
        <div className="space-y-3.5">
          {STEPS.map((step, index) => {
            const isFinished = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const isPending = index > currentStepIndex;

            return (
              <div
                key={step.id}
                className={`flex items-center gap-3 text-xs sm:text-sm transition-all duration-300 ${
                  isFinished
                    ? 'text-slate-300'
                    : isCurrent
                    ? 'text-cyan-300 font-semibold'
                    : 'text-slate-500 opacity-60'
                }`}
              >
                {isFinished ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-400 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-600 shrink-0" />
                )}

                <span className="leading-snug">{step.label}</span>
              </div>
            );
          })}
        </div>

        {/* Subtle status footer */}
        <div className="mt-6 pt-4 border-t border-slate-850 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <span>Progress: {Math.min(100, Math.round(((currentStepIndex) / STEPS.length) * 100))}%</span>
          <span>Phishing Detective v1.0</span>
        </div>

      </div>
    </div>
  );
};

export default LoadingAnalysis;

