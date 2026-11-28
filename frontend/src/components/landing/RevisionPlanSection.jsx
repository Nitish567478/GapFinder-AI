import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  AlertTriangle,
  ArrowRight,
  Flame,
  Sparkles,
  Sliders
} from 'lucide-react';

export const RevisionPlanSection = ({ onOpenOnboarding }) => {
  const [daysRemaining, setDaysRemaining] = useState(7);
  const [dailyHours, setDailyHours] = useState(2.0);

  const sampleTasks = [
    {
      day: 'Day 1',
      title: 'Light-Dependent Reactions & Photophosphorylation Review',
      topic: 'Photosynthesis (Weak · Weight 30%)',
      duration: 60,
      status: 'completed',
      citation: '[Campbell_Notes.pdf, p.14]'
    },
    {
      day: 'Day 1',
      title: 'Targeted Diagnostic Retest: 5 Photosynthesis Questions',
      topic: 'Photosynthesis (Weak)',
      duration: 30,
      status: 'completed',
      citation: '[Past_Paper_2023.pdf, Q3, Q5]'
    },
    {
      day: 'Day 2',
      title: 'Smooth vs. Rough Endoplasmic Reticulum Synthesis & Trafficking',
      topic: 'Cell Structure (Medium · Weight 20%)',
      duration: 45,
      status: 'in_progress',
      citation: '[Campbell_Notes.pdf, p.8]'
    },
    {
      day: 'Day 2',
      title: 'Past-Paper Organelle Questions & Misconception Review',
      topic: 'Cell Structure (Medium)',
      duration: 45,
      status: 'pending',
      citation: '[Past_Paper_2023.pdf, Q1, Q2]'
    },
    {
      day: 'Day 3',
      title: 'Mendelian Genetics: Monohybrid & Dihybrid Cross Problem Drill',
      topic: 'Genetics (Not Assessed · Weight 25%)',
      duration: 60,
      status: 'pending',
      citation: '[Genetics_Notes.pdf, p.22]'
    },
    {
      day: 'Day 3',
      title: 'Enzyme Kinetics & Allosteric Regulation Review',
      topic: 'Biomolecules (Not Assessed · Weight 15%)',
      duration: 45,
      status: 'pending',
      citation: '[Biomolecules_Summary.pdf, p.4]'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                      
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
            Adaptive Time-Bounded Scheduling
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your Time. Your Weaknesses. Your Study Plan.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Never waste time guessing what to study tomorrow. GapFinder AI creates a balanced revision schedule strictly respecting your available daily minutes.
          </p>
        </div>

                                                          
        <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
                                          
            <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <Sliders className="w-5 h-5 text-indigo-600" />
                <h4 className="font-bold text-sm text-slate-900">Adaptive Planner Parameters</h4>
              </div>

                                              
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-600">Exam Countdown:</span>
                  <span className="text-indigo-600 font-bold font-mono">{daysRemaining} Days</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={daysRemaining}
                  onChange={(e) => setDaysRemaining(parseInt(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>1 day</span>
                  <span>14 days</span>
                  <span>30 days</span>
                </div>
              </div>

                                           
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-600">Daily Study Budget:</span>
                  <span className="text-indigo-600 font-bold font-mono">{dailyHours} Hours ({Math.round(dailyHours * 60)} min)</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="8.0"
                  step="0.5"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>30 mins</span>
                  <span>2 hours</span>
                  <span>8 hours</span>
                </div>
              </div>

                                              
              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200/80 space-y-1.5 text-xs text-indigo-950">
                <div className="flex items-center gap-1.5 font-bold text-indigo-900">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  <span>Mathematical Constraint</span>
                </div>
                <p className="text-[11px] leading-relaxed text-indigo-800">
                  The schedule algorithm guarantees daily allocated task durations never exceed your specified {Math.round(dailyHours * 60)} minutes.
                </p>
              </div>

              <button
                onClick={onOpenOnboarding}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Generate Plan for My Exam</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

                                                    
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-base text-slate-900">
                    Calculated Revision Queue
                  </h4>
                  <p className="text-xs text-slate-500">
                    Prioritizing: 🔴 Weak Topics ➔ 🟡 Medium Topics ➔ High Exam Weightage
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                  Total Tasks: 14 Tasks
                </span>
              </div>

              <div className="space-y-3">
                {sampleTasks.map((task, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-transform hover:scale-[1.01]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-mono text-xs font-bold shrink-0 mt-0.5">
                        {task.day}
                      </span>
                      <div className="space-y-0.5">
                        <h5 className="font-bold text-sm text-slate-900 leading-snug">
                          {task.title}
                        </h5>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="text-indigo-600 font-semibold">{task.topic}</span>
                          <span>•</span>
                          <span className="font-mono text-slate-400">{task.citation}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-slate-100">
                      <span className="text-xs font-semibold text-slate-600 flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {task.duration} min
                      </span>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                        task.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                        task.status === 'in_progress' ? 'bg-indigo-100 text-indigo-800' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {task.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center pt-2">
                <span className="text-xs text-slate-500">
                  ⚡ Schedule automatically adapts after every diagnostic quiz submission.
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
