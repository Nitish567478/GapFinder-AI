import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Shield, Heart } from 'lucide-react';

export const Footer = () => {
  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
                            
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-indigo-500/20">
                G
              </div>
              <span className="font-extrabold text-white text-xl tracking-tight">
                GapFinder AI
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Find What You Don't Know. Fix What Matters. The academic diagnostic SaaS that turns unstructured syllabus notes and past papers into evidence-based mastery.
            </p>
            <div className="pt-2 text-xs text-indigo-400 font-mono">
              Built for Hackathon PS 2026 · AI in Education Track
            </div>
          </div>

                            
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Product Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleScroll('#hero')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('#how-it-works')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('#features')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Features & Previews
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('#technology')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  RAG Architecture
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('#faq')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

                                       
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Platform & Judging Demo
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Student Sign In
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <span className="text-xs text-slate-500 block pt-1 font-mono">
                  Demo User: <strong className="text-slate-300">student@demo.com</strong>
                </span>
                <span className="text-xs text-slate-500 block font-mono">
                  Password: <strong className="text-slate-300">demo123</strong>
                </span>
              </li>
            </ul>
          </div>

        </div>

                          
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 GapFinder AI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Academic Integrity</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
