import React from 'react';
import { Stethoscope, CheckCircle2, AlertOctagon, Calendar, Sparkles, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';

export const SolutionSection = ({ onOpenOnboarding }) => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                               
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
            The Intelligent Solution
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Meet Your AI-Powered Study Doctor.
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            GapFinder AI doesn't just answer your questions. It discovers the questions you <span className="font-semibold text-slate-900">should</span> be asking.
          </p>
        </div>

                                                                    
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
                                           
          <div className="lg:col-span-5 space-y-8">
            
                                
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-xs border border-indigo-100">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900">
                  1. Diagnose Your Understanding
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Generates rigorous diagnostic MCQs and short-answer prompts specifically tailored to probe your grasp of underlying principles, not surface recall.
                </p>
              </div>
            </div>

                                
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 shadow-xs border border-rose-100">
                <AlertOctagon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900">
                  2. Identify Your Weakest Topics
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Evaluates answers deterministically to classify topics into Weak (&lt;50%), Medium (50–79%), and Strong (≥80%), extracting specific conceptual misconceptions.
                </p>
              </div>
            </div>

                                
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-xs border border-blue-100">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900">
                  3. Prescribe a Personalized Revision Plan
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Builds a daily calendar allocating study blocks proportional to topic weakness and past-paper exam weightage, strictly respecting your available hours.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenOnboarding}
                className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer group"
              >
                <span>Experience the full diagnostic workflow</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

                                                            
          <div className="lg:col-span-7">
            <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-2xl border border-slate-800 relative overflow-hidden">
              
                                              
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between pb-5 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="font-bold text-sm text-white">Live Diagnostic Gap Report</h4>
                    <p className="text-xs text-slate-400">Deterministic Misconception Analysis</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                  Evidence-Based
                </span>
              </div>

                                            
              <div className="my-6 space-y-4">
                <div className="bg-slate-800/80 rounded-xl p-5 border border-slate-700/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span className="font-bold text-sm text-slate-100">
                        Photosynthesis & Cellular Respiration
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      Weak · 33.3%
                    </span>
                  </div>

                  <div className="text-xs space-y-2 pt-1">
                    <div className="text-slate-300 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                      <span className="text-rose-400 font-semibold block text-[11px] uppercase tracking-wider mb-1">
                        Diagnosed Misconception:
                      </span>
                      Student confused cyclic photophosphorylation (producing only ATP) with non-cyclic photophosphorylation (producing both ATP and NADPH required for the Calvin cycle).
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                      <span>Exam Weightage: <strong className="text-slate-200">30%</strong></span>
                      <span>Priority Score: <strong className="text-rose-400 font-mono">0.200</strong></span>
                    </div>
                  </div>

                                           
                  <div className="flex items-center gap-2 text-xs text-indigo-300 pt-2 border-t border-slate-700/50">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Source Evidence: <strong className="font-mono text-slate-200">[Campbell_Biology_Notes.pdf, p.14]</strong></span>
                  </div>
                </div>

                                         
                <div className="bg-indigo-950/40 rounded-xl p-4 border border-indigo-800/40 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block">
                      AI Prescribed Action
                    </span>
                    <span className="text-xs font-semibold text-slate-200">
                      Allocate 60 mins on Day 1 for Light Reactions + 5 Targeted MCQs
                    </span>
                  </div>
                  <span className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold text-xs shrink-0 shadow-sm">
                    Plan Updated
                  </span>
                </div>
              </div>

              <div className="text-center pt-2">
                <span className="text-xs text-slate-400">
                  Deterministic Priority Formula: <code className="text-indigo-400 font-mono">(1 - Accuracy) × Exam Weightage</code>
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
