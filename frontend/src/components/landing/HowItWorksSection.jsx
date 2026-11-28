import React, { useState } from 'react';
import {
  UploadCloud,
  Network,
  HelpCircle,
  FileSearch,
  CalendarCheck2,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  FileText,
  Sparkles,
  BookOpen
} from 'lucide-react';

export const HowItWorksSection = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      number: '01',
      title: 'Upload Your Materials',
      subtitle: 'Syllabus, Notes, & Past Papers',
      icon: UploadCloud,
      color: 'indigo',
      description:
        'Upload your syllabus, lecture notes, textbook chapters, and past examination papers in PDF or TXT format. PyMuPDF extracts full text while preserving page numbers and source metadata.',
      preview: {
        badge: 'Multi-Document Ingestion',
        details: [
          'AP_Biology_Syllabus.pdf · Syllabus Categorized',
          'Campbell_Biology_Notes.pdf · Study Material (Page 1-45)',
          'Cell_Biology_Past_Paper_2023.pdf · 10 Exam Questions Extracted'
        ]
      }
    },
    {
      id: 2,
      number: '02',
      title: 'Build Your Topic Map',
      subtitle: 'Automated Topic Hierarchy & Weights',
      icon: Network,
      color: 'blue',
      description:
        'AI extracts root topics and subtopics from your syllabus, maps past-paper questions to concepts, and calculates exam weightage and frequency based on historical recurrence.',
      preview: {
        badge: 'Syllabus Knowledge Graph',
        details: [
          'Root Topic: Cell Structure & Organelles (Weightage: 20%)',
          'Root Topic: Photosynthesis & Respiration (Weightage: 30%)',
          'Root Topic: Genetics & Molecular Biology (Weightage: 25%)'
        ]
      }
    },
    {
      id: 3,
      number: '03',
      title: 'Take a Diagnostic Quiz',
      subtitle: 'Strictly Grounded Adaptive Questions',
      icon: HelpCircle,
      color: 'purple',
      description:
        'AI retrieves the top 3–5 relevant chunks from your documents and generates diagnostic MCQs and short-answer questions with exact textbook source citations. No hallucinations.',
      preview: {
        badge: 'Grounded Stage-B Generation',
        details: [
          'Question: "Where do the light-dependent reactions take place?"',
          'Citation: [Campbell_Biology_Notes.pdf, p.14, Section 3.2]',
          'Format: 4-Option Multiple Choice with Explanation'
        ]
      }
    },
    {
      id: 4,
      number: '04',
      title: 'Discover Your Knowledge Gaps',
      subtitle: 'Deterministic Weak / Medium / Strong Triage',
      icon: FileSearch,
      color: 'rose',
      description:
        'Your quiz answers are evaluated for semantic depth. The system calculates topic accuracy and computes a deterministic Priority Score: (1 - Accuracy) × Exam Weightage.',
      preview: {
        badge: 'Gap Diagnostic Triage',
        details: [
          'Weak (<50%): Photosynthesis (Accuracy: 33.3%, Priority: 0.200)',
          'Medium (50-79%): Organelles (Accuracy: 66.7%, Priority: 0.066)',
          'Strong (≥80%): Mitosis (Accuracy: 85.0%, Mastered)'
        ]
      }
    },
    {
      id: 5,
      number: '05',
      title: 'Get Your Revision Plan',
      subtitle: 'Optimized to Your Available Study Hours',
      icon: CalendarCheck2,
      color: 'emerald',
      description:
        'Input your remaining exam days and daily available study hours. GapFinder AI generates an adaptive schedule prioritizing high-weightage weak topics without exceeding your time limit.',
      preview: {
        badge: 'Adaptive Schedule Generator',
        details: [
          'Available: 7 Days Remaining · 120 Minutes/Day',
          'Day 1: 60 min Photosynthesis Review + 30 min Practice Quiz',
          'Day 2: 45 min Organelle Synthesis + 45 min Genetics Drill'
        ]
      }
    },
    {
      id: 6,
      number: '06',
      title: 'Retest and Improve',
      subtitle: 'Dynamic Recalculation & Mastery Tracking',
      icon: RefreshCw,
      color: 'teal',
      description:
        'Complete scheduled revision sessions and take targeted retests. The diagnostic engine dynamically recalculates topic accuracy, updates your Gap Report, and shifts focus to remaining gaps.',
      preview: {
        badge: 'Closed-Loop Learning Mastery',
        details: [
          'Photosynthesis retest: Accuracy improved 33% → 82%',
          'Status upgraded: Weak ➔ Strong',
          'Revision schedule automatically updated for next highest priority'
        ]
      }
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                      
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
            End-To-End Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your Journey From Confusion to Confidence.
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            A scientifically designed six-step diagnostic loop that turns unstructured study notes into verified exam mastery.
          </p>
        </div>

                                   
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs shrink-0 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20 scale-105'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>{step.number}</span>
                <span className="hidden sm:inline">{step.title}</span>
              </button>
            );
          })}
        </div>

                                         
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
                                         
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl font-black text-indigo-600 font-mono">
                  {steps[activeStep].number}
                </span>
                <div className="h-6 w-[2px] bg-slate-200" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Step {activeStep + 1} of 6
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {steps[activeStep].title}
              </h3>

              <p className="text-sm font-semibold text-indigo-600">
                {steps[activeStep].subtitle}
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                {steps[activeStep].description}
              </p>

              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  <span>Next Step: {steps[(activeStep + 1) % steps.length].title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

                                           
            <div className="lg:col-span-5">
              <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-lg space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-bold text-indigo-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {steps[activeStep].preview.badge}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Live Engine Trace</span>
                </div>

                <div className="space-y-2.5">
                  {steps[activeStep].preview.details.map((item, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs font-mono text-slate-200 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 text-[11px] text-slate-400 font-mono text-right">
                  Phase status: <span className="text-emerald-400 font-bold">100% Deterministic</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
