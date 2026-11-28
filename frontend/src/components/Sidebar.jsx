import React from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Files,
  Network,
  HelpCircle,
  FileSearch,
  CalendarCheck,
  TrendingUp,
  MessageSquareQuote,
  Settings,
  LogOut,
  Sparkles,
  ShieldCheck,
  Home,
  X,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'My Materials', href: '/materials', icon: Files },
  { name: 'Topic Map', href: '/topics', icon: Network },
  { name: 'Diagnostic Quiz', href: '/quiz', icon: HelpCircle },
  { name: 'Gap Report', href: '/gap-report', icon: FileSearch, highlight: true },
  { name: 'Revision Plan', href: '/revision-plan', icon: CalendarCheck },
  { name: 'Progress Analytics', href: '/progress', icon: TrendingUp },
  { name: 'Explain This Topic', href: '/tutor', icon: MessageSquareQuote },
];

export const Sidebar = ({ mobileOpen, onCloseMobile, collapsed = false, onToggleCollapsed }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isCollapsed = collapsed && !mobileOpen;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'ST';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const content = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300 border-r border-slate-800 shadow-xl select-none">
                          
      <div className={`border-b border-slate-800/80 flex items-center justify-between ${isCollapsed ? 'p-2' : 'p-5'}`}>
        <Link to="/dashboard" title={isCollapsed ? 'GapFinder AI' : undefined} className={`flex items-center gap-3 group ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 font-black text-lg tracking-wider transition-transform group-hover:scale-105">
            G
          </div>
          {!isCollapsed && <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-white text-base tracking-tight leading-tight">
                GapFinder AI
              </h1>
            </div>
            <p className="text-[11px] text-indigo-400 font-semibold tracking-wide">
              Diagnostic Assistant
            </p>
          </div>}
        </Link>
        {!mobileOpen && (
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!isCollapsed}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden md:flex shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
        {mobileOpen && (
          <button
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 md:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

                              
      <div className={`flex-1 py-4 space-y-1 overflow-y-auto ${isCollapsed ? 'px-2' : 'px-3'}`}>
        {!isCollapsed && <div className="px-3 pb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Diagnostic Workspace
        </div>}
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onCloseMobile}
              title={isCollapsed ? item.name : undefined}
              aria-label={isCollapsed ? item.name : undefined}
              className={({ isActive }) =>
                `flex items-center ${isCollapsed ? 'justify-center px-2' : 'justify-between px-3'} py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`
              }
            >
              <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
                <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                {!isCollapsed && <span>{item.name}</span>}
              </div>
              {item.highlight && !isCollapsed ? (
                <span className="text-[9px] uppercase font-black tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/25 text-indigo-300 border border-indigo-400/30">
                  Flagship
                </span>
              ) : null}
            </NavLink>
          );
        })}

        <div className="pt-4 mt-3 border-t border-slate-800/80">
          {!isCollapsed && <div className="px-3 pb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            General
          </div>}
          <NavLink
            to="/settings"
            onClick={onCloseMobile}
            title={isCollapsed ? 'Settings' : undefined}
            aria-label={isCollapsed ? 'Settings' : undefined}
            className={({ isActive }) =>
              `flex items-center ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-3'} py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`
            }
          >
            <Settings className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Settings</span>}
          </NavLink>

          <Link
            to="/"
            onClick={onCloseMobile}
            title={isCollapsed ? 'Landing Page' : undefined}
            aria-label={isCollapsed ? 'Landing Page' : undefined}
            className={`flex items-center ${isCollapsed ? 'justify-center px-2' : 'justify-between px-3'} py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all mt-1`}
          >
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
              <Home className="w-4 h-4 shrink-0" />
              {!isCollapsed && <span>Landing Page</span>}
            </div>
            {!isCollapsed && <ChevronRight className="w-3.5 h-3.5 text-slate-600" />}
          </Link>
        </div>
      </div>

                                
      {!isCollapsed && <div className="p-3 mx-3 mb-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-xs space-y-1">
        <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>Hackathon PS 2026</span>
        </div>
        <p className="text-slate-400 text-[10px] leading-tight">
          Strict RAG & Deterministic Gap Classification Active
        </p>
      </div>}

                         
      <div className={`p-3 border-t border-slate-800 bg-slate-950/60 flex items-center ${isCollapsed ? 'flex-col gap-2' : 'justify-between'}`}>
        <div className={`flex items-center gap-2.5 min-w-0 ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
            {getInitials(user?.name)}
          </div>
          {!isCollapsed && <div className="min-w-0">
            <h2 className="text-xs font-bold text-white truncate leading-tight">
              {user?.name || 'Student'}
            </h2>
            <p className="text-[10px] text-slate-400 truncate">
              {user?.email || 'student@demo.com'}
            </p>
          </div>}
        </div>

        <button
          onClick={handleLogout}
          title="Sign Out"
          aria-label="Sign out"
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <>
                                        
      <aside className={`hidden md:flex ${isCollapsed ? 'w-[76px]' : 'w-64'} flex-col shrink-0 h-screen sticky top-0 z-30 transition-[width] duration-200`}>
        {content}
      </aside>

                           
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full h-full bg-slate-900 z-10 animate-in slide-in-from-left duration-200">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
