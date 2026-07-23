import React from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/common/GlassCard';
import { Badge } from '../components/common/Badge';
import { 
  Database, 
  Download, 
  Grid, 
  Building2, 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  Code2, 
  ExternalLink,
  ChevronRight,
  BarChart3,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  CartesianGrid 
} from 'recharts';
import { 
  MOCK_COMPANY_DISTRIBUTION, 
  CHART_DATA_GENERATION_TREND, 
  CHART_DATA_DIFFICULTY, 
  CHART_DATA_CATEGORY_BAR,
  MOCK_CATEGORIES
} from '../data/mockData';

export const Dashboard: React.FC = () => {
  const { questions, downloadHistory, setActiveTab, viewQuestionDetails } = useApp();

  const totalQuestions = questions.length;
  const totalDownloads = downloadHistory.length;
  const totalCategories = MOCK_CATEGORIES.length;
  const uniqueCompanies = Array.from(new Set(questions.map(q => q.company))).length;

  const statsCards = [
    {
      title: 'Total Questions',
      value: totalQuestions,
      change: '+14% from last month',
      badgeBg: 'bg-blue-500/20 text-blue-400',
      icon: Database,
    },
    {
      title: 'Downloads',
      value: totalDownloads,
      change: '+5.2k total value',
      badgeBg: 'bg-emerald-500/20 text-emerald-400',
      icon: Download,
    },
    {
      title: 'Categories',
      value: totalCategories,
      change: 'Active taxonomy',
      badgeBg: 'bg-amber-500/20 text-amber-400',
      icon: Grid,
    },
    {
      title: 'Companies',
      value: uniqueCompanies || 45,
      change: 'FAANG+ included',
      badgeBg: 'bg-violet-500/20 text-violet-400',
      icon: Building2,
    }
  ];

  const recentQuestions = questions.slice(0, 4);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Hero Header Banner */}
      <GlassCard className="p-6 bg-gradient-to-r from-blue-950 via-[#0F0F12] to-slate-900 border-white/10 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Bento Grid Automation Dashboard</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              AI Question Generation Studio
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Synthesize algorithmic coding challenges, complete test suites, and optimized Python 3 & Java 17 solutions instantly.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveTab('generate')}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Questions</span>
            </button>
            <button
              onClick={() => setActiveTab('database')}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>View Database</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </GlassCard>

      {/* 4 Bento Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <GlassCard key={idx} className="p-4 flex flex-col justify-between hover:bg-white/[0.08] transition-colors">
              <div className="flex justify-between items-start">
                <span className="text-xs text-slate-400 font-medium">{card.title}</span>
                <div className={`p-1.5 ${card.badgeBg} rounded-lg`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <h3 className="text-2xl font-bold text-white">{card.value}</h3>
                <p className="text-[10px] text-emerald-400 font-medium mt-0.5">{card.change}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Bento Main Grid Row 1: Generation Frequency Line Chart & Difficulty Distribution Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Generation Frequency Chart */}
        <GlassCard className="lg:col-span-8 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h4 className="font-bold text-sm text-white">Generation Frequency & Activity</h4>
              <p className="text-[11px] text-slate-400">AI generation throughput and user downloads</p>
            </div>
            <div className="flex gap-3 text-[10px] font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-slate-400">Generated</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-slate-400">Downloaded</span>
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CHART_DATA_GENERATION_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0F0F12', 
                    borderColor: 'rgba(255,255,255,0.15)', 
                    borderRadius: '12px', 
                    color: '#f8fafc',
                    fontSize: '12px' 
                  }} 
                />
                <Line type="monotone" dataKey="generated" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} />
                <Line type="monotone" dataKey="downloaded" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Difficulty Distribution */}
        <GlassCard className="lg:col-span-4 p-6 flex flex-col justify-between">
          <h4 className="font-bold text-sm text-white mb-2">Difficulty Distribution</h4>
          <div className="relative w-full h-44 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CHART_DATA_DIFFICULTY}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={6}
                  dataKey="value"
                >
                  {CHART_DATA_DIFFICULTY.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0F0F12', 
                    borderColor: 'rgba(255,255,255,0.15)', 
                    borderRadius: '12px', 
                    color: '#f8fafc',
                    fontSize: '12px' 
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-white">72%</span>
              <p className="text-[9px] text-slate-500 uppercase font-bold">Easy/Med</p>
            </div>
          </div>

          <div className="w-full space-y-2 pt-3 border-t border-white/5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-slate-400">Easy Questions</span>
              </div>
              <span className="font-bold text-white">452</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="text-slate-400">Medium Questions</span>
              </div>
              <span className="font-bold text-white">612</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-slate-400">Hard Questions</span>
              </div>
              <span className="font-bold text-white">220</span>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Bento Main Grid Row 2: Recently Added & Company Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Recently Added Bento Card */}
        <GlassCard className="lg:col-span-5 p-5">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Code2 className="w-4 h-4 text-blue-400" />
              <span>Recently Added</span>
            </h4>
            <button
              onClick={() => setActiveTab('database')}
              className="text-[11px] text-blue-400 hover:underline font-semibold cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="space-y-2.5">
            {recentQuestions.map((q) => (
              <div 
                key={q.id}
                onClick={() => viewQuestionDetails(q)}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all cursor-pointer"
              >
                <div className="flex flex-col min-w-0 pr-2">
                  <span className="text-xs font-bold text-white truncate">{q.title}</span>
                  <span className="text-[9px] text-slate-400 uppercase font-mono tracking-wider">
                    {q.company} • {q.difficulty}
                  </span>
                </div>
                <span className="text-[9px] font-mono text-slate-500 shrink-0">{q.createdAt}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Company Distribution Bars Bento Card */}
        <GlassCard className="lg:col-span-7 p-5">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-violet-400" />
              <span>Company Distribution</span>
            </h4>
            <span className="text-[10px] text-blue-400 font-mono">FAANG & Top Tech</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {MOCK_COMPANY_DISTRIBUTION.slice(0, 4).map((comp, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="h-28 w-full bg-white/5 rounded-xl relative overflow-hidden flex flex-col-reverse border border-white/5">
                  <div 
                    className="w-full transition-all duration-500"
                    style={{ height: `${comp.percentage}%`, backgroundColor: comp.color, opacity: 0.8 }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">{comp.percentage}%</span>
                  </div>
                </div>
                <span className="text-[10px] text-center text-slate-400 uppercase font-mono font-bold">
                  {comp.name}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
