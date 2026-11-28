import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { revisionPlanApi, getErrorMessage } from '../services/api';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  RefreshCw,
  AlertCircle,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Sliders,
  Check,
  Circle,
  Calendar,
  Layers
} from 'lucide-react';

export const RevisionPlan = () => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [daysRemaining, setDaysRemaining] = useState(7);
  const [dailyHours, setDailyHours] = useState(2.0);
  const [generating, setGenerating] = useState(false);
  const [updatingTaskId, setUpdatingTaskId] = useState(null);
  const [activeDay, setActiveDay] = useState(1);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchPlan = async () => {
    try {
      const data = await revisionPlanApi.getActive();
      setPlan(data);
      if (data) {
        setDaysRemaining(data.days_remaining || 7);
        setDailyHours((data.daily_available_minutes || 120) / 60.0);
      }
    } catch (err) {
      console.error("Revision plan fetch error:", err);
      setError(getErrorMessage(err, 'No active revision plan found. Generate one below.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, []);

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    setGenerating(true);
    setMessage(null);
    setError(null);
    try {
      const newPlan = await revisionPlanApi.generate(daysRemaining, dailyHours);
      setPlan(newPlan);
      setMessage('Personalized revision schedule successfully adapted from latest Gap Report!');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to generate revision plan'));
    } finally {
      setGenerating(false);
    }
  };

  const handleToggleTaskStatus = async (taskId, currentStatus) => {
    setUpdatingTaskId(taskId);
    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    try {
      await revisionPlanApi.updateTaskStatus(taskId, newStatus);
      setPlan((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          tasks: prev.tasks.map((t) =>
            t.id === taskId ? { ...t, status: newStatus } : t
          )
        };
      });
    } catch (err) {
      alert(getErrorMessage(err, 'Failed to update task status'));
    } finally {
      setUpdatingTaskId(null);
    }
  };

  if (loading) {
    return (
      <AppLayout title="Adaptive Revision Plan">
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3">
          <div className="w-8 h-8 border-3 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Calculating adaptive study schedule...</p>
        </div>
      </AppLayout>
    );
  }

  const tasks = plan?.tasks || [];
  const completedTasksCount = tasks.filter((t) => t.status === 'completed').length;
  const progressPercent = tasks.length > 0 ? (completedTasksCount / tasks.length) * 100 : 0;

                                 
  const tasksByDay = {};
  tasks.forEach((t) => {
    const day = t.scheduled_day || 1;
    if (!tasksByDay[day]) tasksByDay[day] = [];
    tasksByDay[day].push(t);
  });

  const availableDays = Object.keys(tasksByDay).map(Number).sort((a, b) => a - b);
  const currentDayTasks = tasksByDay[activeDay] || [];

  return (
    <AppLayout
      title="Adaptive Revision Planner"
      subtitle="Your Time. Your Weaknesses. Your Study Plan. Mathematically scheduled to maximize score gains."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Revision Plan' }
      ]}
    >
      <div className="space-y-8 max-w-6xl mx-auto">
        
                                            
        <div className="p-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Exam Countdown: {plan?.days_remaining || daysRemaining} Days Remaining</span>
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Personalized Daily Revision Schedule
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              Strictly budgeted to <strong>{(plan?.daily_available_minutes || 120) / 60} hours/day</strong>.
              Tasks are sorted to address high-weightage weak topics first.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-50 border border-slate-200 shrink-0 min-w-[200px]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Revision Progress
            </span>
            <div className="text-3xl font-black text-indigo-600 font-mono mt-1">
              {progressPercent.toFixed(0)}%
            </div>
            <span className="text-xs text-slate-500 font-semibold mt-0.5">
              {completedTasksCount} of {tasks.length} Tasks Done
            </span>
            <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden mt-3">
              <div
                style={{ width: `${progressPercent}%` }}
                className="bg-indigo-600 h-full transition-all"
              />
            </div>
          </div>
        </div>

        {message && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

                                                 
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-extrabold text-slate-900">
                Adjust Exam Timeline & Available Study Hours
              </h3>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">
              Never exceeds daily budget
            </span>
          </div>

          <form onSubmit={handleGeneratePlan} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Days Before Exam:
              </label>
              <input
                type="number"
                min="1"
                max="60"
                value={daysRemaining}
                onChange={(e) => setDaysRemaining(parseInt(e.target.value) || 7)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Daily Study Hours:
              </label>
              <input
                type="number"
                min="0.5"
                max="12"
                step="0.5"
                value={dailyHours}
                onChange={(e) => setDailyHours(parseFloat(e.target.value) || 2.0)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 font-mono"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={generating}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {generating ? (
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Recalculate Adaptive Plan</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

                                            
        <div className="space-y-6">
          
                          
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {availableDays.map((day) => {
              const dayTasksList = tasksByDay[day] || [];
              const dayDone = dayTasksList.every((t) => t.status === 'completed');
              const isActive = activeDay === day;

              return (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs shrink-0 transition-all cursor-pointer border flex items-center gap-2 ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>Day {day}</span>
                  {dayDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </button>
              );
            })}
          </div>

                                       
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Day {activeDay} Schedule ({currentDayTasks.reduce((acc, t) => acc + t.duration_minutes, 0)} mins total)
                </h3>
                <p className="text-xs text-slate-500">
                  Click the checkbox on any task to mark it completed.
                </p>
              </div>

              <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                {currentDayTasks.filter((t) => t.status === 'completed').length}/{currentDayTasks.length} Completed
              </span>
            </div>

            {currentDayTasks.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-500">
                No tasks scheduled for Day {activeDay}.
              </div>
            ) : (
              <div className="space-y-3">
                {currentDayTasks.map((task) => {
                  const isDone = task.status === 'completed';
                  return (
                    <div
                      key={task.id}
                      className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        isDone
                          ? 'bg-slate-50/60 border-slate-200 text-slate-500'
                          : 'bg-white border-slate-200/90 hover:border-indigo-300 shadow-2xs'
                      }`}
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <button
                          onClick={() => handleToggleTaskStatus(task.id, task.status)}
                          disabled={updatingTaskId === task.id}
                          className={`mt-0.5 w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                            isDone
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300 hover:border-indigo-600'
                          }`}
                        >
                          {isDone ? <Check className="w-3.5 h-3.5" /> : null}
                        </button>

                        <div className="space-y-1 min-w-0">
                          <h4 className={`text-sm font-bold leading-snug ${isDone ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                            {task.task_title}
                          </h4>
                          {task.description && (
                            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                              {task.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-slate-100">
                        <span className="text-xs font-mono font-semibold text-slate-600 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {task.duration_minutes} min
                        </span>

                        <button
                          onClick={() => navigate('/quiz')}
                          className="px-3 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span>Practice</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </AppLayout>
  );
};
