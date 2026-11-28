import React, { useState, useEffect } from 'react';
import { AppLayout } from '../components/AppLayout';
import { CitationBadge } from '../components/CitationBadge';
import { tutorApi, topicApi, getErrorMessage } from '../services/api';
import {
  MessageSquareQuote,
  Send,
  Sparkles,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  FileText,
  ShieldCheck,
  Bot,
  User,
  ArrowRight
} from 'lucide-react';

export const ExplainTopic = () => {
  const [topics, setTopics] = useState([]);
  const [selectedTopicId, setSelectedTopicId] = useState('');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([
    {
      id: 1,
      question: "Where do the light-dependent reactions of photosynthesis take place?",
      answer: "The light-dependent reactions take place across the thylakoid membrane within chloroplasts. Photons of light are absorbed by chlorophyll pigments in Photosystems II and I, driving electron transport to generate ATP and NADPH, releasing O2 as a byproduct.",
      citations: [{ filename: "Campbell_Biology_Notes.pdf", page_number: 14, section_heading: "3.2 Light Reactions" }],
      isGrounded: true,
      chunksUsed: 3,
      timestamp: "10:30 AM"
    }
  ]);

  useEffect(() => {
    const loadTopics = async () => {
      try {
        const data = await topicApi.list();
        setTopics(data);
      } catch (err) {
        console.error("Failed to load topics:", err);
      }
    };
    loadTopics();
  }, []);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    const currentQuestion = question.trim();
    setQuestion('');
    setLoading(true);

    try {
      const resp = await tutorApi.ask(currentQuestion, selectedTopicId || null);
      setHistory((prev) => [
        {
          id: Date.now(),
          question: currentQuestion,
          answer: resp.answer,
          citations: resp.citations || [],
          isGrounded: resp.is_grounded,
          chunksUsed: resp.context_chunks_used,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        ...prev
      ]);
    } catch (err) {
      setHistory((prev) => [
        {
          id: Date.now(),
          question: currentQuestion,
          answer: getErrorMessage(err, 'Could not retrieve an explanation. Please try again.'),
          citations: [],
          isGrounded: false,
          chunksUsed: 0,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        ...prev
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggest = (text) => {
    setQuestion(text);
  };

  return (
    <AppLayout
      title="Explain This Topic"
      subtitle="Grounded AI study assistant. Answers are strictly synthesized from your uploaded notes and textbooks."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Explain This Topic' }
      ]}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        
                                                  
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0">
              Focus Topic Context:
            </span>
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="flex-1 sm:w-64 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="">All Uploaded Documents</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Strict RAG Mode: Zero Hallucinations</span>
          </div>
        </div>

                                        
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
          <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] shrink-0">
            Suggested Prompts:
          </span>
          {[
            'Explain light-dependent vs light-independent reactions',
            'What is the difference between smooth and rough ER?',
            'How do spindle checkpoints function during mitosis?'
          ].map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSuggest(prompt)}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 text-slate-600 hover:text-indigo-600 text-xs shrink-0 transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

                                  
        <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-3">
          <form onSubmit={handleAsk} className="flex gap-3">
            <textarea
              rows={2}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a conceptual question about your syllabus or study notes..."
              className="flex-1 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500 resize-none font-sans"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 shrink-0"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Ask Assistant</span>
                </>
              )}
            </button>
          </form>
        </div>

                                              
        <div className="space-y-4">
          {history.map((msg) => (
            <div
              key={msg.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs space-y-4"
            >
                              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">Student Question</span>
                    <span className="text-[10px] text-slate-400 font-mono">{msg.timestamp}</span>
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-800 leading-snug">
                    {msg.question}
                  </h4>
                </div>
              </div>

                                       
              <div className="pl-11 space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="p-1 rounded-md bg-indigo-50 text-indigo-600">
                    <Bot className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-xs font-bold text-indigo-950">Grounded AI Tutor</span>
                  {msg.isGrounded ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                      Grounded in {msg.chunksUsed || 3} Chunks
                    </span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold border border-amber-200">
                      Material Notice
                    </span>
                  )}
                </div>

                <div className="text-sm text-slate-700 leading-relaxed font-sans whitespace-pre-line">
                  {msg.answer}
                </div>

                                        
                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-2 flex flex-wrap items-center gap-2 border-t border-slate-100">
                    <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-indigo-600" /> Grounded Source:
                    </span>
                    {msg.citations.map((c, ci) => (
                      <CitationBadge key={ci} citation={c} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </AppLayout>
  );
};
