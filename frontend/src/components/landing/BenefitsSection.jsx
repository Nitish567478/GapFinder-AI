import React from 'react';
import {
  Target,
  Clock,
  ShieldCheck,
  Brain,
  CalendarCheck,
  TrendingUp,
  Sparkles
} from 'lucide-react';

export const BenefitsSection = () => {
  const benefits = [
    {
      title: 'Focus on Weak Topics',
      desc: 'Stop wasting 60% of your revision re-reading familiar chapters. Automatically surface your highest-yield gaps first.',
      icon: Target,
      color: 'indigo'
    },
    {
      title: 'Save Revision Time',
      desc: 'Gain 2–3 hours of daily efficiency by studying in order of exam weightage and personal error frequency.',
      icon: Clock,
      color: 'blue'
    },
    {
      title: 'Source-Backed AI Questions',
      desc: 'Every question, answer, and explanation is cited directly to your textbook page. Zero generic LLM hallucinations.',
      icon: ShieldCheck,
      color: 'emerald'
    },
    {
      title: 'Understand Underlying Mistakes',
      desc: 'Go beyond right/wrong. The diagnostic engine explains the specific conceptual misunderstanding behind each error.',
      icon: Brain,
      color: 'rose'
    },
    {
      title: 'Adaptive Study Planning',
      desc: 'Your revision timetable recalculates after every quiz attempt, shifting focus dynamically as your mastery improves.',
      icon: CalendarCheck,
      color: 'amber'
    },
    {
      title: 'Track Measurable Improvement',
      desc: 'Watch weak topics turn into verified strengths with objective accuracy curves and historical attempt analytics.',
      icon: TrendingUp,
      color: 'purple'
    }
  ];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                      
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
            Student Advantages
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Students Choose GapFinder AI
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Designed from cognitive science principles to turn passive reading into verified active retrieval.
          </p>
        </div>

                             
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs hover:shadow-md transition-all space-y-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {b.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
