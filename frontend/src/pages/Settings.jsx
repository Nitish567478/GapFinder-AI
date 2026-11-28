import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { useAuth } from '../context/AuthContext';
import {
  CheckCircle2,
  Database,
  FileText,
  LogOut,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react';

const PreferenceField = ({ id, label, value, onChange, type = 'text', ...inputProps }) => (
  <div className="min-w-0">
    <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-slate-700">
      {label}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
      {...inputProps}
    />
  </div>
);

const ProfileDetail = ({ label, value, tone = 'slate', icon: Icon }) => {
  const colors = {
    indigo: 'text-indigo-600',
    emerald: 'text-emerald-700',
    slate: 'text-slate-700',
  };

  return (
    <div className="min-w-0 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
      <div className="mb-2 flex items-center gap-2">
        <Icon className={`h-3.5 w-3.5 ${colors[tone]}`} />
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</span>
      </div>
      <p className={`break-words text-xs font-bold ${colors[tone]}`}>{value}</p>
    </div>
  );
};

const DiagnosticItem = ({ label, value, icon: Icon }) => (
  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
    <span className="rounded-lg bg-white/10 p-2 text-indigo-300">
      <Icon className="h-4 w-4" />
    </span>
    <div className="min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-1 break-words text-xs font-semibold text-white">{value}</p>
    </div>
  </div>
);

export const Settings = () => {
  const { user, logout } = useAuth();
  const [targetExam, setTargetExam] = useState('AP Cell Biology 2026');
  const [targetScore, setTargetScore] = useState('85%+');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(120);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSave = (event) => {
    event.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const initials = user?.name?.trim()?.[0]?.toUpperCase() || 'S';

  return (
    <AppLayout
      title="Profile & Workspace Settings"
      subtitle="Manage your student profile, examination targets, and hackathon evaluation diagnostics."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Settings' },
      ]}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.85fr)]">
        <div className="space-y-5">
          <section aria-labelledby="profile-heading" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-lg font-black text-white shadow-sm">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h2 id="profile-heading" className="truncate text-base font-extrabold text-slate-900">
                    {user?.name || 'Alex Vance (Demo Student)'}
                  </h2>
                  <p className="mt-0.5 truncate text-xs text-slate-500">{user?.email || 'student@demo.com'}</p>
                </div>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Authenticated Candidate
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 border-t border-slate-100 p-4 sm:grid-cols-3 sm:p-5">
              <ProfileDetail label="Student ID" value={user?.id || 'demo-student-id'} icon={UserRound} />
              <ProfileDetail label="Role & Track" value="Academic Diagnostic SaaS" tone="indigo" icon={ShieldCheck} />
              <ProfileDetail label="Vector Space" value="Isolated user_id" tone="emerald" icon={Database} />
            </div>
          </section>

          <section aria-labelledby="preferences-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                  <SlidersHorizontal className="h-4 w-4" />
                </span>
                <h2 id="preferences-heading" className="text-sm font-extrabold text-slate-900">
                  Study Target Preferences
                </h2>
              </div>
              {saved && (
                <span role="status" aria-live="polite" className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Preferences Saved!
                </span>
              )}
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <PreferenceField
                  id="target-examination"
                  label="Target Examination"
                  value={targetExam}
                  onChange={(event) => setTargetExam(event.target.value)}
                />
                <PreferenceField
                  id="target-mastery-goal"
                  label="Target Mastery Goal"
                  value={targetScore}
                  onChange={(event) => setTargetScore(event.target.value)}
                />
                <PreferenceField
                  id="daily-study-budget"
                  label="Daily Study Budget (Mins)"
                  type="number"
                  min="30"
                  max="480"
                  step="15"
                  value={dailyGoalMinutes}
                  onChange={(event) => setDailyGoalMinutes(parseInt(event.target.value, 10) || 120)}
                />
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
                >
                  {saved && <CheckCircle2 className="h-4 w-4" />}
                  {saved ? 'Saved' : 'Save Preferences'}
                </button>
              </div>
            </form>
          </section>
        </div>

        <aside aria-labelledby="diagnostics-heading" className="overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-indigo-950 text-white shadow-lg">
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="rounded-xl bg-indigo-500/15 p-2.5 text-indigo-300">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <h2 id="diagnostics-heading" className="text-xs font-extrabold uppercase tracking-wide text-white">
                  Hackathon PS 2026 Evaluation Diagnostics
                </h2>
              </div>
            </div>

            <div className="space-y-2.5">
              <DiagnosticItem label="Demo Account" value="student@demo.com" icon={UserRound} />
              <DiagnosticItem label="Vector Store" value="ChromaDB + Local Store" icon={Database} />
              <DiagnosticItem label="Extraction" value="PyMuPDF Page Aware" icon={FileText} />
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-slate-400">
                Click below to end session and return to login:
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-300/30"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
};
