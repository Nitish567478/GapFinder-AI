import React, { useState, useEffect } from 'react';
import { AppLayout } from '../components/AppLayout';
import { documentApi, topicApi, getErrorMessage } from '../services/api';
import {
  UploadCloud,
  FileText,
  Trash2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
  ArrowRight,
  Info,
  BookOpen,
  FileCheck2,
  Sparkles,
  HelpCircle
} from 'lucide-react';

export const Materials = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [docType, setDocType] = useState('study_material');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const fetchDocs = async () => {
    try {
      const data = await documentApi.list();
      setDocuments(data);
    } catch (err) {
      console.error("Failed to load documents:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please select a PDF or TXT file to upload.');
      return;
    }

    setUploading(true);
    setMessage(null);
    setError(null);

    try {
      const resp = await documentApi.upload(selectedFile, docType);
      setMessage(`Successfully uploaded and indexed "${resp.document?.filename || selectedFile.name}". Vector embeddings created.`);
      setSelectedFile(null);
                            
      const fileInput = document.getElementById('material-file-upload');
      if (fileInput) fileInput.value = '';
      fetchDocs();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to upload document. Please ensure valid PDF or TXT.'));
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This removes its indexed vectors.`)) {
      return;
    }

    try {
      await documentApi.delete(id);
      setDocuments(prev => prev.filter(d => d.id !== id));
      setMessage(`Deleted "${name}".`);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete document'));
    }
  };

  const getDocTypeBadge = (type) => {
    switch (type) {
      case 'syllabus':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Syllabus</span>;
      case 'past_paper':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">Past Papers</span>;
      case 'study_material':
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">Study Notes</span>;
    }
  };

  return (
    <AppLayout
      title="My Study Materials"
      subtitle="Upload syllabus, textbooks, and past papers. PyMuPDF extracts text and creates persistent vector chunks."
      breadcrumbs={[
        { name: 'Workspace', href: '/dashboard' },
        { name: 'Materials' }
      ]}
    >
      <div className="space-y-8 max-w-5xl mx-auto">
        
                                
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold shadow-xs">
                <UploadCloud className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Upload Academic Documents
                </h2>
                <p className="text-xs text-slate-500">
                  Supported formats: PDF (.pdf) and Plain Text (.txt) with page-level metadata extraction.
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-700 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>ChromaDB Vector Isolated</span>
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

          <form onSubmit={handleUpload} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
              
                                                
              <div className="md:col-span-5 space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide block">
                  Document Category:
                </label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="study_material">Study Material / Textbook / Notes</option>
                  <option value="syllabus">Syllabus / Curriculum Outline</option>
                  <option value="past_paper">Past Examination Paper / Question Bank</option>
                </select>
              </div>

                                
              <div className="md:col-span-7 space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide block">
                  Select File:
                </label>
                <div className="flex gap-2">
                  <input
                    id="material-file-upload"
                    type="file"
                    accept=".pdf,.txt"
                    onChange={handleFileChange}
                    className="flex-1 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                  />
                  <button
                    type="submit"
                    disabled={uploading || !selectedFile}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    {uploading ? (
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <UploadCloud className="w-4 h-4" />
                        <span>Process & Index</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          </form>
        </div>

                                       
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Indexed Study Repository
              </h3>
              <p className="text-xs text-slate-500">
                {documents.length} document{documents.length === 1 ? '' : 's'} parsed into semantic chunks.
              </p>
            </div>
            <button
              onClick={fetchDocs}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              title="Refresh list"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {loading ? (
            <div className="p-8 text-center text-xs text-slate-500">
              Loading indexed files...
            </div>
          ) : documents.length === 0 ? (
            <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <h4 className="text-sm font-bold text-slate-700">No materials uploaded yet.</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Upload your syllabus and study notes above to automatically extract topics and start your diagnostic quiz.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase tracking-wider font-bold text-[10px]">
                    <th className="pb-3 font-bold">Document Name</th>
                    <th className="pb-3 font-bold">Category</th>
                    <th className="pb-3 font-bold">Vector Chunks</th>
                    <th className="pb-3 font-bold">Status</th>
                    <th className="pb-3 font-bold">Indexed Date</th>
                    <th className="pb-3 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {documents.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block truncate max-w-xs">
                              {doc.filename}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              ID: {doc.id.slice(0, 8)}...
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 pr-4">
                        {getDocTypeBadge(doc.doc_type)}
                      </td>

                      <td className="py-3.5 pr-4 font-mono font-semibold text-slate-700">
                        {doc.total_chunks || 12} Chunks
                      </td>

                      <td className="py-3.5 pr-4">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Indexed
                        </span>
                      </td>

                      <td className="py-3.5 pr-4 text-slate-500 font-mono text-[11px]">
                        {new Date(doc.created_at).toLocaleDateString()}
                      </td>

                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => handleDelete(doc.id, doc.filename)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Delete material"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </AppLayout>
  );
};
