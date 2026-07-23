import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/common/GlassCard';
import { Badge } from '../components/common/Badge';
import { Difficulty, CategoryName, Question } from '../types';
import { 
  Search, 
  Filter, 
  Download, 
  Bookmark, 
  Trash2, 
  ExternalLink, 
  CheckSquare, 
  Square, 
  ChevronLeft, 
  ChevronRight,
  Grid3X3,
  List,
  Sparkles,
  Building2,
  Code2
} from 'lucide-react';

export const QuestionDatabase: React.FC = () => {
  const { 
    questions, 
    viewQuestionDetails, 
    downloadJson, 
    toggleBookmark, 
    deleteQuestion,
    searchQuery,
    setSearchQuery,
    setActiveTab
  } = useApp();

  // View Layout
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  // Filters
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCompany, setSelectedCompany] = useState<string>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState<boolean>(false);

  // Checkbox selection
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<Set<string>>(new Set());

  // Pagination
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  // Categories & Companies for dropdowns
  const categoriesList: CategoryName[] = [
    'Arrays & Hashing',
    'Two Pointers',
    'Dynamic Programming',
    'Trees & Graphs',
    'String Manipulation',
    'Linked Lists',
    'Stack & Queue',
    'Bit Manipulation',
    'Sorting & Searching'
  ];

  const companiesList = ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Netflix', 'Uber'];

  // Filter Logic
  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      // Search
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = q.title.toLowerCase().includes(query);
        const matchesProblem = q.problemStatement.toLowerCase().includes(query);
        const matchesCompany = q.company.toLowerCase().includes(query);
        const matchesCategory = q.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesProblem && !matchesCompany && !matchesCategory) {
          return false;
        }
      }

      // Difficulty
      if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) {
        return false;
      }

      // Category
      if (selectedCategory !== 'All' && q.category !== selectedCategory) {
        return false;
      }

      // Company
      if (selectedCompany !== 'All' && q.company !== selectedCompany) {
        return false;
      }

      // Language
      if (selectedLanguage !== 'All') {
        if (selectedLanguage === 'Python' && !q.language.includes('Python')) return false;
        if (selectedLanguage === 'Java' && !q.language.includes('Java')) return false;
      }

      // Bookmark
      if (showBookmarkedOnly && !q.isBookmarked) {
        return false;
      }

      return true;
    });
  }, [questions, searchQuery, selectedDifficulty, selectedCategory, selectedCompany, selectedLanguage, showBookmarkedOnly]);

  // Pagination Calculation
  const totalPages = Math.ceil(filteredQuestions.length / itemsPerPage) || 1;
  const paginatedQuestions = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredQuestions.slice(start, start + itemsPerPage);
  }, [filteredQuestions, currentPage]);

  // Handle Checkbox Selection
  const toggleSelectQuestion = (id: string) => {
    setSelectedQuestionIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    if (selectedQuestionIds.size === paginatedQuestions.length && paginatedQuestions.length > 0) {
      setSelectedQuestionIds(new Set());
    } else {
      setSelectedQuestionIds(new Set(paginatedQuestions.map(q => q.id)));
    }
  };

  const handleDownloadSelected = () => {
    const selectedList = questions.filter(q => selectedQuestionIds.has(q.id));
    if (selectedList.length === 0) {
      downloadJson(filteredQuestions, 'Filtered_Questions_Export.json');
    } else {
      downloadJson(selectedList, 'Selected_Questions_Export.json');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Controls & Filter Panel */}
      <GlassCard className="p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, problem statement, company, category..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Action Buttons: Download Selected, Select All, Layout Switcher */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              onClick={handleSelectAll}
              className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {selectedQuestionIds.size === paginatedQuestions.length && paginatedQuestions.length > 0 ? (
                <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              ) : (
                <Square className="w-4 h-4 text-slate-400" />
              )}
              <span>Select All</span>
            </button>

            <button
              onClick={handleDownloadSelected}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Selected JSON ({selectedQuestionIds.size})</span>
            </button>

            <button
              onClick={() => setShowBookmarkedOnly(prev => !prev)}
              className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                showBookmarkedOnly 
                  ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border-indigo-300 dark:border-indigo-800' 
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
              title="Filter Bookmarked Questions"
            >
              <Bookmark className={`w-4 h-4 ${showBookmarkedOnly ? 'fill-indigo-600 text-indigo-600' : ''}`} />
            </button>

            {/* Layout Switcher */}
            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setViewMode('cards')}
                className={`p-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${viewMode === 'cards' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs' : 'text-slate-500'}`}
                title="Card Grid View"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${viewMode === 'table' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs' : 'text-slate-500'}`}
                title="Table List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Multi-Filters Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          {/* Difficulty Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => { setSelectedDifficulty(e.target.value); setCurrentPage(1); }}
              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs focus:ring-1 focus:ring-indigo-500"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs focus:ring-1 focus:ring-indigo-500"
            >
              <option value="All">All Categories</option>
              {categoriesList.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Company Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Company</label>
            <select
              value={selectedCompany}
              onChange={(e) => { setSelectedCompany(e.target.value); setCurrentPage(1); }}
              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs focus:ring-1 focus:ring-indigo-500"
            >
              <option value="All">All Companies</option>
              {companiesList.map((comp, idx) => (
                <option key={idx} value={comp}>{comp}</option>
              ))}
            </select>
          </div>

          {/* Language Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Language</label>
            <select
              value={selectedLanguage}
              onChange={(e) => { setSelectedLanguage(e.target.value); setCurrentPage(1); }}
              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs focus:ring-1 focus:ring-indigo-500"
            >
              <option value="All">All Languages</option>
              <option value="Python">Python Solution</option>
              <option value="Java">Java Solution</option>
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Main Questions Content */}
      {paginatedQuestions.length === 0 ? (
        <GlassCard className="p-12 text-center space-y-3">
          <Filter className="w-12 h-12 text-slate-400 mx-auto opacity-50" />
          <h4 className="text-base font-bold text-slate-700 dark:text-slate-300">No Questions Found</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Try adjusting your search terms or filters to locate questions in the repository.
          </p>
          <button
            onClick={() => setActiveTab('generate')}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-md"
          >
            Generate New Questions
          </button>
        </GlassCard>
      ) : viewMode === 'cards' ? (
        /* CARD GRID LAYOUT */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginatedQuestions.map((q) => {
            const isSelected = selectedQuestionIds.has(q.id);

            return (
              <GlassCard 
                key={q.id} 
                className={`p-5 flex flex-col justify-between space-y-4 relative ${
                  isSelected ? 'border-indigo-500 dark:border-indigo-500 ring-2 ring-indigo-500/20' : ''
                }`}
              >
                <div className="space-y-3">
                  {/* Top Bar: Checkbox & Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <button 
                      onClick={() => toggleSelectQuestion(q.id)}
                      className="text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
                    >
                      {isSelected ? (
                        <CheckSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Badge type="difficulty" text={q.difficulty} />
                      <Badge type="company" text={q.company} />
                    </div>

                    <button
                      onClick={() => toggleBookmark(q.id)}
                      className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors cursor-pointer"
                    >
                      <Bookmark className={`w-4 h-4 ${q.isBookmarked ? 'fill-indigo-600 text-indigo-600' : ''}`} />
                    </button>
                  </div>

                  {/* Title */}
                  <h4 
                    onClick={() => viewQuestionDetails(q)}
                    className="text-base font-bold text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer line-clamp-2"
                  >
                    {q.title}
                  </h4>

                  {/* Category & Language Tags */}
                  <div className="flex items-center gap-1.5 flex-wrap text-xs">
                    <Badge type="category" text={q.category} />
                    <Badge type="language" text={q.language} />
                  </div>

                  {/* Problem Statement Snippet */}
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {q.problemStatement}
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400">{q.createdAt}</span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => downloadJson([q], `${q.title.replace(/\s+/g, '_')}.json`)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                      title="Download JSON"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => deleteQuestion(q.id)}
                      className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-600 dark:text-rose-400 transition-colors cursor-pointer"
                      title="Delete Question"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => viewQuestionDetails(q)}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1 transition-all shadow-2xs cursor-pointer"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      ) : (
        /* TABLE LIST VIEW */
        <GlassCard className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3 w-10 text-center">
                    <button onClick={handleSelectAll}>
                      {selectedQuestionIds.size === paginatedQuestions.length && paginatedQuestions.length > 0 ? (
                        <CheckSquare className="w-4 h-4 text-indigo-600" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" />
                      )}
                    </button>
                  </th>
                  <th className="p-3 font-semibold">Title</th>
                  <th className="p-3 font-semibold">Difficulty</th>
                  <th className="p-3 font-semibold">Category</th>
                  <th className="p-3 font-semibold">Company</th>
                  <th className="p-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
                {paginatedQuestions.map((q) => {
                  const isSelected = selectedQuestionIds.has(q.id);

                  return (
                    <tr 
                      key={q.id} 
                      className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors ${
                        isSelected ? 'bg-indigo-50/50 dark:bg-indigo-950/30' : ''
                      }`}
                    >
                      <td className="p-3 text-center">
                        <button onClick={() => toggleSelectQuestion(q.id)}>
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-indigo-600" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      </td>
                      <td className="p-3 font-semibold">
                        <button 
                          onClick={() => viewQuestionDetails(q)}
                          className="hover:text-indigo-600 dark:hover:text-indigo-400 text-left line-clamp-1 cursor-pointer"
                        >
                          {q.title}
                        </button>
                      </td>
                      <td className="p-3">
                        <Badge type="difficulty" text={q.difficulty} />
                      </td>
                      <td className="p-3">
                        <Badge type="category" text={q.category} />
                      </td>
                      <td className="p-3">
                        <Badge type="company" text={q.company} />
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => viewQuestionDetails(q)}
                            className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors"
                            title="View Question Details"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => downloadJson([q], `${q.title}.json`)}
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                            title="Download JSON"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteQuestion(q.id)}
                            className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2">
          <span>
            Showing page <strong className="text-slate-800 dark:text-slate-200">{currentPage}</strong> of <strong className="text-slate-800 dark:text-slate-200">{totalPages}</strong> ({filteredQuestions.length} total)
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
