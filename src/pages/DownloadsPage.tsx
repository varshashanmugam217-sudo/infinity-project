import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/common/GlassCard';
import { 
  Download, 
  FileText, 
  CheckCircle2, 
  Search, 
  HardDrive, 
  Calendar, 
  Sparkles,
  FileJson
} from 'lucide-react';

export const DownloadsPage: React.FC = () => {
  const { downloadHistory, downloadJson, questions } = useApp();
  const [filterSearch, setFilterSearch] = useState('');

  const filteredHistory = downloadHistory.filter(item => 
    item.fileName.toLowerCase().includes(filterSearch.toLowerCase()) ||
    (item.category && item.category.toLowerCase().includes(filterSearch.toLowerCase()))
  );

  const handleRedownload = (item: typeof downloadHistory[0]) => {
    downloadJson(questions.slice(0, item.questionCount || 3), item.fileName);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <GlassCard className="p-6 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white border-none shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/30 text-emerald-200 text-xs font-semibold backdrop-blur-md">
              <Download className="w-3.5 h-3.5" />
              <span>Export History Log</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold">
              JSON Download History & Backups
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Track and re-download previously generated JSON programming question batches.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 text-xs font-semibold backdrop-blur-md shrink-0">
            <HardDrive className="w-4 h-4 text-emerald-400" />
            <span>Total Exports: {downloadHistory.length}</span>
          </div>
        </div>
      </GlassCard>

      {/* Filter Bar */}
      <GlassCard className="p-4 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filterSearch}
            onChange={(e) => setFilterSearch(e.target.value)}
            placeholder="Search export history by filename or category..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <button
          onClick={() => downloadJson(questions, 'Full_Database_Export.json')}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Export Full DB JSON</span>
        </button>
      </GlassCard>

      {/* History Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-3.5 font-semibold">File Name</th>
                <th className="p-3.5 font-semibold">Category Scope</th>
                <th className="p-3.5 font-semibold">Questions</th>
                <th className="p-3.5 font-semibold">Size</th>
                <th className="p-3.5 font-semibold">Timestamp</th>
                <th className="p-3.5 font-semibold">Status</th>
                <th className="p-3.5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
              {filteredHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-3.5 font-bold flex items-center gap-2">
                    <FileJson className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="truncate max-w-xs">{item.fileName}</span>
                  </td>
                  <td className="p-3.5 font-medium text-slate-600 dark:text-slate-400">
                    {item.category || 'Batch Export'}
                  </td>
                  <td className="p-3.5 font-semibold">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs">
                      {item.questionCount} Qs
                    </span>
                  </td>
                  <td className="p-3.5 font-mono text-xs text-slate-500">
                    {item.fileSize}
                  </td>
                  <td className="p-3.5 text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.date}</span>
                  </td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-[10px] inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => handleRedownload(item)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-300 font-semibold text-xs transition-all cursor-pointer flex items-center gap-1 ml-auto"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};
