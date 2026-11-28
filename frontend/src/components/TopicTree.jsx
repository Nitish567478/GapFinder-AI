import React, { useState } from 'react';
import { ChevronRight, ChevronDown, BookOpen, Layers, Award, BarChart2 } from 'lucide-react';

export const TopicTree = ({ topics, onSelectTopic, selectedTopicId }) => {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id, e) => {
    e.stopPropagation();
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };
 
  if (!topics || topics.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-slate-200 p-6">
        <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h3 className="text-base font-semibold text-slate-700">No Topics Extracted Yet</h3>
        <p className="text-sm text-slate-500 max-w-sm mx-auto mt-1">
          Upload a syllabus under "My Materials" and click "Generate Topic Map" to build the hierarchical curriculum tree.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {topics.map((topic) => {
        const isExpanded = expanded[topic.id] !== false;                
        const hasSubtopics = topic.subtopics && topic.subtopics.length > 0;
        const isSelected = selectedTopicId === topic.id;

        return (
          <div
            key={topic.id}
            className={`border rounded-xl transition-all ${
              isSelected ? 'border-indigo-500 ring-2 ring-indigo-500/10 bg-indigo-50/20' : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
                                   
            <div
              onClick={() => onSelectTopic && onSelectTopic(topic)}
              className="p-4 flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {hasSubtopics ? (
                  <button
                    onClick={(e) => toggleExpand(topic.id, e)}
                    className="p-1 hover:bg-slate-100 rounded text-slate-500"
                  >
                    {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                ) : (
                  <div className="w-6" />
                )}

                <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 font-bold text-xs">
                  <BookOpen className="w-4 h-4" />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">{topic.name}</h4>
                  {topic.description && (
                    <p className="text-xs text-slate-500 line-clamp-1 max-w-xl mt-0.5">{topic.description}</p>
                  )}
                </div>
              </div>

                                                                    
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-800 rounded-md text-xs font-medium" title="Exam Weightage based on syllabus & past frequency">
                  <Award className="w-3 h-3 text-amber-600" />
                  Weight: {topic.exam_weightage}x
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-800 rounded-md text-xs font-medium" title="Frequency in uploaded past papers">
                  <BarChart2 className="w-3 h-3 text-blue-600" />
                  {topic.past_paper_frequency} Past Questions
                </span>
              </div>
            </div>

                                  
            {hasSubtopics && isExpanded && (
              <div className="pl-14 pr-4 pb-3 space-y-2 border-t border-slate-100 pt-3 bg-slate-50/50 rounded-b-xl">
                {topic.subtopics.map((sub) => (
                  <div
                    key={sub.id}
                    onClick={() => onSelectTopic && onSelectTopic(sub)}
                    className="p-2.5 rounded-lg bg-white border border-slate-200/80 hover:border-indigo-300 flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span className="text-xs font-semibold text-slate-800">{sub.name}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      Weight: {sub.exam_weightage}x
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
