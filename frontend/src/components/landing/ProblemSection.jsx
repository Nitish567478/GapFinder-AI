import React from 'react';
import { Layers, HelpCircle, CalendarX2, ArrowRight, Clock, AlertCircle, Compass } from 'lucide-react';

export const ProblemSection = () => {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                              
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200/80">
            The Study Efficiency Paradox
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Studying More Doesn't Always Mean Learning More.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Most students study blindly: re-reading familiar chapters and highlighting paragraphs without knowing which concepts will cost them marks on exam day.
          </p>
        </div>

                                    
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
                                                     
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xl group-hover:scale-105 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Studying Everything Equally
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Students waste precious study hours repeatedly reviewing topics they already understand, burning out before reaching difficult chapters that require focused cognitive effort.
              </p>
            </div>

                                       
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Familiar Chapter (Mastered)</span>
                  <span className="text-rose-600 font-bold">4.5 hrs spent</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full w-[80%]" />
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-semibold text-slate-700">Difficult Concept (Unsolved)</span>
                  <span className="text-slate-400 font-medium">45 min spent</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-slate-400 rounded-full w-[25%]" />
                </div>
                <span className="text-[10px] text-slate-500 italic block text-center pt-1">
                  Result: Inverted effort vs. actual exam return
                </span>
              </div>
            </div>
          </div>

                                               
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xl group-hover:scale-105 transition-transform">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Hidden Knowledge Gaps
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Passive reading creates a dangerous illusion of competence. Students don't discover which concepts they actually misunderstood until seeing low marks on their graded exam sheet.
              </p>
            </div>

                                       
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="bg-amber-50/60 rounded-xl p-4 border border-amber-200/70 space-y-2">
                <div className="flex items-start gap-2 text-xs">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">The Iceberg Dilemma</span>
                    <span className="text-slate-600 text-[11px]">
                      Top 20%: Definitions memorized by heart.
                    </span>
                    <span className="text-amber-800 font-semibold text-[11px] block mt-0.5">
                      Submerged 80%: Hidden conceptual misconceptions and question trap patterns.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

                                                           
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xl group-hover:scale-105 transition-transform">
                <CalendarX2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                No Personalized Strategy
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Traditional generic timetables allocate equal hours per day, ignoring syllabus weightage, question frequency, and your personal weakness profile.
              </p>
            </div>

                                       
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-700">
                  <span className="font-semibold">Unprioritized Study</span>
                  <span className="text-rose-600 font-bold">High Exam Risk</span>
                </div>
                <div className="p-2 rounded bg-white border border-slate-200 text-[11px] text-slate-600 space-y-1">
                  <div className="flex justify-between">
                    <span>Topic A (Exam Weight: 35%)</span>
                    <span className="text-rose-600 font-bold">Unreviewed</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Topic B (Exam Weight: 5%)</span>
                    <span>3 Hours Spent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
