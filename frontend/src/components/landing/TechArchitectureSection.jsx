import React from 'react';
import {
  FileText,
  Scissors,
  Database,
  Search,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  BookOpen
} from 'lucide-react';

export const TechArchitectureSection = () => {
  const pipeline = [
    {
      step: '01',
      title: 'Uploaded Documents',
      tech: 'PDF / TXT',
      desc: 'Syllabus, lecture notes, textbook chapters, and past examination papers.',
      icon: FileText
    },
    {
      step: '02',
      title: 'Page-Aware Extraction',
      tech: 'PyMuPDF Engine',
      desc: 'Extracts full text while preserving exact page numbers, headers, and section boundaries.',
      icon: Scissors
    },
    {
      step: '03',
      title: 'Semantic Chunking',
      tech: 'Overlapping Windows',
      desc: 'Generates 500-token chunks with 100-token overlap, tagging document metadata.',
      icon: Database
    },
    {
      step: '04',
      title: 'Vector Embeddings',
      tech: 'ChromaDB Persistent',
      desc: 'Stores vector representations with student user_id isolation in persistent storage.',
      icon: Database
    },
    {
      step: '05',
      title: 'Stage A: Retrieval',
      tech: 'Top 3–5 Semantic Chunks',
      desc: 'Retrieves only authenticated student chunks with strict metadata preservation.',
      icon: Search
    },
    {
      step: '06',
      title: 'Stage B: Generation',
      tech: 'Gemini RAG Prompt',
      desc: 'Generates diagnostic questions, grading, and explanations from retrieved evidence only.',
      icon: Cpu
    },
    {
      step: '07',
      title: 'Grounded Citations',
      tech: '[Doc.pdf, Page X]',
      desc: 'Every generated question & explanation links back to the source textbook page.',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="technology" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      
                                    
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
                      
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Strict Retrieval-Augmented Generation (RAG)
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI That Uses Your Study Material, Not Just Its Memory.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Generic LLMs hallucinate exam facts. GapFinder AI enforces a strict two-stage retrieval pipeline: the AI can only generate questions and explanations from your verified uploaded notes.
          </p>
        </div>

                                                      
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {pipeline.slice(0, 4).map((node, idx) => {
            const Icon = node.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 flex flex-col justify-between space-y-3 relative group hover:border-indigo-500/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-indigo-400">{node.step}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-700">
                    {node.tech}
                  </span>
                </div>
                <div>
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-2">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">{node.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{node.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {pipeline.slice(4).map((node, idx) => {
            const Icon = node.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 flex flex-col justify-between space-y-3 relative group hover:border-indigo-500/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-indigo-400">{node.step}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-indigo-300 border border-indigo-700/50 font-bold">
                    {node.tech}
                  </span>
                </div>
                <div>
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-2">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">{node.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{node.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

                                                               
        <div className="bg-slate-800/60 rounded-3xl p-8 border border-slate-700 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
                         
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 text-xs font-bold font-mono">
                Stage A: Deterministic Retrieval
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Strict User Isolation & Semantic Search
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Searches <strong>only</strong> uploaded student materials; never general internet scrapers.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Filters vector searches strictly by authenticated <code>user_id</code> to guarantee privacy.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Retrieves top 3–5 chunks preserving exact <code>filename</code>, <code>page_number</code>, and section offset.</span>
              </li>
            </ul>
          </div>

                         
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-300 text-xs font-bold font-mono">
                Stage B: Grounded Generation
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Zero Hallucination Guarantee
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>Sends <strong>only</strong> retrieved context chunks to Gemini API.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>Every diagnostic question and explanation includes an explicit source citation.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>If relevant material is missing, returns standard refusal: <em>"The uploaded study material does not contain enough information."</em></span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};
