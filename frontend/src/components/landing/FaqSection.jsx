import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'What is GapFinder AI?',
      a: 'GapFinder AI is an academic diagnostic SaaS platform that acts as your personal AI study doctor. It analyzes your uploaded syllabus, notes, textbooks, and past papers to identify hidden conceptual knowledge gaps, generate source-cited diagnostic quizzes, and build an adaptive revision schedule tailored to your available study hours.'
    },
    {
      q: 'How does AI identify my weak topics?',
      a: 'After you take a diagnostic quiz, GapFinder AI calculates your exact accuracy (Correct Answers / Attempted Questions × 100) per topic. Topics below 50% accuracy are classified as Weak, 50% to below 80% as Medium, and 80%+ as Strong. The engine also analyzes incorrect responses to diagnose specific misconceptions and calculates a deterministic Priority Score: (1 - Accuracy) × Exam Weightage.'
    },
    {
      q: 'Which file formats are supported for document upload?',
      a: 'GapFinder AI natively supports PDF and TXT documents. When you upload files, our PyMuPDF document processor extracts text page-by-page, preserving headers, section numbers, and source page metadata for grounded citations.'
    },
    {
      q: 'Does the AI generate questions from my own study materials?',
      a: 'Yes, strictly! GapFinder AI does not invent generic questions from internet memory. It uses a strict two-stage Retrieval-Augmented Generation (RAG) architecture: it first searches your uploaded documents for relevant concept chunks and sends only those chunks to the Gemini AI model to generate questions and explanations.'
    },
    {
      q: 'What is RAG (Retrieval-Augmented Generation)?',
      a: 'RAG is an AI architecture that separates retrieval from generation. Stage A searches only your uploaded documents to find the top 3–5 most relevant text chunks. Stage B sends only those retrieved chunks to the AI model to create questions and explanations. This guarantees that answers are grounded in your actual syllabus and eliminates hallucinations.'
    },
    {
      q: 'Are source citations provided for generated questions?',
      a: 'Yes. Every generated diagnostic question, explanation, and grounded tutor response includes an exact citation badge specifying the source document filename, page number, and section (for example: [Campbell_Biology_Notes.pdf, p.14]).'
    },
    {
      q: 'Can I customize my revision schedule?',
      a: 'Yes. You can enter your remaining days before the examination and your available study hours per day. GapFinder AI automatically allocates study tasks proportional to topic priority without ever exceeding your daily time budget.'
    },
    {
      q: 'Does my progress get saved across sessions?',
      a: 'Yes. All student accounts, uploaded documents, extracted topic trees, quiz attempts, answer evaluations, gap reports, and revision tasks are stored persistently in our secure database.'
    },
    {
      q: 'Can I retake diagnostic quizzes to improve my score?',
      a: 'Yes. Whenever you study a weak topic, you can generate a new diagnostic quiz. As soon as you submit your answers, the engine recalculates your topic accuracy, updates your Gap Report, and automatically shifts your revision plan to the next highest-priority topic.'
    },
    {
      q: 'Is my uploaded study material private and isolated?',
      a: 'Absolutely. Vector searches and document chunks are isolated strictly by your authenticated user_id. No student can ever view, search, or access documents uploaded by another user.'
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
                      
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Everything you need to know about how GapFinder AI analyzes, diagnoses, and plans your revision.
          </p>
        </div>

                          
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-900 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-mono font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  <span className="text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5 text-indigo-600" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
                    <p className="pl-9">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
