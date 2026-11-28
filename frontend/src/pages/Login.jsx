import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  LockKeyhole,
  Sparkles,
  Target,
  Upload
} from 'lucide-react';

export const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleFillDemo = () => {
    setIsRegister(false);
    setEmail('student@demo.com');
    setPassword('demo123');
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        if (!name.trim()) throw new Error('Please enter your full name');
        await register(name, email, password);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (requestError) {
      setError(String(getErrorMessage(requestError, 'Authentication failed')));
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (registerMode) => {
    setIsRegister(registerMode);
    setError('');
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-8 lg:p-12">
      <div className="mx-auto grid min-h-[min(820px,calc(100vh-4rem))] max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-950 p-10 text-white lg:flex xl:p-14">
          <div className="pointer-events-none absolute -right-36 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

          <div className="relative">
            <Link to="/" className="inline-flex items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl font-black ring-1 ring-white/20">
                G
              </span>
              <span className="text-lg font-extrabold tracking-tight">GapFinder AI</span>
            </Link>
          </div>

          <div className="relative my-12 max-w-lg">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100">
              <Sparkles className="h-3.5 w-3.5" />
              Study with a clear next step
            </span>
            <h1 className="text-4xl font-black leading-tight tracking-tight xl:text-5xl">
              Find what you know.
              <span className="mt-2 block bg-gradient-to-r from-indigo-200 to-blue-200 bg-clip-text text-transparent">
                Fix what you don&apos;t.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-indigo-100/80">
              Turn your course materials into focused quizzes, clear feedback, and a revision plan that fits your time.
            </p>

            <div className="mt-10 space-y-3">
              {[
                { icon: Upload, text: 'Bring your own notes and study materials' },
                { icon: Target, text: 'See which topics need more practice' },
                { icon: BookOpen, text: 'Review with questions based on your sources' }
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-indigo-50">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-200">
                    <Icon className="h-4 w-4" />
                  </span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-xs text-indigo-200/70">
            Your personal learning workspace
          </p>
        </section>

        <section className="flex items-center justify-center p-5 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-indigo-700 lg:hidden">
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>

            <div className="mb-8">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                <LockKeyhole className="h-5 w-5" />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                Your learning workspace
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
                {isRegister ? 'Create your account' : 'Welcome back'}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {isRegister
                  ? 'Create an account to start finding your learning gaps.'
                  : 'Sign in to pick up where your learning left off.'}
              </p>
            </div>

            {!isRegister && (
              <div className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-indigo-950">Try the student demo</p>
                    <p className="mt-1 text-xs text-indigo-800/75">Explore with a ready-to-use sample account.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleFillDemo}
                    className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-indigo-700 shadow-sm ring-1 ring-indigo-200 transition hover:bg-indigo-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Fill demo login
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-indigo-900">
                  <span><span className="font-semibold">Email:</span> student@demo.com</span>
                  <span><span className="font-semibold">Password:</span> demo123</span>
                </div>
              </div>
            )}

            <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => switchMode(false)}
                aria-pressed={!isRegister}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  !isRegister ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => switchMode(true)}
                aria-pressed={isRegister}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  isRegister ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Create account
              </button>
            </div>

            {error && (
              <div role="alert" className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <div>
                  <label htmlFor="full-name" className="mb-1.5 block text-sm font-semibold text-slate-700">Full name</label>
                  <input
                    id="full-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>
              )}

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-700">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-slate-700">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    {isRegister ? 'Creating account…' : 'Signing in…'}
                  </>
                ) : (
                  <>
                    {isRegister ? 'Create account' : 'Sign in to your workspace'}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-start gap-2 text-xs leading-5 text-slate-500">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              Your study materials and progress stay in your account.
            </div>

            <p className="mt-8 text-center text-xs text-slate-400">
              By continuing, you agree to use GapFinder AI for learning and revision.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};
