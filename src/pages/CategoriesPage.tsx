import React from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/common/GlassCard';
import { MOCK_CATEGORIES } from '../data/mockData';
import { 
  Grid, 
  GitBranch, 
  Zap, 
  Network, 
  FileText, 
  Link as LinkIcon, 
  Layers, 
  Binary, 
  Search, 
  ArrowRight,
  Code2
} from 'lucide-react';

export const CategoriesPage: React.FC = () => {
  const { questions, setActiveTab, setSearchQuery } = useApp();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Grid': return Grid;
      case 'GitBranch': return GitBranch;
      case 'Zap': return Zap;
      case 'Network': return Network;
      case 'FileText': return FileText;
      case 'Link': return LinkIcon;
      case 'Layers': return Layers;
      case 'Binary': return Binary;
      case 'Search': return Search;
      default: return Code2;
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    setSearchQuery(categoryName);
    setActiveTab('database');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <GlassCard className="p-6 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white border-none shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-semibold backdrop-blur-md">
            <Grid className="w-3.5 h-3.5" />
            <span>Core Computer Science Domains</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Algorithmic Categories & Topic Distribution
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Browse programming question counts across 9 specialized data structures and algorithm categories. Select any category to filter the full question repository.
          </p>
        </div>
      </GlassCard>

      {/* Grid of Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CATEGORIES.map((cat) => {
          const IconComponent = getCategoryIcon(cat.iconName);
          const realCount = questions.filter(q => q.category === cat.name).length;
          const displayCount = realCount > 0 ? realCount : cat.count;

          return (
            <GlassCard 
              key={cat.id} 
              className="p-6 flex flex-col justify-between space-y-4 hover:border-indigo-400/80 transition-all cursor-pointer group"
              onClick={() => handleCategoryClick(cat.name)}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-extrabold text-xs">
                    {displayCount} Questions
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  {cat.name}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                {/* Difficulty breakdown */}
                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold">
                    Easy: {cat.easyCount}
                  </div>
                  <div className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-semibold">
                    Med: {cat.mediumCount}
                  </div>
                  <div className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 font-semibold">
                    Hard: {cat.hardCount}
                  </div>
                </div>

                {/* Top Companies */}
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Top Companies:</span>
                  <div className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                    {cat.topCompanies.join(', ')}
                  </div>
                </div>

                <button className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-indigo-600 group-hover:text-white text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-all">
                  <span>Explore Questions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};
