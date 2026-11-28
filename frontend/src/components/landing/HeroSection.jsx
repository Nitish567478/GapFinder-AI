import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Brain,
  FileCheck2,
  CalendarClock,
  CheckCircle2,
  AlertTriangle,
  Flame,
  BookOpen,
  TrendingDown,
  Layers
} from 'lucide-react';

export const HeroSection = ({ onOpenOnboarding }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handlePrimaryAction = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      onOpenOnboarding();
    }
  };

  const handleScrollToHowItWorks = (e) => {
    e.preventDefault();
    const elem = document.querySelector('#how-it-works');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="landing-hero relative pt-8 pb-20 md:pt-16 md:pb-28 overflow-hidden">
                                         
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-50/80 via-blue-50/40 to-transparent -z-10 pointer-events-none blur-3xl opacity-70" />
      <div className="absolute -top-24 right-10 w-80 h-80 rounded-full bg-blue-100/50 -z-10 blur-3xl pointer-events-none" />
      <div className="absolute top-48 -left-20 w-80 h-80 rounded-full bg-indigo-100/40 -z-10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
                                   
          <div className="landing-hero-copy lg:col-span-7 space-y-8 text-center lg:text-left">
            
                                     
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 border border-indigo-200/80 shadow-xs backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
              <span className="text-xs font-semibold text-indigo-900 tracking-wide">
                AI Diagnostic Study Engine · Hackathon PS 2026
              </span>
            </div>

                                
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Stop Studying Everything.{' '}
              <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
                Start Fixing What You Don't Know.
              </span>
            </h1>

                                          
            <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Your personal AI study doctor. Upload your syllabus, notes, textbooks, and past papers. 
              Discover hidden knowledge gaps and get a mathematically optimized revision plan that focuses on what actually matters.
            </p>

                               
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={handlePrimaryAction}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-base shadow-lg shadow-indigo-500/25 transition-all hover:shadow-xl hover:scale-[1.02] cursor-pointer"
              >
                <span>{isAuthenticated ? 'Open Student Dashboard' : 'Start Free Assessment'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <a
                href="#how-it-works"
                onClick={handleScrollToHowItWorks}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base border border-slate-200/90 shadow-xs transition-all hover:border-slate-300 cursor-pointer"
              >
                <span>Explore How It Works</span>
              </a>
            </div>

                                
            <div className="pt-4 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <Brain className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">AI Topic Diagnosis</h4>
                  <p className="text-[11px] text-slate-500">Weak/Medium/Strong triage</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <FileCheck2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Source-Cited Questions</h4>
                  <p className="text-[11px] text-slate-500">Strictly grounded in your notes</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <CalendarClock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Adaptive Revision Plan</h4>
                  <p className="text-[11px] text-slate-500">Fitted to your available hours</p>
                </div>
              </div>
            </div>

          </div>

                                                                             
          <div className="landing-hero-visual lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
                                          
              <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-3xl blur-xl opacity-20 transform -rotate-1" />

                               
              <div className="landing-hero-preview relative bg-white rounded-2xl border border-slate-200/90 shadow-2xl p-6 sm:p-7 space-y-5 text-slate-900">
                
                                     
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm shadow-xs">
                      AV
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm text-slate-900">Alex Vance</span>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Demo Student
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">AP Cell Biology · Exam in 7 Days</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Target Accuracy
                    </span>
                    <span className="text-sm font-black text-indigo-600">80%+</span>
                  </div>
                </div>

                                              
                <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-200/70 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 block">Overall Diagnostic Mastery</span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl font-black text-slate-900">40.0%</span>
                      <span className="text-xs font-bold text-amber-600 flex items-center gap-0.5">
                        <TrendingDown className="w-3.5 h-3.5" /> 3 Knowledge Gaps
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    <span className="px-2 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200 font-bold">
                      1 Weak
                    </span>
                    <span className="px-2 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-200 font-bold">
                      1 Medium
                    </span>
                    <span className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                      0 Strong
                    </span>
                  </div>
                </div>

                                               
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>Topic Diagnosis & Exam Priority</span>
                    <span className="text-indigo-600 font-semibold cursor-pointer">Priority Score</span>
                  </div>

                                         
                  <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-200/90 flex items-start justify-between gap-3 transition-transform hover:scale-[1.01]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                        <h5 className="text-xs font-bold text-slate-900 leading-snug">
                          Photosynthesis & Cellular Respiration
                        </h5>
                      </div>
                      <p className="text-[11px] text-slate-600 pl-4">
                        Misconception: Cyclic photophosphorylation ATP output vs. Calvin cycle
                      </p>
                      <div className="pl-4 flex items-center gap-2 text-[10px] text-slate-500">
                        <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-rose-200 text-rose-700 font-bold">
                          Accuracy: 33.3%
                        </span>
                        <span>Weightage: 30%</span>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-md bg-rose-600 text-white text-[10px] font-black tracking-wide uppercase shrink-0">
                      Weak · Top 1
                    </span>
                  </div>

                                           
                  <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/90 flex items-start justify-between gap-3 transition-transform hover:scale-[1.01]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                        <h5 className="text-xs font-bold text-slate-900 leading-snug">
                          Cell Structure & Organelle Functions
                        </h5>
                      </div>
                      <p className="text-[11px] text-slate-600 pl-4">
                        Occasional confusion on smooth ER detoxification vs. rough ER synthesis
                      </p>
                      <div className="pl-4 flex items-center gap-2 text-[10px] text-slate-500">
                        <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-amber-200 text-amber-700 font-bold">
                          Accuracy: 66.7%
                        </span>
                        <span>Weightage: 20%</span>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-md bg-amber-500 text-white text-[10px] font-black tracking-wide uppercase shrink-0">
                      Medium
                    </span>
                  </div>
                </div>

                                                       
                <div className="pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Today's Prescribed Plan (Day 1 / 7)
                    </span>
                    <span className="text-[11px] font-bold text-indigo-600">120 mins allocated</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-200/80">
                      <div className="flex items-center gap-1.5 font-bold text-indigo-950 text-[11px]">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Core Concept Review</span>
                      </div>
                      <p className="text-[10px] text-indigo-700 mt-1 line-clamp-1">
                        Light-Dependent Reactions [Notes.pdf, p.14]
                      </p>
                      <span className="text-[10px] font-semibold text-slate-500 mt-0.5 block">60 min · Weak</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Targeted Retest</span>
                      </div>
                      <p className="text-[10px] text-slate-600 mt-1 line-clamp-1">
                        5 Diagnostic MCQs & Calculations
                      </p>
                      <span className="text-[10px] font-semibold text-slate-500 mt-0.5 block">45 min · Verify</span>
                    </div>
                  </div>
                </div>

                                               
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono bg-slate-50/50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <span className="flex items-center gap-1 text-slate-600">
                    <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" /> Grounded RAG Citation:
                  </span>
                  <span className="text-indigo-600 font-semibold">[Campbell_Biology_Notes.pdf, p.14]</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
