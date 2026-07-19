/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LayoutDashboard, User, Terminal, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  activeTab: 'portfolio' | 'dashboard';
  setActiveTab: (tab: 'portfolio' | 'dashboard') => void;
  unreadSubmissionsCount: number;
}

export default function Header({ activeTab, setActiveTab, unreadSubmissionsCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / Brand Name */}
        <div 
          className="flex cursor-pointer items-center space-x-2" 
          onClick={() => setActiveTab('portfolio')}
          id="brand-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-200">
            <span className="font-display text-lg font-bold">A</span>
          </div>
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight text-slate-950">
              ARUNKUMAR A
            </h1>
            <p className="flex items-center text-xs font-medium text-indigo-600">
              <span className="relative mr-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              Analyst & Data Scientist
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-2 sm:space-x-4">
          <button
            id="nav-portfolio-btn"
            onClick={() => setActiveTab('portfolio')}
            className={`flex items-center space-x-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all ${
              activeTab === 'portfolio'
                ? 'bg-slate-100 text-slate-900 shadow-sm'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <User className="h-4 w-4" />
            <span>Portfolio</span>
          </button>

          <button
            id="nav-dashboard-btn"
            onClick={() => setActiveTab('dashboard')}
            className={`relative flex items-center space-x-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent hover:border-slate-200'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
            {unreadSubmissionsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white">
                {unreadSubmissionsCount}
              </span>
            )}
          </button>

          {/* Quick link to resume or contact */}
          <a
            href="#contact"
            id="nav-contact-link"
            onClick={(e) => {
              if (activeTab !== 'portfolio') {
                setActiveTab('portfolio');
              }
            }}
            className="hidden md:flex items-center space-x-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-indigo-600"
          >
            <span>Let's Connect</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </nav>
      </div>
    </header>
  );
}
