import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { GapStatusBadge } from '../components/GapStatusCard';
import { CitationBadge } from '../components/CitationBadge';
import { gapReportApi, revisionPlanApi, getErrorMessage } from '../services/api';
import {
  FileSearch,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Filter,
  ArrowUpDown,
  BookOpen,
  CalendarCheck,
  TrendingUp,
  RefreshCw,
  HelpCircle,
  Layers,
  ShieldCheck,
  Flame,
  Check
} from 'lucide-react';

export const GapReport = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('PRIORITY');
  const [daysRemaining, setDaysRemaining] = useState(7);
  const [dailyHours, setDailyHours] = useState(2.0);
  const [generatingPlan, setGeneratingPlan] = useState(false);
  const [planSuccess, setPlanSuccess] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchReport = async () => {
    try {
      const data = await gapReportApi.getLatest();
      setReport(data);
    } catch (err) {
      console.error("Gap Report fetch error:", err);
      setError(getErrorMessage(err, 'No gap reports available yet.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    setGeneratingPlan(true);
    setPlanSuccess(false);
    try {
      await revisionPlanApi.generate(daysRemaining, dailyHours);
      setPlanSuccess(true);
      setTimeout(() => {
        navigate('/revision-plan');
      }, 1000);
    } catch (err) {
      alert(getErrorMessage(err, 'Failed to generate revision plan'));
    } finally {
      setGeneratingPlan(false);
    }
  };

  if (loading) {
    return (
      <AppLayout title="Diagnostic Gap Report">
        <div className="flex flex-col items-center justify-center min-h-[450px] space-y-3">
          <div className="w-8 h-8 border-3 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Evaluating diagnostic evidence & knowledge gaps...</p>
        </div>
      </AppLayout>
    );
  }

  const topicResults = report?.topic_results || [];

              
  const filteredTopics = topicResults.filter((t) => {
    if (filter === 'ALL') return true;
    if (filter === 'WEAK') return t.status === 'Weak';
    if (filter === 'MEDIUM') return t.status === 'Medium';
    if (filter === 'STRONG') return t.status === 'Strong';
    if (filter === 'NOT_ASSESSED') return t.status === 'Not Assessed';
    return true;
  });

            
  const sortedTopics = [...filteredTopics].sort((a, b) => {
    if (sortBy === 'PRIORITY') {
      return (b.priority_score || 0) - (a.priority_score || 0);
    }
    if (sortBy === 'ACCURACY_ASC') {
      return (a.accuracy_pct || 0) - (b.accuracy_pct || 0);
    }
    if (sortBy === 'WEIGHTAGE_DESC') {
      return (b.exam_weightage || 0) - (a.exam_weightage || 0);
    }
    return 0;
  });

                    
  const weakTopics = sortedTopics.filter(t => t.status === 'Weak');
  const mediumTopics = sortedTopics.filter(t => t.status === 'Medium');
  const strongTopics = sortedTopics.filter(t => t.status === 'Strong');
  const notAssessedTopics = sortedTopics.filter(t => t.status === 'Not Assessed');

  const weakCount = report?.weak_count ?? weakTopics.length;
  const mediumCount = report?.medium_count ?? mediumTopics.length;
  const strongCount = report?.strong_count ?? strongTopics.length;
  const notAssessedCount = report?.not_assessed_count ?? notAssessedTopics.length;
  const totalAssessed = weakCount + mediumCount + strongCount;

                              
  const totalCorrect = topicResults.reduce((acc, t) => acc + (t.correct_count || 0), 0);
  const totalAttempted = topicResults.reduce((acc, t) => acc + (t.attempted_count || 0), 0);
  const overallAccuracy = totalAttempted > 0 ? (totalCorrect / totalAttempted) * 100 : 0;

  return (
    <AppLayout
      title="Your Knowledge Gap Report"
      subtitle="Discover exactly what you know and what needs improvement with grounded source evidence."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Gap Report' }
      ]}
    >
      <div className="space-y-8 max-w-6xl mx-auto">
        
                                             
        <div className="p-7 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-96 bg-gradient-to-l from-indigo-500/15 via-purple-500/5 to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Flagship Diagnostic Engine · Hackathon PS 2026</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Evidence-Based Knowledge Deficit Analysis
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              Every topic is deterministically evaluated using the formula{' '}
              <code className="text-indigo-300 font-mono font-bold bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                Priority Score = (1 - Accuracy) × Exam Weightage
              </code>.
              Topics with low accuracy and high exam importance are prioritized for immediate remediation.
            </p>
          </div>

                                        
          <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Overall Accuracy
              </span>
              <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">
                {overallAccuracy.toFixed(1)}%
              </div>
              <span className="text-[10px] text-slate-400">{totalAttempted} Questions Graded</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-rose-950/40 border border-rose-800/50">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300 block">
                Weak Topics
              </span>
              <div className="text-xl sm:text-2xl font-black text-rose-400 font-mono mt-1">
                {weakCount}
              </div>
              <span className="text-[10px] text-rose-300/80">&lt;50% · Critical</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-950/40 border border-amber-800/50">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                Medium Topics
              </span>
              <div className="text-xl sm:text-2xl font-black text-amber-400 font-mono mt-1">
                {mediumCount}
              </div>
              <span className="text-[10px] text-amber-300/80">50%–79% · Practice</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-800/50">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">
                Strong Topics
              </span>
              <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1">
                {strongCount}
              </div>
              <span className="text-[10px] text-emerald-300/80">≥80% · Mastered</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Not Assessed
              </span>
              <div className="text-xl sm:text-2xl font-black text-slate-300 font-mono mt-1">
                {notAssessedCount}
              </div>
              <span className="text-[10px] text-slate-400">Needs Quiz</span>
            </div>
          </div>
        </div>

                                       
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
          
                         
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mr-1 shrink-0">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            {[
              { id: 'ALL', label: 'All Topics', count: topicResults.length },
              { id: 'WEAK', label: 'Weak', count: weakCount, color: 'text-rose-700 bg-rose-50 border-rose-200' },
              { id: 'MEDIUM', label: 'Medium', count: mediumCount, color: 'text-amber-700 bg-amber-50 border-amber-200' },
              { id: 'STRONG', label: 'Strong', count: strongCount, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
              { id: 'NOT_ASSESSED', label: 'Not Assessed', count: notAssessedCount, color: 'text-slate-600 bg-slate-100 border-slate-200' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer border ${
                  filter === f.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{f.label}</span>
                <span className="ml-1.5 font-mono text-[11px] opacity-80">({f.count})</span>
              </button>
            ))}
          </div>

                               
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5" /> Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="PRIORITY">Highest Priority Score First</option>
              <option value="ACCURACY_ASC">Lowest Accuracy First</option>
              <option value="WEIGHTAGE_DESC">Highest Exam Weightage First</option>
            </select>
          </div>

        </div>

                                                    

                                               
        {(filter === 'ALL' || filter === 'WEAK') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b-2 border-rose-200">
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-rose-500" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Critical Knowledge Gaps (Weak Topics · Below 50% Accuracy)
                </h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
                {weakTopics.length} Topic{weakTopics.length === 1 ? '' : 's'} Requiring Immediate Remediation
              </span>
            </div>

            {weakTopics.length === 0 ? (
              <div className="p-6 text-center bg-rose-50/40 rounded-2xl border border-dashed border-rose-200 text-xs text-rose-700 font-medium">
                No weak topics found under this filter. Great job!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {weakTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="bg-white rounded-2xl p-6 border-2 border-rose-300 shadow-sm hover:border-rose-500 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 block mb-0.5">
                            High Yield Deficit
                          </span>
                          <h4 className="text-base font-extrabold text-slate-900 leading-snug">
                            {topic.topic_name}
                          </h4>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg text-xs font-black font-mono bg-rose-100 text-rose-800 border border-rose-200 shrink-0">
                          {topic.accuracy_pct?.toFixed(1) || '0.0'}%
                        </span>
                      </div>

                                                             
                      <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200 text-xs text-rose-950 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 block">
                          Diagnosed Conceptual Misconception:
                        </span>
                        <p className="leading-relaxed">
                          {topic.diagnostic_reason || "Frequent errors in underlying conceptual mechanics."}
                        </p>
                      </div>

                                            
                      <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                          <span className="text-[10px] text-slate-400 block">SCORE</span>
                          <strong className="text-slate-800 font-mono">
                            {topic.correct_count} / {topic.attempted_count}
                          </strong>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                          <span className="text-[10px] text-slate-400 block">EXAM WEIGHT</span>
                          <strong className="text-slate-800 font-mono">
                            {Math.round((topic.exam_weightage || 0.2) * 100)}%
                          </strong>
                        </div>
                        <div className="p-2 rounded-lg bg-rose-50 border border-rose-200/80">
                          <span className="text-[10px] text-rose-600 block">PRIORITY</span>
                          <strong className="text-rose-700 font-mono font-bold">
                            {(topic.priority_score || 0).toFixed(3)}
                          </strong>
                        </div>
                      </div>

                                             
                      {topic.citations && topic.citations.length > 0 && (
                        <div className="pt-2">
                          <span className="text-[10px] font-bold text-slate-400 block mb-1">
                            Grounded Textbook Reference:
                          </span>
                          <CitationBadge citation={topic.citations[0]} />
                        </div>
                      )}
                    </div>

                                                  
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        onClick={() => navigate('/tutor')}
                        className="text-xs font-bold text-slate-600 hover:text-indigo-600 transition-colors"
                      >
                        Explain Concepts
                      </button>

                      <button
                        onClick={() => navigate('/quiz')}
                        className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Retest Topic</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

                                                         
        {(filter === 'ALL' || filter === 'MEDIUM') && (
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between pb-2 border-b-2 border-amber-200">
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-amber-500" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Partially Understood (Medium Topics · 50% to 79% Accuracy)
                </h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                {mediumTopics.length} Topic{mediumTopics.length === 1 ? '' : 's'} Needing Targeted Practice
              </span>
            </div>

            {mediumTopics.length === 0 ? (
              <div className="p-6 text-center bg-amber-50/40 rounded-2xl border border-dashed border-amber-200 text-xs text-amber-700 font-medium">
                No medium topics found under this filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {mediumTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="bg-white rounded-2xl p-6 border-2 border-amber-300 shadow-sm hover:border-amber-500 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 block mb-0.5">
                            Borderline Mastery
                          </span>
                          <h4 className="text-base font-extrabold text-slate-900 leading-snug">
                            {topic.topic_name}
                          </h4>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg text-xs font-black font-mono bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                          {topic.accuracy_pct?.toFixed(1) || '0.0'}%
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
                          Diagnostic Observation:
                        </span>
                        <p className="leading-relaxed">
                          {topic.diagnostic_reason || "Core definitions understood, but occasional errors on complex application questions."}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                          <span className="text-[10px] text-slate-400 block">SCORE</span>
                          <strong className="text-slate-800 font-mono">
                            {topic.correct_count} / {topic.attempted_count}
                          </strong>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                          <span className="text-[10px] text-slate-400 block">EXAM WEIGHT</span>
                          <strong className="text-slate-800 font-mono">
                            {Math.round((topic.exam_weightage || 0.2) * 100)}%
                          </strong>
                        </div>
                        <div className="p-2 rounded-lg bg-amber-50 border border-amber-200/80">
                          <span className="text-[10px] text-amber-700 block">PRIORITY</span>
                          <strong className="text-amber-800 font-mono font-bold">
                            {(topic.priority_score || 0).toFixed(3)}
                          </strong>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        Target: Push to 80%+ Strong
                      </span>
                      <button
                        onClick={() => navigate('/quiz')}
                        className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Practice Questions</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

                                                   
        {(filter === 'ALL' || filter === 'STRONG') && (
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between pb-2 border-b-2 border-emerald-200">
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Verified Foundations (Strong Topics · 80%+ Accuracy)
                </h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {strongTopics.length} Topic{strongTopics.length === 1 ? '' : 's'} Fully Mastered
              </span>
            </div>

            {strongTopics.length === 0 ? (
              <div className="p-6 text-center bg-emerald-50/40 rounded-2xl border border-dashed border-emerald-200 text-xs text-emerald-700 font-medium">
                No strong topics recorded yet. Keep revising and retesting!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {strongTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="bg-white rounded-2xl p-6 border-2 border-emerald-300 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 block mb-0.5">
                            Exam Ready
                          </span>
                          <h4 className="text-base font-extrabold text-slate-900 leading-snug">
                            {topic.topic_name}
                          </h4>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg text-xs font-black font-mono bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                          {topic.accuracy_pct?.toFixed(1) || '0.0'}%
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                          Verified Mastery:
                        </span>
                        <p className="leading-relaxed">
                          {topic.diagnostic_reason || "Exceptional conceptual clarity across definitions, mechanisms, and tricky exam questions."}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-center text-xs pt-1">
                        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                          <span className="text-[10px] text-slate-400 block">SCORE</span>
                          <strong className="text-slate-800 font-mono">
                            {topic.correct_count} / {topic.attempted_count}
                          </strong>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                          <span className="text-[10px] text-slate-400 block">EXAM WEIGHT</span>
                          <strong className="text-slate-800 font-mono">
                            {Math.round((topic.exam_weightage || 0.2) * 100)}%
                          </strong>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span>Status: Safe for final review recap</span>
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> High Confidence
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

                                      
        {(filter === 'ALL' || filter === 'NOT_ASSESSED') && notAssessedTopics.length > 0 && (
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between pb-2 border-b-2 border-slate-200">
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-slate-400" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Unassessed Topics (No Quiz Attempts Recorded)
                </h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700">
                {notAssessedTopics.length} Topic{notAssessedTopics.length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {notAssessedTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {topic.topic_name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Exam Weightage: {Math.round((topic.exam_weightage || 0.2) * 100)}%
                    </p>
                  </div>
                  <button
                    onClick={() => navigate('/quiz')}
                    className="w-full py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 font-bold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Take Diagnostic Quiz</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

                                                                               
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white border border-indigo-800 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 block mb-1">
                Prescriptive Intelligence
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Generate Adaptive Revision Plan From These Gaps
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                The algorithm automatically converts this diagnostic triage into an actionable daily study timetable, scheduling your {weakCount} weak topic{weakCount === 1 ? '' : 's'} first without exceeding your daily budget.
              </p>
            </div>
          </div>

          <form onSubmit={handleCreatePlan} className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Days Remaining Before Exam:
              </label>
              <input
                type="number"
                min="1"
                max="60"
                value={daysRemaining}
                onChange={(e) => setDaysRemaining(parseInt(e.target.value) || 7)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-mono text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Available Daily Study Hours:
              </label>
              <input
                type="number"
                min="0.5"
                max="12"
                step="0.5"
                value={dailyHours}
                onChange={(e) => setDailyHours(parseFloat(e.target.value) || 2.0)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-mono text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={generatingPlan}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {generatingPlan ? (
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : planSuccess ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Plan Generated! Redirecting...</span>
                  </>
                ) : (
                  <>
                    <span>Generate Revision Schedule</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

      </div>
    </AppLayout>
  );
};
