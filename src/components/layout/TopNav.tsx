import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sun, 
  Moon, 
  Search, 
  Menu, 
  Sparkles, 
  Download, 
  Bell, 
  X, 
  BrainCircuit,
  CheckCircle2,
  Database
} from 'lucide-react';

interface TopNavProps {
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const TopNav: React.FC<TopNavProps> = ({ setMobileOpen }) => {
  const { 
    activeTab, 
    setActiveTab, 
    darkMode, 
    toggleDarkMode, 
    searchQuery, 
    setSearchQuery,
    notification,
    questions,
    downloadHistory
  } = useApp();

  const [showNotificationsMenu, setShowNotificationsMenu] = useState(false);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Analytics & Overview';
      case 'generate': return 'AI Question Generator';
      case 'database': return 'Question Repository Database';
      case 'details': return 'Question Detailed Analysis';
      case 'categories': return 'Topic Categories & Distribution';
      case 'downloads': return 'Download Export History';
      case 'settings': return 'System Settings & Configuration';
      default: return 'Automated Question Generator';
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (activeTab !== 'database' && e.target.value.trim() !== '') {
      setActiveTab('database');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#0F0F12]/80 backdrop-blur-md border-b border-white/10 text-slate-200 transition-colors">
      {/* Toast Notification Banner */}
      {notification && (
        <div className="bg-blue-600/90 backdrop-blur-md text-white px-4 py-2 text-xs font-medium flex items-center justify-between border-b border-blue-400/30 shadow-lg animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{notification}</span>
          </div>
          <button onClick={() => {}} className="text-white/80 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Page Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 lg:hidden cursor-pointer"
            aria-label="Open Sidebar Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span>{getPageTitle()}</span>
              {activeTab === 'generate' && (
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30">
                  <Sparkles className="w-3 h-3" /> Live Generator
                </span>
              )}
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block font-mono">
              Automated Programming Question Generation • Gemini AI
            </p>
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 focus-within:border-blue-500/50 transition-all">
            <Search className="w-4 h-4 text-slate-500 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search database..."
              className="bg-transparent border-none focus:outline-hidden text-xs text-slate-200 placeholder-slate-500 w-full"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-slate-500 hover:text-slate-300"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Quick Actions */}
        <div className="flex items-center gap-3">
          {/* Quick AI Generate Button */}
          <button
            onClick={() => setActiveTab('generate')}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-md shadow-blue-600/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Questions</span>
          </button>

          {/* Quick Database Shortcut */}
          <button
            onClick={() => setActiveTab('database')}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 relative transition-colors cursor-pointer"
            title="Question Database"
          >
            <Database className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          </button>

          {/* Downloads Shortcut */}
          <button
            onClick={() => setActiveTab('downloads')}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 relative transition-colors cursor-pointer"
            title="Download Exports"
          >
            <Download className="w-4 h-4" />
            {downloadHistory.length > 0 && (
              <span className="absolute top-1 right-1 px-1 py-0.2 text-[9px] font-bold rounded-full bg-emerald-500 text-white">
                {downloadHistory.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotificationsMenu(prev => !prev)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 relative transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            </button>

            {showNotificationsMenu && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[#0F0F12] border border-white/10 shadow-2xl p-4 z-50 text-xs text-slate-200">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                  <span className="font-bold text-sm text-white">Notifications</span>
                  <button onClick={() => setShowNotificationsMenu(false)} className="text-slate-500 hover:text-slate-300">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2.5">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 flex gap-2.5">
                    <BrainCircuit className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">AI Engine Online</p>
                      <p className="text-[11px] text-slate-400">Gemini 2.5 Flash ready for code synthesis.</p>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex gap-2.5">
                    <Database className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">{questions.length} Questions Loaded</p>
                      <p className="text-[11px] text-slate-400">Database indexed and searchable.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* AI Online Indicator */}
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] uppercase font-bold text-slate-400">AI Online</span>
          </div>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>

          {/* User Profile Avatar */}
          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-violet-500 border border-white/20 text-white font-bold text-xs flex items-center justify-center shadow-md">
              AI
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
