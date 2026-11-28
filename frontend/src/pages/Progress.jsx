import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { getErrorMessage, progressApi, quizApi } from '../services/api';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const STATUS_COLORS = {
  Weak: '#ef4444',
  Medium: '#f59e0b',
  Strong: '#10b981',
  'Not Assessed': '#94a3b8',
};
const EMPTY_ATTEMPTS = [];

const getTimestamp = (value) => {
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : 0;
};

const formatDate = (value) => {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

const EmptyChart = ({ children }) => (
  <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-5 text-center">
    <p className="max-w-sm text-xs leading-relaxed text-slate-500">{children}</p>
  </div>
);

const MetricCard = ({ label, value, detail, icon: Icon, tone = 'indigo' }) => {
  const tones = {
    indigo: 'text-indigo-600 bg-indigo-50',
    rose: 'text-rose-600 bg-rose-50',
    emerald: 'text-emerald-700 bg-emerald-50',
    slate: 'text-slate-700 bg-slate-100',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</span>
          <p className="mt-2 text-2xl font-black tracking-tight text-slate-900">{value}</p>
        </div>
        <span className={`rounded-xl p-2.5 ${tones[tone]}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{detail}</p>
    </div>
  );
};

export const Progress = () => {
  const [overview, setOverview] = useState(null);
  const [topicTrends, setTopicTrends] = useState(null);
  const [attempts, setAttempts] = useState(null);
  const [loadErrors, setLoadErrors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const loadAll = async () => {
      const results = await Promise.allSettled([
        progressApi.getOverview(),
        progressApi.getTopicTrends(),
        quizApi.getAttempts(),
      ]);
      if (!active) return;

      const errors = [];
      const [overviewResult, topicsResult, attemptsResult] = results;

      if (overviewResult.status === 'fulfilled') {
        setOverview(overviewResult.value);
      } else {
        errors.push(`Progress summary: ${getErrorMessage(overviewResult.reason)}`);
      }

      if (topicsResult.status === 'fulfilled' && Array.isArray(topicsResult.value)) {
        setTopicTrends(topicsResult.value);
      } else if (topicsResult.status === 'rejected') {
        errors.push(`Topic progress: ${getErrorMessage(topicsResult.reason)}`);
      } else {
        errors.push('Topic progress: The response format was unexpected.');
        setTopicTrends([]);
      }

      if (attemptsResult.status === 'fulfilled' && Array.isArray(attemptsResult.value)) {
        setAttempts(attemptsResult.value);
      } else if (attemptsResult.status === 'rejected') {
        errors.push(`Quiz history: ${getErrorMessage(attemptsResult.reason)}`);
      } else {
        errors.push('Quiz history: The response format was unexpected.');
        setAttempts([]);
      }

      setLoadErrors(errors);
      setLoading(false);
    };

    loadAll();
    return () => {
      active = false;
    };
  }, []);

  const attemptList = attempts ?? EMPTY_ATTEMPTS;
  const chronologicalAttempts = useMemo(
    () => [...attemptList].sort((a, b) => getTimestamp(a.submitted_at) - getTimestamp(b.submitted_at)),
    [attemptList],
  );
  const recentAttempts = useMemo(
    () => [...attemptList].sort((a, b) => getTimestamp(b.submitted_at) - getTimestamp(a.submitted_at)),
    [attemptList],
  );

  const lineChartData = chronologicalAttempts.flatMap((attempt, index) => {
    const accuracy = Number(attempt.accuracy_pct);
    if (!Number.isFinite(accuracy)) return [];
    return [{
      attempt: `Quiz #${index + 1}`,
      accuracy,
      title: attempt.quiz_title || `Diagnostic Quiz #${index + 1}`,
      score: `${attempt.correct_answers ?? 0}/${attempt.total_questions ?? 0}`,
    }];
  });

  const topicStatusById = new Map(
    (overview?.topic_accuracies || []).map((topic) => [topic.topic_id, topic.status]),
  );
  const topicChartData = (topicTrends || []).flatMap((topic) => {
    const history = [...(topic.history || [])].sort((a, b) => a.attempt - b.attempt);
    const latest = history.at(-1);
    const accuracy = Number(latest?.accuracy_pct);
    if (!latest || !Number.isFinite(accuracy)) return [];

    return [{
      id: topic.topic_id,
      name: topic.topic_name,
      accuracy,
      status: topicStatusById.get(topic.topic_id),
    }];
  }).sort((a, b) => a.accuracy - b.accuracy);

  const hasAttempts = attemptList.length > 0;
  const answeredQuestions = attempts === null
    ? null
    : attemptList.reduce((total, attempt) => total + (attempt.total_questions || 0), 0);
  const computedAccuracy = answeredQuestions > 0
    ? (attemptList.reduce((total, attempt) => total + (attempt.correct_answers || 0), 0) / answeredQuestions) * 100
    : null;
  const accuracyValue = overview?.overall_accuracy_pct ?? computedAccuracy;
  const overallAccuracy = hasAttempts && accuracyValue !== null && Number.isFinite(Number(accuracyValue))
    ? Number(accuracyValue)
    : null;
  const quizCount = overview?.total_quizzes_taken ?? (attempts === null ? null : attemptList.length);
  const weakCount = hasAttempts ? overview?.weak_topics_count : null;
  const strongCount = hasAttempts ? overview?.strong_topics_count : null;

  if (loading) {
    return (
      <AppLayout title="Progress Analytics">
        <div className="flex min-h-[400px] flex-col items-center justify-center space-y-3">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-indigo-600/20 border-t-indigo-600" />
          <p className="text-xs font-medium text-slate-500">Aggregating historical learning analytics...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Learning Progress & Analytics"
      subtitle="Track your mastery trajectory over time as targeted revision eliminates knowledge gaps."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Progress Analytics' },
      ]}
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {loadErrors.length > 0 && (
          <div role="status" className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-bold">Some analytics could not be loaded.</p>
              <p className="mt-1">{loadErrors.join(' · ')}</p>
            </div>
          </div>
        )}

        <section aria-label="Progress summary" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            label="Diagnostic Mastery"
            value={overallAccuracy === null ? '—' : `${overallAccuracy.toFixed(1)}%`}
            detail={hasAttempts ? 'Cumulative accuracy rate' : 'Complete a quiz to see your score'}
            icon={Award}
            tone="slate"
          />
          <MetricCard
            label="Quizzes Attempted"
            value={quizCount ?? '—'}
            detail={`${answeredQuestions ?? '—'} questions answered`}
            icon={HelpCircle}
          />
          <MetricCard
            label="Active Weak Gaps"
            value={weakCount ?? '—'}
            detail="Priority revision focus"
            icon={TrendingUp}
            tone="rose"
          />
          <MetricCard
            label="Mastered Strong"
            value={strongCount ?? '—'}
            detail="Verified at 80% accuracy or higher"
            icon={CheckCircle2}
            tone="emerald"
          />
        </section>

        <section aria-label="Learning charts" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">Accuracy Trajectory Across Attempts</h2>
                <p className="mt-1 text-xs text-slate-500">Your score on each completed quiz, in date order.</p>
              </div>
              <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-600">Target: 80%+</span>
            </div>

            {attempts === null ? (
              <EmptyChart>Quiz history is unavailable right now.</EmptyChart>
            ) : lineChartData.length === 0 ? (
              <EmptyChart>Your quiz scores will appear here after you complete a diagnostic quiz.</EmptyChart>
            ) : (
              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineChartData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis
                      dataKey="attempt"
                      interval={Math.max(0, Math.ceil(lineChartData.length / 8) - 1)}
                      tick={{ fill: '#64748b', fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fill: '#64748b', fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip
                      labelFormatter={(label, payload) => {
                        const point = payload?.[0]?.payload;
                        return point ? `${point.title} · ${point.score}` : label;
                      }}
                      formatter={(value) => [`${Number(value).toFixed(1)}%`, 'Accuracy']}
                      contentStyle={{ borderRadius: 12, borderColor: '#e2e8f0', fontSize: 12 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#4f46e5"
                      strokeWidth={3}
                      dot={{ fill: '#4f46e5', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: '#4f46e5' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:col-span-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-sm font-extrabold text-slate-900">Topic Accuracy Breakdown</h2>
              <p className="mt-1 text-xs text-slate-500">Latest score for each topic you have practiced.</p>
            </div>

            {topicTrends === null ? (
              <EmptyChart>Topic scores are unavailable right now.</EmptyChart>
            ) : topicChartData.length === 0 ? (
              <EmptyChart>Complete a quiz to see your accuracy for each topic.</EmptyChart>
            ) : (
              <div className="max-h-80 overflow-y-auto overflow-x-hidden pr-1">
                <div style={{ height: Math.max(256, topicChartData.length * 38) }} className="min-w-0 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={topicChartData}
                      layout="vertical"
                      margin={{ top: 4, right: 12, left: 0, bottom: 4 }}
                      barCategoryGap={8}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                      <XAxis
                        type="number"
                        domain={[0, 100]}
                        ticks={[0, 25, 50, 75, 100]}
                        tick={{ fill: '#64748b', fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value) => `${value}%`}
                      />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={112}
                        interval={0}
                        tick={{ fill: '#475569', fontSize: 10 }}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => value.length > 18 ? `${value.slice(0, 11)}…${value.slice(-5)}` : value}
                      />
                      <Tooltip
                        formatter={(value) => [`${Number(value).toFixed(1)}%`, 'Accuracy']}
                        contentStyle={{ borderRadius: 12, borderColor: '#e2e8f0', fontSize: 12 }}
                      />
                      <Bar dataKey="accuracy" name="Accuracy" radius={[0, 6, 6, 0]} maxBarSize={18}>
                        {topicChartData.map((topic) => (
                          <Cell key={topic.id} fill={STATUS_COLORS[topic.status] || '#6366f1'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="attempt-history-heading" className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="attempt-history-heading" className="text-sm font-extrabold text-slate-900">Diagnostic Attempt History</h2>
              <p className="mt-1 text-xs text-slate-500">Review your completed quizzes and results.</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/quiz')}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Take New Quiz <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {attempts === null ? (
            <EmptyChart>Quiz history could not be loaded. Please try again later.</EmptyChart>
          ) : attemptList.length === 0 ? (
            <EmptyChart>No quiz attempts recorded yet.</EmptyChart>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="pb-3 pr-4">Attempt Name</th>
                    <th className="pb-3 pr-4">Score</th>
                    <th className="pb-3 pr-4">Accuracy</th>
                    <th className="pb-3 pr-4">Triage Status</th>
                    <th className="pb-3 pr-4">Date</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentAttempts.map((attempt, index) => {
                    const accuracy = Number(attempt.accuracy_pct);
                    const hasAccuracy = Number.isFinite(accuracy);
                    const status = !hasAccuracy ? 'Not Assessed' : accuracy >= 80 ? 'Strong' : accuracy >= 50 ? 'Medium' : 'Weak';
                    const statusStyle = {
                      Weak: 'bg-rose-100 text-rose-800',
                      Medium: 'bg-amber-100 text-amber-800',
                      Strong: 'bg-emerald-100 text-emerald-800',
                      'Not Assessed': 'bg-slate-100 text-slate-600',
                    };

                    return (
                      <tr key={attempt.id} className="transition-colors hover:bg-slate-50/70">
                        <td className="py-3.5 pr-4 font-bold text-slate-900">
                          {attempt.quiz_title || `Diagnostic Attempt #${attemptList.length - index}`}
                        </td>
                        <td className="py-3.5 pr-4 font-mono font-semibold text-slate-700">
                          {attempt.correct_answers ?? 0} / {attempt.total_questions ?? 0}
                        </td>
                        <td className="py-3.5 pr-4 font-mono font-bold text-slate-900">
                          {hasAccuracy ? `${accuracy.toFixed(1)}%` : '—'}
                        </td>
                        <td className="py-3.5 pr-4">
                          <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${statusStyle[status]}`}>
                            {status}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-500">
                          {formatDate(attempt.submitted_at)}
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => navigate(`/quiz/results/${attempt.id}`)}
                            className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
                          >
                            Review →
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
};
