import React, { useState } from 'react';
import {
  LayoutDashboard,
  Network,
  HelpCircle,
  FileSearch,
  CalendarCheck2,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ShieldCheck,
  Clock,
  ArrowRight
} from 'lucide-react';

export const ProductPreviewSection = ({ onOpenOnboarding }) => {
  const [activeTab, setActiveTab] = useState('gap-report');

  const tabs = [
    { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
    { id: 'topics', label: 'Topic Map', icon: Network },
    { id: 'quiz', label: 'Diagnostic Quiz', icon: HelpCircle },
    { id: 'gap-report', label: 'Gap Report', icon: FileSearch, badge: 'Core Feature' },
    { id: 'revision', label: 'Revision Planner', icon: CalendarCheck2 },
    { id: 'progress', label: 'Progress Analytics', icon: TrendingUp },
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                               
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
            Interactive Product Preview
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Everything You Need to Study Smarter.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every feature in GapFinder AI is purpose-built to eliminate wasted study time and convert blind spots into verifiable exam grades.
          </p>
        </div>

                           
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs shrink-0 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-105'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-black ${
                    isActive ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

                                   
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl text-white">
          <div className="flex items-center justify-between pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs font-mono text-slate-400 ml-2">
                GapFinder SaaS Engine · /app/{activeTab}
              </span>
            </div>
            <span className="text-[11px] font-mono text-indigo-400 uppercase tracking-wider font-semibold">
              Live Mockup Preview
            </span>
          </div>

          <div className="pt-8">
                                    
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-xs text-slate-400">Total Materials</span>
                    <h4 className="text-2xl font-black text-white mt-1">4 Documents</h4>
                    <span className="text-[10px] text-emerald-400">100% Text Extracted</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-xs text-slate-400">Extracted Topics</span>
                    <h4 className="text-2xl font-black text-white mt-1">5 Topics</h4>
                    <span className="text-[10px] text-indigo-400">Mapped to Past Papers</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-xs text-slate-400">Diagnostic Quizzes</span>
                    <h4 className="text-2xl font-black text-white mt-1">4 Completed</h4>
                    <span className="text-[10px] text-slate-400">40.0% Overall Accuracy</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-xs text-slate-400">Active Plan</span>
                    <h4 className="text-2xl font-black text-white mt-1">Day 1 of 7</h4>
                    <span className="text-[10px] text-amber-400">14 Adaptive Tasks</span>
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h5 className="font-bold text-sm text-indigo-200">Recommended Next Action</h5>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Take a 5-question targeted diagnostic quiz on <strong>Photosynthesis (Weak, 33.3%)</strong> to verify concept recovery.
                    </p>
                  </div>
                  <button
                    onClick={onOpenOnboarding}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shrink-0 cursor-pointer shadow-sm"
                  >
                    Start Diagnostic Quiz
                  </button>
                </div>
              </div>
            )}

                                    
            {activeTab === 'topics' && (
              <div className="space-y-4">
                <div className="text-xs text-slate-400 flex justify-between items-center">
                  <span>Extracted Syllabus Structure with Weightage & Past-Paper Recurrence:</span>
                  <span className="text-indigo-400 font-mono">5 Root Topics · 2 Subtopics</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'Photosynthesis & Cellular Respiration', weight: '30%', freq: '4 past questions', sub: ['Light-Dependent Reactions', 'Calvin Cycle & ATP Synthase'], status: 'Weak' },
                    { name: 'Cell Structure & Organelle Functions', weight: '20%', freq: '3 past questions', sub: ['Endoplasmic Reticulum & Golgi', 'Mitochondrial Membrane'], status: 'Medium' },
                    { name: 'Cell Division, Mitosis & Meiosis', weight: '20%', freq: '2 past questions', sub: ['Prophase to Telophase checkpoints'], status: 'Strong' },
                    { name: 'Biomolecules: Proteins, Lipids & Carbohydrates', weight: '15%', freq: '1 past question', sub: ['Enzyme Kinetics & Substrate'], status: 'Not Assessed' },
                  ].map((t, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                      <div className="flex items-center justify-between">
                        <h5 className="font-bold text-sm text-slate-100">{t.name}</h5>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-black ${
                          t.status === 'Weak' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                          t.status === 'Medium' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                          t.status === 'Strong' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                          'bg-slate-700 text-slate-300'
                        }`}>
                          {t.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span>Weightage: <strong className="text-slate-200">{t.weight}</strong></span>
                        <span>•</span>
                        <span>Past Papers: <strong className="text-slate-200">{t.freq}</strong></span>
                      </div>
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {t.sub.map((s, si) => (
                          <span key={si} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

                                          
            {activeTab === 'quiz' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wide">Question 2 of 5</span>
                    <h5 className="font-bold text-sm text-white mt-0.5">Topic: Light-Dependent Reactions</h5>
                  </div>
                  <span className="text-xs font-mono text-slate-400 px-2.5 py-1 rounded bg-slate-800 border border-slate-700">
                    ⏱️ 01:45
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 text-sm text-slate-200">
                  During non-cyclic photophosphorylation in the thylakoid membrane, which terminal electron acceptor receives electrons directly from Ferredoxin-NADP+ reductase?
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {[
                    { opt: 'A', text: 'NADP+ (forming NADPH)', correct: true },
                    { opt: 'B', text: 'ADP (forming ATP directly)', correct: false },
                    { opt: 'C', text: 'Plastoquinone (PQ)', correct: false },
                    { opt: 'D', text: 'Oxygen (forming H2O)', correct: false },
                  ].map((o, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border flex items-center gap-3 ${
                        o.correct
                          ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-200 font-semibold'
                          : 'bg-slate-800/50 border-slate-700 text-slate-300'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-lg bg-slate-700/80 flex items-center justify-center font-bold text-xs">
                        {o.opt}
                      </span>
                      <span>{o.text}</span>
                    </div>
                  ))}
                </div>

                                             
                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-indigo-400" />
                    <span>Verified Grounded Source Citation:</span>
                  </div>
                  <span className="font-mono text-indigo-300 font-bold">[Campbell_Biology_Notes.pdf, Page 14]</span>
                </div>
              </div>
            )}

                                            
            {activeTab === 'gap-report' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                   
                  <div className="p-5 rounded-2xl bg-rose-950/40 border border-rose-800/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        Weak (&lt;50%)
                      </span>
                      <span className="text-xs font-mono font-bold text-rose-400">Priority: 0.200</span>
                    </div>
                    <h5 className="font-extrabold text-sm text-white">
                      Photosynthesis & Cellular Respiration
                    </h5>
                    <p className="text-xs text-rose-200/90 leading-relaxed">
                      <strong>Misconception:</strong> Confused cyclic ATP output with Calvin cycle NADPH requirement.
                    </p>
                    <div className="text-[11px] text-rose-300 pt-2 border-t border-rose-800/40 flex justify-between">
                      <span>Accuracy: <strong>33.3%</strong></span>
                      <span>Exam Weightage: <strong>30%</strong></span>
                    </div>
                  </div>

                                     
                  <div className="p-5 rounded-2xl bg-amber-950/40 border border-amber-800/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Medium (50–79%)
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-400">Priority: 0.066</span>
                    </div>
                    <h5 className="font-extrabold text-sm text-white">
                      Cell Structure & Organelles
                    </h5>
                    <p className="text-xs text-amber-200/90 leading-relaxed">
                      <strong>Misconception:</strong> Occasional confusion between smooth ER lipid synthesis and rough ER protein modification.
                    </p>
                    <div className="text-[11px] text-amber-300 pt-2 border-t border-amber-800/40 flex justify-between">
                      <span>Accuracy: <strong>66.7%</strong></span>
                      <span>Exam Weightage: <strong>20%</strong></span>
                    </div>
                  </div>

                                     
                  <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Strong (≥80%)
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-400">Priority: 0.030</span>
                    </div>
                    <h5 className="font-extrabold text-sm text-white">
                      Cell Division & Mitosis
                    </h5>
                    <p className="text-xs text-emerald-200/90 leading-relaxed">
                      <strong>Solid Mastery:</strong> Excellent comprehension of spindle fiber attachment, checkpoint inhibition, and cytokinesis.
                    </p>
                    <div className="text-[11px] text-emerald-300 pt-2 border-t border-emerald-800/40 flex justify-between">
                      <span>Accuracy: <strong>85.0%</strong></span>
                      <span>Exam Weightage: <strong>20%</strong></span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between text-xs text-slate-300">
                  <span>Deterministic Prioritization: <strong>Priority = (1 - Accuracy) × Exam Weightage</strong></span>
                  <span className="text-indigo-400 font-bold">100% Calculated on Backend</span>
                </div>
              </div>
            )}

                                        
            {activeTab === 'revision' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Active Plan: <strong>7-Day Exam Countdown</strong> (120 min daily budget)</span>
                  <span className="text-emerald-400 font-bold">2 of 14 Tasks Completed</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { day: 'Day 1', title: 'Deep Concept Review: Light Reactions & ATP/NADPH Formation', dur: '60 mins', status: 'Completed', topic: 'Photosynthesis (Weak)' },
                    { day: 'Day 1', title: 'Targeted Diagnostic Retest: 5 Photosynthesis Questions', dur: '30 mins', status: 'Completed', topic: 'Photosynthesis (Weak)' },
                    { day: 'Day 2', title: 'Cell Structure: Smooth vs Rough ER Membrane Functions', dur: '45 mins', status: 'In Progress', topic: 'Cell Structure (Medium)' },
                    { day: 'Day 2', title: 'Genetics Problem Solving: Monohybrid & Dihybrid Crosses', dur: '45 mins', status: 'Pending', topic: 'Genetics' },
                  ].map((task, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-between gap-4 text-xs">
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-1 rounded bg-slate-900 text-indigo-400 font-mono font-bold">
                          {task.day}
                        </span>
                        <div>
                          <h6 className="font-bold text-slate-100">{task.title}</h6>
                          <span className="text-[11px] text-slate-400">{task.topic}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-slate-400">{task.dur}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          task.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                          task.status === 'In Progress' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' :
                          'bg-slate-700 text-slate-400'
                        }`}>
                          {task.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

                                             
            {activeTab === 'progress' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Diagnostic Accuracy Trajectory Across Attempts:</span>
                  <span className="text-emerald-400 font-bold">+28% Gain Since Baseline</span>
                </div>

                <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700 space-y-4">
                  <div className="flex items-end justify-between h-40 gap-4 pt-4 border-b border-slate-700/80 px-4">
                    {[
                      { attempt: 'Attempt 1 (Baseline)', score: '40%', height: '40%' },
                      { attempt: 'Attempt 2', score: '52%', height: '52%' },
                      { attempt: 'Attempt 3', score: '64%', height: '64%' },
                      { attempt: 'Attempt 4 (Latest)', score: '78%', height: '78%' },
                    ].map((bar, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-xs font-bold text-indigo-300 font-mono">{bar.score}</span>
                        <div
                          style={{ height: bar.height }}
                          className="w-full max-w-[48px] rounded-t-lg bg-gradient-to-t from-indigo-600 to-blue-500 transition-all hover:brightness-110"
                        />
                        <span className="text-[10px] text-slate-400 text-center truncate max-w-[80px]">
                          {bar.attempt}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center text-xs pt-2">
                    <div className="p-2.5 rounded-lg bg-slate-900/60">
                      <span className="text-slate-400 block text-[10px]">Total Answered</span>
                      <strong className="text-white text-base">20 Questions</strong>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/60">
                      <span className="text-slate-400 block text-[10px]">Weak Topics Fixed</span>
                      <strong className="text-emerald-400 text-base">2 Concepts</strong>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/60">
                      <span className="text-slate-400 block text-[10px]">Study Hours Saved</span>
                      <strong className="text-indigo-400 text-base">6.5 Hours</strong>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
