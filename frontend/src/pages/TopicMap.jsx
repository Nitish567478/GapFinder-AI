import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { TopicTree } from '../components/TopicTree';
import { topicApi, gapReportApi, getErrorMessage } from '../services/api';
import {
  Network,
  RefreshCw,
  Sparkles,
  FileSearch,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Layers,
  Award,
  ArrowRight,
  BookOpen,
  TrendingUp,
  BarChart2
} from 'lucide-react';

export const TopicMap = () => {
  const [topics, setTopics] = useState([]);
  const [gapMap, setGapMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchTopicsAndGaps = async () => {
    try {
      const [topicData, gapData] = await Promise.allSettled([
        topicApi.list(),
        gapReportApi.getLatest()
      ]);

      if (topicData.status === 'fulfilled') {
        setTopics(topicData.value || []);
        if (topicData.value?.length > 0 && !selectedTopic) {
          setSelectedTopic(topicData.value[0]);
        }
      }

      if (gapData.status === 'fulfilled' && gapData.value?.topic_results) {
        const map = {};
        gapData.value.topic_results.forEach((r) => {
          map[r.topic_id] = r;
        });
        setGapMap(map);
      }
    } catch (err) {
      console.error("Topic load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopicsAndGaps();
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    setMessage(null);
    setError(null);
    try {
      const res = await topicApi.generate();
      setTopics(res);
      if (res?.length > 0) setSelectedTopic(res[0]);
      setMessage('Successfully extracted hierarchical curriculum topics from syllabus!');
    } catch (err) {
      setError(getErrorMessage(err, 'Extraction failed. Make sure a syllabus is uploaded.'));
    } finally {
      setGenerating(false);
    }
  };

  const selectedGap = selectedTopic ? gapMap[selectedTopic.id] : null;

  return (
    <AppLayout
      title="Syllabus Topic Map"
      subtitle="Hierarchical curriculum tree extracted automatically from your uploaded syllabus and mapped to past papers."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Topic Map' }
      ]}
    >
      <div className="space-y-8 max-w-6xl mx-auto">
        
                                   
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-slate-900">
              Curriculum Knowledge Graph
            </h2>
            <p className="text-xs text-slate-500">
              {topics.length} root syllabus topics with exam weightages and past paper frequencies.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {generating ? (
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Extract from Syllabus</span>
                </>
              )}
            </button>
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

                                                             
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
                                              
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
              <span>Syllabus Hierarchy</span>
              <span>Exam Weight / Frequency</span>
            </div>

            {loading ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Loading topic hierarchy...
              </div>
            ) : (
              <TopicTree
                topics={topics}
                selectedTopicId={selectedTopic?.id}
                onSelectTopic={(t) => setSelectedTopic(t)}
              />
            )}
          </div>

                                                 
          <div className="lg:col-span-5 sticky top-24">
            {selectedTopic ? (
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md space-y-6">
                <div className="space-y-1.5 pb-4 border-b border-slate-100">
                  <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 inline-block">
                    Topic Inspector
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                    {selectedTopic.name}
                  </h3>
                  {selectedTopic.description && (
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {selectedTopic.description}
                    </p>
                  )}
                </div>

                                                     
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                    <span className="font-semibold text-slate-600">Current Knowledge Status:</span>
                    <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                      selectedGap?.status === 'Weak' ? 'bg-rose-100 text-rose-800' :
                      selectedGap?.status === 'Medium' ? 'bg-amber-100 text-amber-800' :
                      selectedGap?.status === 'Strong' ? 'bg-emerald-100 text-emerald-800' :
                      'bg-slate-200 text-slate-700'
                    }`}>
                      {selectedGap?.status || 'Not Assessed'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[10px] text-slate-400 block font-bold uppercase">
                        Exam Weightage
                      </span>
                      <strong className="text-base font-black text-slate-900 font-mono mt-0.5 block">
                        {Math.round((selectedTopic.exam_weightage || 0.2) * 100)}%
                      </strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[10px] text-slate-400 block font-bold uppercase">
                        Past Questions
                      </span>
                      <strong className="text-base font-black text-slate-900 font-mono mt-0.5 block">
                        {selectedTopic.past_paper_frequency || 0} Questions
                      </strong>
                    </div>
                  </div>

                  {selectedGap?.diagnostic_reason && (
                    <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200 text-xs text-rose-950 space-y-1">
                      <strong className="text-rose-700 block text-[10px] uppercase font-bold">
                        Diagnosed Misconception:
                      </strong>
                      <p className="leading-relaxed">{selectedGap.diagnostic_reason}</p>
                    </div>
                  )}
                </div>

                                           
                {selectedTopic.subtopics && selectedTopic.subtopics.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-700 block">
                      Subtopics ({selectedTopic.subtopics.length}):
                    </span>
                    <div className="space-y-1.5">
                      {selectedTopic.subtopics.map((sub) => (
                        <div
                          key={sub.id}
                          className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs flex items-center justify-between"
                        >
                          <span className="font-semibold text-slate-800">{sub.name}</span>
                          <span className="font-mono text-[10px] text-slate-400">
                            Weight: {sub.exam_weightage}x
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                                  
                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => navigate('/quiz')}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Test Knowledge on this Topic</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => navigate('/gap-report')}
                    className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
                  >
                    View in Full Gap Report
                  </button>
                </div>

              </div>
            ) : (
              <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 text-xs text-slate-400">
                Select a topic on the left to inspect its exam weightage and diagnostic history.
              </div>
            )}
          </div>

        </div>

      </div>
    </AppLayout>
  );
};
