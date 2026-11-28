import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';

export const getStatusConfig = (status) => {
  switch (status) {
    case 'Weak':
      return {
        label: 'Weak',
        bg: 'bg-red-50',
        text: 'text-red-700',
        border: 'border-red-200',
        badge: 'bg-red-500 text-white',
        icon: AlertCircle,
        desc: 'Needs focused revision (<50% accuracy)',
      };
    case 'Medium':
      return {
        label: 'Medium',
        bg: 'bg-amber-50',
        text: 'text-amber-800',
        border: 'border-amber-200',
        badge: 'bg-amber-500 text-white',
        icon: AlertTriangle,
        desc: 'Partially understood (50% - 79% accuracy)',
      };
    case 'Strong':
      return {
        label: 'Strong',
        bg: 'bg-emerald-50',
        text: 'text-emerald-800',
        border: 'border-emerald-200',
        badge: 'bg-emerald-600 text-white',
        icon: CheckCircle2,
        desc: 'Well understood (>=80% accuracy)',
      };
    case 'Not Assessed':
    default:
      return {
        label: 'Not Assessed',
        bg: 'bg-slate-50',
        text: 'text-slate-600',
        border: 'border-slate-200',
        badge: 'bg-slate-400 text-white',
        icon: HelpCircle,
        desc: 'No diagnostic attempts yet',
      };
  }
};

export const GapStatusBadge = ({ status }) => {
  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${config.bg} ${config.text} border ${config.border}`}>
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
};
