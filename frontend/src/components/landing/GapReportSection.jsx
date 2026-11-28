import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  TrendingDown,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  BookOpen
} from 'lucide-react';

export const GapReportSection = ({ onOpenOnboarding }) => {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                      
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200/80">
            The Flagship Engine
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Know Exactly Where You Stand.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            The Diagnostic Gap Report is the most important feature of GapFinder AI. It transforms ambiguous quiz scores into deterministic, evidence-based triage.
          </p>
        </div>

                                             
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
                                  
          <div className="bg-white rounded-3xl border-2 border-rose-300 p-7 shadow-lg flex flex-col justify-between relative overflow-hidden group hover:border-rose-500 transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 rounded-bl-full pointer-events-none" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-black tracking-wide uppercase">
                  Weak (&lt;50% Accuracy)
                </span>
                <span className="text-xs font-mono font-bold text-rose-600">Priority: 0.200</span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                Needs Focused Revision
              </h3>

              <div className="bg-rose-50/70 p-3.5 rounded-xl border border-rose-200/70 text-xs text-rose-950 space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>Photosynthesis & Respiration</span>
                  <span className="font-mono text-rose-700">33.3% Accuracy</span>
                </div>
                <p className="text-[11px] text-rose-800 leading-relaxed">
                  <strong>Diagnostic Reason:</strong> Student repeatedly confused cyclic electron flow with non-cyclic Calvin cycle inputs.
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex justify-between">
                  <span>Questions Attempted:</span>
                  <strong className="text-slate-900">3 Questions</strong>
                </div>
                <div className="flex justify-between">
                  <span>Correct / Incorrect:</span>
                  <span className="font-semibold text-rose-600">1 Correct, 2 Incorrect</span>
                </div>
                <div className="flex justify-between">
                  <span>Exam Weightage:</span>
                  <strong className="text-slate-900 font-mono">30% (High Yield)</strong>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100">
              <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wide block mb-1">
                Prescribed Next Step:
              </span>
              <p className="text-xs text-slate-600">
                60 min re-read of [Campbell_Notes.pdf, p.14] + 3 retest questions.
              </p>
            </div>
          </div>

                                    
          <div className="bg-white rounded-3xl border-2 border-amber-300 p-7 shadow-lg flex flex-col justify-between relative overflow-hidden group hover:border-amber-500 transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-bl-full pointer-events-none" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black tracking-wide uppercase">
                  Medium (50–79% Accuracy)
                </span>
                <span className="text-xs font-mono font-bold text-amber-600">Priority: 0.066</span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                Needs Additional Practice
              </h3>

              <div className="bg-amber-50/70 p-3.5 rounded-xl border border-amber-200/70 text-xs text-amber-950 space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>Cell Structure & Organelles</span>
                  <span className="font-mono text-amber-700">66.7% Accuracy</span>
                </div>
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  <strong>Diagnostic Reason:</strong> Solid grasp of nucleus and mitochondria, but tripped on ER lipid detoxification questions.
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex justify-between">
                  <span>Questions Attempted:</span>
                  <strong className="text-slate-900">3 Questions</strong>
                </div>
                <div className="flex justify-between">
                  <span>Correct / Incorrect:</span>
                  <span className="font-semibold text-amber-600">2 Correct, 1 Incorrect</span>
                </div>
                <div className="flex justify-between">
                  <span>Exam Weightage:</span>
                  <strong className="text-slate-900 font-mono">20% (Medium Yield)</strong>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100">
              <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wide block mb-1">
                Prescribed Next Step:
              </span>
              <p className="text-xs text-slate-600">
                30 min practice on organelle membrane structures and past-paper MCQs.
              </p>
            </div>
          </div>

                                    
          <div className="bg-white rounded-3xl border-2 border-emerald-300 p-7 shadow-lg flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500 transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full pointer-events-none" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black tracking-wide uppercase">
                  Strong (≥80% Accuracy)
                </span>
                <span className="text-xs font-mono font-bold text-emerald-600">Priority: 0.030</span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                Currently Well Understood
              </h3>

              <div className="bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-200/70 text-xs text-emerald-950 space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>Mitosis & Cell Division</span>
                  <span className="font-mono text-emerald-700">85.0% Accuracy</span>
                </div>
                <p className="text-[11px] text-emerald-800 leading-relaxed">
                  <strong>Diagnostic Status:</strong> Excellent mastery of chromosomal alignment and cell cycle checkpoints. Zero review urgency.
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex justify-between">
                  <span>Questions Attempted:</span>
                  <strong className="text-slate-900">4 Questions</strong>
                </div>
                <div className="flex justify-between">
                  <span>Correct / Incorrect:</span>
                  <span className="font-semibold text-emerald-600">4 Correct, 0 Incorrect</span>
                </div>
                <div className="flex justify-between">
                  <span>Exam Weightage:</span>
                  <strong className="text-slate-900 font-mono">20% (Medium Yield)</strong>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100">
              <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide block mb-1">
                Prescribed Next Step:
              </span>
              <p className="text-xs text-slate-600">
                Maintain mastery. Re-assess during final 24-hour pre-exam recap.
              </p>
            </div>
          </div>

        </div>

                                       
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-slate-900">
              Deterministic Priority Calculation
            </h4>
            <p className="text-xs text-slate-600">
              The revision engine ranks topics mathematically so high-weightage weak topics always get scheduled first.
            </p>
          </div>
          <div className="px-5 py-3 rounded-xl bg-slate-900 text-white font-mono text-sm font-bold shadow-xs">
            Priority Score = (1 - Accuracy) × Exam Weightage
          </div>
        </div>

      </div>
    </section>
  );
};
