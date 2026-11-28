import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Circle,
  Clock3,
  FileText,
  HelpCircle,
  Layers3,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AppLayout } from '../components/AppLayout';
import { GapStatusBadge } from '../components/GapStatusCard';
import {
  gapReportApi,
  getErrorMessage,
  progressApi,
  quizApi,
  revisionPlanApi,
  topicApi,
} from '../services/api';

const STATUS_COLORS = {
  Weak: '#ef4444',
  Medium: '#f59e0b',
  Strong: '#10b981',
  'Not Assessed': '#cbd5e1',
};

const EMPTY_DATA = {
  topics: null,
  report: null,
  overview: null,
  attempts: null,
  plan: null,
};

const formatDate = (value) => {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

const KpiCard = ({ icon: Icon, label, value, detail, iconColor = 'text-indigo-600' }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">{value}</p>
      </div>
      <span className="rounded-xl bg-slate-50 p-2.5">
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </span>
    </div>
    <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{detail}</p>
  </div>
);

const EmptyState = ({ icon: Icon = BookOpen, children, className = '' }) => (
  <div className={`flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-7 text-center ${className}`}>
    <Icon className="mb-2 h-5 w-5 text-slate-400" />
    <p className="max-w-sm text-xs leading-relaxed text-slate-500">{children}</p>
  </div>
);

export const Dashboard = () => {
  const [data, setData] = useState(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const [loadErrors, setLoadErrors] = useState([]);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      const requests = [
        ['topics', topicApi.list],
        ['report', gapReportApi.getLatest],
        ['overview', progressApi.getOverview],
        ['attempts', quizApi.getAttempts],
        ['plan', revisionPlanApi.getActive],
      ];
      const results = await Promise.allSettled(requests.map(([, request]) => request()));
      if (!active) return;

      const nextData = { ...EMPTY_DATA };
      const errors = [];
      results.forEach((result, index) => {
        const [key] = requests[index];
        if (result.status === 'fulfilled') {
          nextData[key] = result.value;
          return;
        }

        const isOptionalNotFound =
          (key === 'report' || key === 'plan') && result.reason?.response?.status === 404;
        if (!isOptionalNotFound) {
          errors.push(`${key}: ${getErrorMessage(result.reason, `Could not load ${key}`)}`);
        }
      });

      setData(nextData);
      setLoadErrors(errors);
      setLoading(false);
    };

    loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  const allTopics = useMemo(() => {
    if (!Array.isArray(data.topics)) return [];
    return data.topics.flatMap((topic) => [
      topic,
      ...(Array.isArray(topic.subtopics) ? topic.subtopics : []),
    ]);
  }, [data.topics]);

  const attempts = useMemo(() => {
    if (!Array.isArray(data.attempts)) return [];
    return [...data.attempts].sort(
      (a, b) => new Date(a.submitted_at).getTime() - new Date(b.submitted_at).getTime(),
    );
  }, [data.attempts]);

  const topicResults = data.report?.topic_results || data.overview?.topic_accuracies || [];
  const hasAssessment = attempts.length > 0;
  const statusCounts = topicResults.reduce(
    (counts, topic) => {
      const status = topic.status in counts ? topic.status : 'Not Assessed';
      counts[status] += 1;
      return counts;
    },
    { Weak: 0, Medium: 0, Strong: 0, 'Not Assessed': 0 },
  );
  const totalTopics = data.topics === null ? null : allTopics.length;

  const totalQuestions = attempts.reduce((total, attempt) => total + (attempt.total_questions || 0), 0);
  const totalCorrect = attempts.reduce((total, attempt) => total + (attempt.correct_answers || 0), 0);
  const calculatedAccuracy = totalQuestions > 0
    ? Math.round((totalCorrect / totalQuestions) * 1000) / 10
    : null;
  const accuracy = hasAssessment
    ? data.overview?.overall_accuracy_pct ?? calculatedAccuracy
    : null;

  const topicRows = topicResults.length > 0
    ? topicResults
    : allTopics.map((topic) => ({
      topic_id: topic.id,
      topic_name: topic.name,
      status: 'Not Assessed',
      attempted_count: 0,
      accuracy_pct: null,
      priority_score: 0,
    }));

  const chartTopics = [
    { name: 'Weak', value: statusCounts.Weak },
    { name: 'Medium', value: statusCounts.Medium },
    { name: 'Strong', value: statusCounts.Strong },
    { name: 'Not Assessed', value: statusCounts['Not Assessed'] },
  ].filter((entry) => entry.value > 0);

  const progressHistory = attempts.map((attempt, index) => ({
    name: `Quiz ${index + 1}`,
    accuracy: Number(attempt.accuracy_pct) || 0,
    date: formatDate(attempt.submitted_at),
  }));

  const recentAttempts = [...attempts].reverse().slice(0, 5);
  const topicsNeedingWork = topicRows.filter((topic) => topic.status !== 'Strong');
  const priorityTopics = [...(topicsNeedingWork.length > 0 ? topicsNeedingWork : topicRows)]
    .sort((a, b) => (b.priority_score || 0) - (a.priority_score || 0))
    .slice(0, 5);

  const planTasks = Array.isArray(data.plan?.tasks) ? data.plan.tasks : [];
  const previewTasks = planTasks.filter((task) => task.scheduled_day >= 1 && task.scheduled_day <= 5);
  const planDays = [...new Set(previewTasks.map((task) => task.scheduled_day))].sort((a, b) => a - b);

  return (
    <AppLayout
      title="Dashboard Overview"
      subtitle="Your learning progress and next steps, all in one place."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Overview' },
      ]}
    >
      <div className="mx-auto max-w-7xl space-y-6">
        {loadErrors.length > 0 && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800" role="status">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-bold">Some dashboard information could not be loaded.</p>
              <p className="mt-1">{loadErrors.join(' · ')}</p>
            </div>
          </div>
        )}

        <section aria-label="Learning overview">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold tracking-tight text-slate-900">Your learning at a glance</h2>
              <p className="mt-1 text-xs text-slate-500">A clear snapshot of your progress so far.</p>
            </div>
            <Link to="/progress" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700">
              View progress <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
            <KpiCard
              icon={Layers3}
              label="Total Topics"
              value={loading && totalTopics === null ? '—' : totalTopics ?? '—'}
              detail="Topics in your study map"
            />
            <KpiCard
              icon={Target}
              label="Weak Topics"
              value={hasAssessment ? statusCounts.Weak : '—'}
              detail="Needs revision · under 50%"
              iconColor="text-rose-600"
            />
            <KpiCard
              icon={HelpCircle}
              label="Medium Topics"
              value={hasAssessment ? statusCounts.Medium : '—'}
              detail="Getting there · 50–79%"
              iconColor="text-amber-600"
            />
            <KpiCard
              icon={CheckCircle2}
              label="Strong Topics"
              value={hasAssessment ? statusCounts.Strong : '—'}
              detail="Looking good · 80% or higher"
              iconColor="text-emerald-600"
            />
            <KpiCard
              icon={TrendingUp}
              label="Average Accuracy"
              value={accuracy === null ? '—' : `${Number(accuracy).toFixed(1)}%`}
              detail={hasAssessment ? 'Across your completed quizzes' : 'Complete a quiz to see your score'}
              iconColor="text-blue-600"
            />
            <KpiCard
              icon={FileText}
              label="Completed Quizzes"
              value={data.attempts === null ? '—' : attempts.length}
              detail="Submitted diagnostic quizzes"
              iconColor="text-violet-600"
            />
          </div>
        </section>

        {hasAssessment && statusCounts.Weak > 0 && (
          <Link
            to="/gap-report"
            className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
          >
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-white p-2 text-rose-600">
                <Target className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-rose-900">
                  {statusCounts.Weak} {statusCounts.Weak === 1 ? 'topic needs' : 'topics need'} more practice
                </p>
                <p className="mt-1 text-xs text-rose-700">Open your gap report to see what to focus on next.</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 pl-11 text-xs font-bold text-rose-700 sm:pl-0">
              View gap report <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        )}

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-2" aria-label="Learning charts">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-3">
              <h2 className="text-sm font-extrabold text-slate-900">Knowledge Distribution</h2>
              <p className="mt-1 text-xs text-slate-500">Topics grouped by your latest quiz results.</p>
            </div>
            {!hasAssessment ? (
              <EmptyState icon={Target} className="min-h-56">
                Take a diagnostic quiz to see how your topics are distributed.
              </EmptyState>
            ) : chartTopics.length === 0 ? (
              <EmptyState icon={BookOpen} className="min-h-56">
                No topic results are available yet. Try another quiz to build your report.
              </EmptyState>
            ) : (
              <div className="grid min-h-56 grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_0.8fr]">
                <div className="h-56 min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartTopics}
                        dataKey="value"
                        nameKey="name"
                        innerRadius="58%"
                        outerRadius="82%"
                        paddingAngle={3}
                        stroke="none"
                      >
                        {chartTopics.map((entry) => (
                          <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value, name) => [`${value} ${value === 1 ? 'topic' : 'topics'}`, name]}
                        contentStyle={{ borderRadius: 12, borderColor: '#e2e8f0', fontSize: 12 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <ul className="space-y-3">
                  {chartTopics.map((entry) => (
                    <li key={entry.name} className="flex items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-2 text-slate-600">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[entry.name] }} />
                        {entry.name}
                      </span>
                      <span className="font-bold text-slate-900">{entry.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-3">
              <h2 className="text-sm font-extrabold text-slate-900">Learning Progress</h2>
              <p className="mt-1 text-xs text-slate-500">Your accuracy across completed quizzes.</p>
            </div>
            {progressHistory.length < 2 ? (
              <EmptyState icon={TrendingUp} className="min-h-56">
                {progressHistory.length === 1
                  ? 'Complete another quiz to see how your score changes over time.'
                  : 'Your quiz scores will appear here after you complete a diagnostic quiz.'}
              </EmptyState>
            ) : (
              <div className="h-56 min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressHistory} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(value) => `${value}%`} />
                    <Tooltip
                      labelFormatter={(label, payload) => payload?.[0]?.payload?.date || label}
                      formatter={(value) => [`${value}%`, 'Accuracy']}
                      contentStyle={{ borderRadius: 12, borderColor: '#e2e8f0', fontSize: 12 }}
                    />
                    <Line type="monotone" dataKey="accuracy" stroke="#4f46e5" strokeWidth={3} dot={{ r: 3, fill: '#4f46e5' }} activeDot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5" aria-label="Diagnostic knowledge triage">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">Diagnostic Knowledge Triage</h2>
              <p className="mt-1 text-xs text-slate-500">See what feels strong and what to work on next.</p>
            </div>
            <Link to="/gap-report" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700">
              Full report <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {topicRows.length === 0 ? (
            <EmptyState icon={Layers3}>
              Upload study materials and create your topic map to see your topics here.
            </EmptyState>
          ) : (
            <>
              {hasAssessment && (
                <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    ['Weak', 'Needs focused practice'],
                    ['Medium', 'Some parts are clear'],
                    ['Strong', 'You know this well'],
                  ].map(([status, caption]) => {
                    const count = statusCounts[status];
                    const share = totalTopics > 0 ? Math.min((count / totalTopics) * 100, 100) : 0;
                    return (
                      <div key={status} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <GapStatusBadge status={status} />
                          <span className="text-xs font-bold text-slate-700">
                            {count} {count === 1 ? 'topic' : 'topics'}
                          </span>
                        </div>
                        <p className="mt-2 text-[11px] text-slate-500">{caption}</p>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full rounded-full transition-all" style={{ width: `${share}%`, backgroundColor: STATUS_COLORS[status] }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="divide-y divide-slate-100">
                {priorityTopics.map((topic) => {
                  const assessed = (topic.attempted_count || 0) > 0;
                  return (
                    <div key={topic.topic_id || topic.topic_name} className="flex flex-col gap-2 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <span className="truncate text-xs font-bold text-slate-800">{topic.topic_name}</span>
                        <GapStatusBadge status={topic.status || 'Not Assessed'} />
                      </div>
                      <div className="flex items-center gap-3 sm:w-48">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                          {assessed && (
                            <div
                              className={`h-full rounded-full ${topic.status === 'Weak' ? 'bg-rose-500' : topic.status === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${Math.min(Math.max(Number(topic.accuracy_pct) || 0, 0), 100)}%` }}
                            />
                          )}
                        </div>
                        <span className="w-20 text-right text-[11px] font-semibold text-slate-500">
                          {assessed ? `${Number(topic.accuracy_pct).toFixed(0)}% accuracy` : 'Not assessed'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              {priorityTopics.length === 0 && (
                <p className="rounded-xl bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
                  All assessed topics are strong. Keep practicing to maintain your progress.
                </p>
              )}
            </>
          )}
        </section>

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">Recent Activity</h2>
                <p className="mt-1 text-xs text-slate-500">Your latest completed quizzes.</p>
              </div>
              <Link to="/progress" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">View all</Link>
            </div>
            {recentAttempts.length === 0 ? (
              <EmptyState icon={Clock3}>No completed quizzes yet. Your activity will show here after your first quiz.</EmptyState>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recentAttempts.map((attempt) => (
                  <li key={attempt.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="rounded-xl bg-indigo-50 p-2 text-indigo-600"><CheckCircle2 className="h-4 w-4" /></span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-800">{attempt.quiz_title || 'Diagnostic Quiz'}</p>
                        <p className="mt-1 text-[11px] text-slate-500">{formatDate(attempt.submitted_at)} · {attempt.total_questions || 0} questions</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-extrabold text-slate-700">
                      {Number(attempt.accuracy_pct || 0).toFixed(0)}%
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">5-Day Revision Plan</h2>
                <p className="mt-1 text-xs text-slate-500">A quick look at your next study tasks.</p>
              </div>
              <Link to="/revision-plan" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700">
                Open plan <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {data.plan === null ? (
              <EmptyState icon={CalendarCheck}>You do not have an active plan yet. Take a quiz, then create a revision plan for your results.</EmptyState>
            ) : previewTasks.length === 0 ? (
              <EmptyState icon={CalendarCheck}>There are no revision tasks scheduled in the next five days.</EmptyState>
            ) : (
              <div className="space-y-3">
                {planDays.map((day) => {
                  const dayTasks = previewTasks.filter((task) => task.scheduled_day === day);
                  return (
                    <div key={day} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                      <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wide text-slate-500">Day {day}</p>
                      <ul className="space-y-2">
                        {dayTasks.map((task) => (
                          <li key={task.id} className="flex items-start gap-2">
                            {task.status === 'completed'
                              ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              : <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />}
                            <div className="min-w-0 flex-1">
                              <p className={`text-xs font-semibold ${task.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{task.task_title}</p>
                              {task.topic_name && <p className="mt-0.5 text-[10px] text-slate-500">{task.topic_name}</p>}
                            </div>
                            <span className="shrink-0 text-[10px] text-slate-500">{task.duration_minutes} min</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </AppLayout>
  );
};
