import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { CitationBadge } from '../components/CitationBadge';
import { quizApi, topicApi, getErrorMessage } from '../services/api';
import {
  HelpCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
  Layers,
  Send,
  ShieldCheck,
  BookOpen
} from 'lucide-react';

export const DiagnosticQuiz = () => {
  const [topics, setTopics] = useState([]);
  const [selectedTopicId, setSelectedTopicId] = useState('');
  const [numQuestions, setNumQuestions] = useState(3);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const navigate = useNavigate();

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

                          
  useEffect(() => {
    let interval = null;
    if (activeQuiz && !submitting) {
      interval = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeQuiz, submitting]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleGenerateQuiz = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setElapsedSeconds(0);
    try {
      const topicIds = selectedTopicId ? [selectedTopicId] : null;
      const quiz = await quizApi.generate(topicIds, numQuestions);
      setActiveQuiz(quiz);
      setCurrentQIndex(0);
      const initialAnswers = {};
      quiz.questions.forEach((q) => {
        initialAnswers[q.id] = '';
      });
      setAnswers(initialAnswers);
    } catch (err) {
      setError(getErrorMessage(err, 'Quiz generation failed. Verify materials are indexed.'));
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmitQuiz = async () => {
    const formattedAnswers = Object.entries(answers).map(([qId, ans]) => ({
      question_id: qId,
      student_answer: ans || ''
    }));

    const unanswered = formattedAnswers.filter((a) => !a.student_answer.trim()).length;
    if (unanswered > 0) {
      const confirmSubmit = window.confirm(
        `You have ${unanswered} unanswered question(s). Are you sure you want to submit your diagnostic assessment?`
      );
      if (!confirmSubmit) return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const result = await quizApi.submit(activeQuiz.id, formattedAnswers);
      navigate(`/quiz/results/${result.attempt_id}`, { state: { result } });
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to submit quiz. Please try again.'));
      setSubmitting(false);
    }
  };

                                      
  if (!activeQuiz) {
    return (
      <AppLayout
        title="Diagnostic Quiz Generator"
        subtitle="Generate grounded diagnostic questions to probe concept mastery and identify blind spots."
        breadcrumbs={[
          { name: 'Workspace', href: '/dashboard' },
          { name: 'Diagnostic Quiz' }
        ]}
      >
        <div className="max-w-2xl mx-auto space-y-6 pt-4">
          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold shadow-xs">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Configure Diagnostic Assessment
                </h2>
                <p className="text-xs text-slate-500">
                  All questions are strictly synthesized from your uploaded syllabus and lecture notes.
                </p>
              </div>
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleGenerateQuiz} className="space-y-5">
                                            
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide block">
                  Select Target Topic (or All Topics):
                </label>
                <select
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="">Comprehensive Assessment (All Syllabus Topics)</option>
                  {topics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} (Exam Weight: {Math.round((t.exam_weightage || 0.2) * 100)}%)
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-400">
                  Select a specific weak topic to perform a targeted retest.
                </p>
              </div>

                                         
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">Questions to Generate:</span>
                  <span className="text-indigo-600 font-bold font-mono">{numQuestions} Questions</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="10"
                  value={numQuestions}
                  onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>2 Questions (Quick Check)</span>
                  <span>5 Questions</span>
                  <span>10 Questions (Full Diagnostic)</span>
                </div>
              </div>

                                          
              <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 space-y-1.5 text-xs text-indigo-950">
                <div className="flex items-center gap-1.5 font-bold text-indigo-900">
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <span>Strict RAG Generation Protocol</span>
                </div>
                <p className="text-[11px] text-indigo-800 leading-relaxed">
                  Stage A retrieves top relevant chunks from your documents. Stage B synthesizes questions with verified page citations. Never hallucinated.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Diagnostic Quiz</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </AppLayout>
    );
  }

                                              
  const currentQuestion = activeQuiz.questions[currentQIndex];
  const progressPercent = ((currentQIndex + 1) / activeQuiz.questions.length) * 100;
  const answeredCount = Object.values(answers).filter((a) => a && a.trim()).length;

  return (
    <AppLayout
      title={activeQuiz.title || 'Diagnostic Assessment'}
      subtitle="Answer with precision. Citations prove questions are grounded in your materials."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Diagnostic Quiz', href: '/quiz' },
        { name: `Question ${currentQIndex + 1}` }
      ]}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        
                               
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 font-mono font-bold text-xs flex items-center justify-center">
              {currentQIndex + 1}/{activeQuiz.questions.length}
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Progress: {answeredCount} of {activeQuiz.questions.length} Answered
              </span>
              <div className="w-32 sm:w-48 h-1.5 rounded-full bg-slate-100 overflow-hidden mt-1">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="bg-indigo-600 h-full transition-all"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs font-bold text-slate-700">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{formatTimer(elapsedSeconds)}</span>
            </div>

            <button
              onClick={handleSubmitQuiz}
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Quiz</span>
                </>
              )}
            </button>
          </div>
        </div>

                             
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-6">
          
                                       
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
              {currentQuestion.topic_name || 'Subject Topic'}
            </span>
            <span className="text-xs font-mono font-semibold text-slate-400">
              {currentQuestion.question_type === 'mcq' ? 'Multiple Choice' : 'Short Answer'}
            </span>
          </div>

                               
          <div className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
            {currentQuestion.question_text}
          </div>

                                        
          {currentQuestion.question_type === 'mcq' && currentQuestion.options ? (
            <div className="space-y-3 pt-2">
              {currentQuestion.options.map((opt, oIdx) => {
                const optKey = ['A', 'B', 'C', 'D'][oIdx] || String(oIdx + 1);
                const isSelected = answers[currentQuestion.id] === opt;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => handleAnswerChange(currentQuestion.id, opt)}
                    className={`w-full p-4 rounded-2xl border text-left text-sm font-medium transition-all flex items-center gap-3.5 cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50/80 border-indigo-600 text-indigo-950 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold font-mono text-xs shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {optKey}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-slate-700 block">
                Your Answer / Explanation:
              </label>
              <textarea
                rows={4}
                value={answers[currentQuestion.id] || ''}
                onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                placeholder="Type your explanation or concise answer here..."
                className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500 font-mono"
              />
            </div>
          )}

                                                                 
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="text-slate-500 font-semibold flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              Source Material Grounding:
            </span>
            <CitationBadge citation={currentQuestion.citation} />
          </div>

                                                 
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentQIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentQIndex === 0}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors flex items-center gap-1.5 disabled:opacity-30 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <div className="flex gap-1.5 overflow-x-auto">
              {activeQuiz.questions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentQIndex(i)}
                  className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    currentQIndex === i
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : answers[activeQuiz.questions[i].id]
                      ? 'bg-indigo-100 text-indigo-800'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            {currentQIndex < activeQuiz.questions.length - 1 ? (
              <button
                onClick={() => setCurrentQIndex((prev) => Math.min(activeQuiz.questions.length - 1, prev + 1))}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                disabled={submitting}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Finish & Submit</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

      </div>
    </AppLayout>
  );
};
