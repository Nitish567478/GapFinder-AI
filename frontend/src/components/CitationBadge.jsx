import React from 'react';
import { FileText, Bookmark } from 'lucide-react';

export const CitationBadge = ({ citation, className = "" }) => {
  if (!citation) return null;

  const filename = citation.filename || 'Source Material';
  const page = citation.page_number;
  const section = citation.section_heading;

  return (
    <div
      title={section ? `Section: ${section}` : undefined}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80 shadow-xs hover:bg-slate-200/60 transition-colors ${className}`}
    >
      <FileText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
      <span className="font-semibold text-slate-800 truncate max-w-[170px]">{filename}</span>
      {page && (
        <span className="text-slate-500 font-mono text-[11px] bg-white px-1 rounded border border-slate-200">
          p.{page}
        </span>
      )}
    </div>
  );
};
