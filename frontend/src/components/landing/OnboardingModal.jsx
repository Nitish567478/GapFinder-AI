import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  X,
  Sparkles,
  ArrowRight,
  Shield,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const OnboardingModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [subject, setSubject] = useState('AP Cell Biology');
  const [daysRemaining, setDaysRemaining] = useState(7);
  const [dailyHours, setDailyHours] = useState(2.0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleFastTrackDemo = async () => {
    setLoading(true);
    setError('');
    try {
      await login('student@demo.com', 'demo123');
      onClose();
      navigate('/dashboard');
    } catch (err) {
      setError('Unable to log into demo account automatically. Please try manual login.');
      setLoading(false);
    }
  };

  const handleGoToRegister = () => {
    onClose();
    navigate('/login');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
                            
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
              G
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Setup Your Diagnostic Assessment
              </h3>
              <p className="text-xs text-slate-500">Step {step} of 3</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

                          
        <div className="p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

                                        
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-900 block">
                  What subject or examination are you preparing for?
                </label>
                <p className="text-xs text-slate-500">
                  Select a pre-configured syllabus template or enter your custom subject.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  'AP Cell Biology',
                  'Organic Chemistry',
                  'Data Structures & Algos',
                  'Physics & Mechanics',
                  'Calculus & Analysis',
                  'Custom / Other'
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSubject(item)}
                    className={`p-3 rounded-xl text-xs font-semibold text-left transition-all border cursor-pointer ${
                      subject === item
                        ? 'bg-indigo-50 border-indigo-600 text-indigo-900 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 mb-1.5 text-indigo-600" />
                    <span>{item}</span>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Next: Study Timeline</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

                                          
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-900 block">
                  Set Your Examination Schedule
                </label>
                <p className="text-xs text-slate-500">
                  The AI revision planner will never exceed your available study time.
                </p>
              </div>

                                    
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">Days Remaining Before Exam:</span>
                  <span className="text-indigo-600 font-bold">{daysRemaining} Days</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={daysRemaining}
                  onChange={(e) => setDaysRemaining(parseInt(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>1 day (Sprint)</span>
                  <span>14 days</span>
                  <span>30 days (Full Prep)</span>
                </div>
              </div>

                                       
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">Daily Available Study Hours:</span>
                  <span className="text-indigo-600 font-bold">{dailyHours} Hours/Day</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="8.0"
                  step="0.5"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>30 mins</span>
                  <span>2 hours (Recommended)</span>
                  <span>8 hours</span>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Next: Choose Account Mode</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

                                       
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-900 block">
                  Choose How to Start
                </label>
                <p className="text-xs text-slate-500">
                  Fast-track judging with pre-seeded demo data or create a fresh account.
                </p>
              </div>

                                                       
              <div className="p-4 rounded-2xl bg-indigo-50/80 border-2 border-indigo-500/80 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-extrabold uppercase tracking-wide text-indigo-900">
                      Recommended for Judges
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-600 text-white">
                    Instant Demo
                  </span>
                </div>
                <p className="text-xs text-indigo-950 leading-relaxed">
                  Instantly access a pre-seeded account with <strong>4 indexed documents</strong>, <strong>5 extracted topics</strong>, a diagnosed <strong>Weak Gap Report</strong>, and a <strong>7-Day Revision Plan</strong>.
                </p>
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleFastTrackDemo}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Launch Instant Demo Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

                                                     
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-slate-600" />
                  <span className="text-xs font-bold text-slate-800">
                    Create Custom Account
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Sign up with your personal email to upload your own syllabus, notes, and past papers.
                </p>
                <button
                  type="button"
                  onClick={handleGoToRegister}
                  className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors cursor-pointer"
                >
                  Go to Sign Up / Login
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
