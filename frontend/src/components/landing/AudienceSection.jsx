import React from 'react';
import { School, GraduationCap, Award, ArrowRight, CheckCircle2 } from 'lucide-react';

export const AudienceSection = ({ onOpenOnboarding }) => {
  const audiences = [
    {
      title: 'School Students',
      target: 'Class 9–12 · Board Exams',
      desc: 'Master dense curriculum requirements for CBSE, ICSE, GCSE, and AP exams. Find the single concept in a chapter holding back your score.',
      highlights: [
        'Syllabus topic mapping',
        'Board exam question weightage',
        'Clear, jargon-free explanations'
      ],
      icon: School,
      color: 'blue'
    },
    {
      title: 'College Students',
      target: 'University Semesters & Midterms',
      desc: 'Upload 300-page slide decks, professor lecture notes, and reference textbooks. Filter signal from noise during intense exam weeks.',
      highlights: [
        'Dense multi-document indexing',
        'Exact textbook page citations',
        'Adaptive time-boxed revision'
      ],
      icon: GraduationCap,
      color: 'indigo'
    },
    {
      title: 'Competitive Exam Aspirants',
      target: 'JEE, NEET, GATE, UPSC, GRE, SAT',
      desc: 'In negative-marking exams, guessing is fatal. Identify subtle trick patterns and high-recurrence past paper concepts before test day.',
      highlights: [
        'Past-paper frequency analysis',
        'Misconception root-cause triage',
        'High-yield priority ranking'
      ],
      icon: Award,
      color: 'purple'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                      
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
            Tailored For High Stakes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Who Can Use GapFinder AI?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Whether preparing for high school finals or national competitive admissions, GapFinder AI adapts to your syllabus.
          </p>
        </div>

                                     
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {audiences.map((aud, idx) => {
            const Icon = aud.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50/80 rounded-3xl p-8 border border-slate-200 flex flex-col justify-between hover:border-indigo-300 hover:shadow-lg transition-all group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-indigo-600 flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide block">
                      {aud.target}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      {aud.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {aud.desc}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-200/60">
                    {aud.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-4">
                  <button
                    onClick={onOpenOnboarding}
                    className="w-full py-2.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-800 hover:text-indigo-600 font-semibold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Start Diagnostic Assessment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
