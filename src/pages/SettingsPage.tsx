import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/common/GlassCard';
import { 
  Settings, 
  Moon, 
  Sun, 
  Trash2, 
  Info, 
  Database, 
  CheckCircle2, 
  Cpu, 
  Code2, 
  BrainCircuit,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { 
    darkMode, 
    toggleDarkMode, 
    clearAllQuestions, 
    questions, 
    showNotification,
    downloadJson
  } = useApp();

  const [showConfirmClear, setShowConfirmClear] = useState(false);

  const handleConfirmClear = () => {
    clearAllQuestions();
    setShowConfirmClear(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <GlassCard className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border-none shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-semibold backdrop-blur-md">
            <Settings className="w-3.5 h-3.5" />
            <span>Preferences & System Control</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Settings & System Configuration
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Customize appearance, manage local question repository storage, and view system specifications.
          </p>
        </div>
      </GlassCard>

      {/* Appearance & Theme Toggle */}
      <GlassCard className="p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          {darkMode ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
          <span>Appearance & Theme</span>
        </h3>

        <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <div className="space-y-0.5">
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Dark Mode Display
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Toggle between high-contrast Dark Mode and crisp Light Mode.
            </p>
          </div>

          <button
            onClick={toggleDarkMode}
            className={`relative w-14 h-8 rounded-full transition-colors cursor-pointer p-1 ${
              darkMode ? 'bg-indigo-600' : 'bg-slate-300'
            }`}
          >
            <div 
              className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform flex items-center justify-center ${
                darkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            >
              {darkMode ? <Moon className="w-3.5 h-3.5 text-indigo-600" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
            </div>
          </button>
        </div>
      </GlassCard>

      {/* Database Management & Danger Zone */}
      <GlassCard className="p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <Database className="w-5 h-5 text-rose-500" />
          <span>Database Management</span>
        </h3>

        <div className="space-y-3">
          {/* Export Backup First */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="space-y-0.5">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Backup Repository
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Download a complete JSON snapshot of all {questions.length} saved questions.
              </p>
            </div>

            <button
              onClick={() => downloadJson(questions, 'PQG_Full_Database_Backup.json')}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition-all cursor-pointer shrink-0"
            >
              Download Backup
            </button>
          </div>

          {/* Clear Database Button */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/50">
            <div className="space-y-0.5">
              <span className="text-sm font-semibold text-rose-900 dark:text-rose-200">
                Clear All Questions (Mock Reset)
              </span>
              <p className="text-xs text-rose-700/80 dark:text-rose-300/70">
                Deletes all questions from local memory store.
              </p>
            </div>

            <button
              onClick={() => setShowConfirmClear(true)}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs shadow-md shadow-rose-600/20 flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear Database</span>
            </button>
          </div>
        </div>

        {/* Confirmation Modal */}
        {showConfirmClear && (
          <div className="p-4 rounded-xl bg-rose-100 dark:bg-rose-950 border border-rose-300 dark:border-rose-800 space-y-3 animate-fadeIn">
            <div className="flex items-center gap-2 text-rose-900 dark:text-rose-200 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <span>Confirm Permanent Deletion?</span>
            </div>
            <p className="text-xs text-rose-800 dark:text-rose-300">
              This action will clear all {questions.length} programming questions stored in local memory. You can always restore defaults.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleConfirmClear}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 transition-colors"
              >
                Yes, Clear Everything
              </button>
              <button
                onClick={() => setShowConfirmClear(false)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </GlassCard>

      {/* About Section */}
      <GlassCard className="p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <Info className="w-5 h-5 text-indigo-500" />
          <span>About Automated Programming Question Generation</span>
        </h3>

        <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
          <p>
            <strong>Automated Programming Question Generation using AI</strong> is an advanced web application designed to synthesize algorithmic coding interview challenges, edge case test suites, and optimized Python 3 & Java 17 solutions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                <BrainCircuit className="w-4 h-4" /> AI Models Integrated
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Gemini 2.5 Flash SDK runtime for structured problem synthesis and code validation.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Code2 className="w-4 h-4" /> Multi-Language Output
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Generates complete Python & Java code implementations with O(N) complexity constraints.
              </p>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-400 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span>Built with React, Vite, TypeScript, Tailwind CSS, Lucide Icons & Recharts</span>
            <span>Version 2.5.0</span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
