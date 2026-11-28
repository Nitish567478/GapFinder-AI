import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  Sparkles,
  BookOpen,
  ChevronRight,
  ShieldCheck,
  Search,
  Bell
} from 'lucide-react';

export const AppLayout = ({ children, title, subtitle, breadcrumbs = [] }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

                                              
  const defaultBreadcrumbs = breadcrumbs.length > 0 ? breadcrumbs : [
    { name: 'Workspace', href: '/dashboard' },
    { name: title || 'Dashboard' }
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-indigo-100 selection:text-indigo-900">
                                                
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((collapsed) => !collapsed)}
      />

                         
      <div className="flex-1 flex flex-col min-w-0">
        
                             
        <header className="bg-white border-b border-slate-200/90 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-2xs flex items-center justify-between">
          
                                                                 
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0">
                                    
              <nav className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 mb-0.5">
                {defaultBreadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />}
                    {crumb.href ? (
                      <Link
                        to={crumb.href}
                        className="hover:text-indigo-600 transition-colors truncate max-w-[120px]"
                      >
                        {crumb.name}
                      </Link>
                    ) : (
                      <span className="text-slate-600 truncate max-w-[160px]">
                        {crumb.name}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </nav>

              <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight leading-tight truncate">
                {title}
              </h1>
            </div>
          </div>

                                                                              
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-indigo-50/80 border border-indigo-100 rounded-full text-indigo-700 text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>AP Biology 2026</span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-700 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Strict RAG Active</span>
            </div>

                             
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
                {user?.name ? user.name[0].toUpperCase() : 'S'}
              </div>
              <div className="hidden xl:block text-left">
                <span className="text-xs font-bold text-slate-900 block leading-tight">
                  {user?.name || 'Student'}
                </span>
                <span className="text-[10px] text-slate-400 block font-mono">
                  Verified Candidate
                </span>
              </div>
            </div>
          </div>

        </header>

                                           
        {subtitle && (
          <div className="bg-slate-50/80 border-b border-slate-200/60 px-4 sm:px-8 py-2 text-xs text-slate-500 font-medium">
            {subtitle}
          </div>
        )}

                                 
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
