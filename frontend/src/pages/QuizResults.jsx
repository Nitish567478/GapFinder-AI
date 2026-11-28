import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { CitationBadge } from '../components/CitationBadge';
import { quizApi } from '../services/api';
import {
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  FileSearch,
  ArrowRight,
  TrendingUp,
  Award,
  BookOpen,
  CalendarCheck,
  RefreshCw,
  Sparkles
} from 'lucide-react';

export const QuizResults = () => {
  const { attemptId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [result, setResult] = useState(location.state?.result || null);
  const [loading, setLoading] = useState(!result);

  useEffect(() => {
    if (!result) {
      quizApi.getAttempts().then((attempts) => {
        const found = attempts.find((a) => a.id === attemptId);
        if (found) {
          setResult({
            attempt_id: found.id,
            quiz_id: found.quiz_id,
            total_questions: found.total_questions,
            correct_answers: found.correct_answers,
            accuracy_pct: found.accuracy_pct,
            results: []
          });
        }
        setLoading(false);
      });
    }
  }, [attemptId, result]);

  if (loading) {
    return (
      <AppLayout title="Quiz Evaluation">
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3">
          <div className="w-8 h-8 border-3 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Evaluating responses & updating knowledge gaps...</p>
        </div>
      </AppLayout>
    );
  }

  const accuracy = result?.accuracy_pct ?? 0;
  const isStrong = accuracy >= 80;
  const isMedium = accuracy >= 50 && accuracy < 80;
  const isWeak = accuracy < 50;

  const resultsList = result?.results || [];

  return (
    <AppLayout
      title="Diagnostic Evaluation & Results"
      subtitle="Answers graded deterministically. Accuracy immediately updates your Gap Report."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Diagnostic Quiz', href: '/quiz' },
        { name: 'Evaluation Results' }
      ]}
    >
      <div className="max-w-4xl mx-auto space-y-8">
        
                                       
        <div className="p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
              isStrong ? 'bg-emerald-100 text-emerald-800' :
              isMedium ? 'bg-amber-100 text-amber-800' :
              'bg-rose-100 text-rose-800'
            }`}>
              {isStrong ? 'Verified Mastery (Strong)' :
               isMedium ? 'Partially Understood (Medium)' :
               'Knowledge Gap Detected (Weak)'}
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {result?.correct_answers} of {result?.total_questions} Questions Correct
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 max-w-lg">
              {isStrong
                ? 'Excellent understanding of core mechanisms. This topic is now classified as Strong in your Gap Report.'
                : 'Specific misconceptions were detected. Your personalized revision plan and Gap Report have been automatically updated.'}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 border border-slate-200 shrink-0 min-w-[150px]">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Diagnostic Score
            </span>
            <div className={`text-4xl font-black font-mono mt-1 ${
              isStrong ? 'text-emerald-600' :
              isMedium ? 'text-amber-600' :
              'text-rose-600'
            }`}>
              {accuracy.toFixed(0)}%
            </div>
            <span className="text-[11px] text-slate-500 font-semibold mt-0.5">
              Accuracy Triage
            </span>
          </div>
        </div>

                                     
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-indigo-50/80 rounded-2xl border border-indigo-100">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Gap report and adaptive revision schedule have been recalculated.</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/quiz')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 transition-colors cursor-pointer"
            >
              Take Another Quiz
            </button>

            <button
              onClick={() => navigate('/gap-report')}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>View Updated Gap Report</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

                                                    
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
            Detailed Question Review & Citations
          </h3>

          {resultsList.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-500">
              Detailed question explanations recorded in persistent attempt history.
            </div>
          ) : (
            resultsList.map((q, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl bg-white border-2 shadow-2xs space-y-4 transition-all ${
                  q.is_correct ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                        q.is_correct
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {q.topic_name || 'Question'}
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider ${
                      q.is_correct
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {q.is_correct ? 'Correct' : 'Incorrect'}
                  </span>
                </div>

                <div className="text-sm font-bold text-slate-900 leading-snug">
                  {q.question_text}
                </div>

                                         
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className={`p-3 rounded-xl border ${
                    q.is_correct ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950' : 'bg-rose-50/60 border-rose-200 text-rose-950'
                  }`}>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block mb-0.5">
                      Your Answer:
                    </span>
                    <span className="font-semibold">{q.student_answer || '(No answer provided)'}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block mb-0.5">
                      Correct Answer:
                    </span>
                    <span className="font-semibold">{q.correct_answer}</span>
                  </div>
                </div>

                                   
                {q.explanation && (
                  <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900 block mb-0.5">Diagnostic Explanation:</strong>
                    {q.explanation}
                  </div>
                )}

                                         
                {q.citation && (
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                    <span className="text-slate-500 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> Source Citation:
                    </span>
                    <CitationBadge citation={q.citation} />
                  </div>
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </AppLayout>
  );
};
