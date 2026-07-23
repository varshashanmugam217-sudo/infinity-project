import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/common/GlassCard';
import { Badge } from '../components/common/Badge';
import { CodeBlock } from '../components/common/CodeBlock';
import { 
  ArrowLeft, 
  Download, 
  Bookmark, 
  ExternalLink, 
  CheckCircle2, 
  ListChecks, 
  Terminal, 
  Building2, 
  Copy, 
  Check, 
  Sparkles,
  BookOpen,
  Info
} from 'lucide-react';

export const QuestionDetails: React.FC = () => {
  const { selectedQuestion, setActiveTab, toggleBookmark, downloadJson } = useApp();

  const [activeSolutionTab, setActiveSolutionTab] = useState<'python' | 'java' | 'both'>('both');
  const [copiedInput, setCopiedInput] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);

  if (!selectedQuestion) {
    return (
      <GlassCard className="p-12 text-center space-y-4 animate-fadeIn">
        <Info className="w-12 h-12 text-slate-400 mx-auto" />
        <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">No Question Selected</h3>
        <p className="text-xs text-slate-500">Please select a question from the database or generate a new one.</p>
        <button
          onClick={() => setActiveTab('database')}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs"
        >
          Go to Database
        </button>
      </GlassCard>
    );
  }

  const q = selectedQuestion;

  const copyText = (text: string, type: 'input' | 'output') => {
    navigator.clipboard.writeText(text);
    if (type === 'input') {
      setCopiedInput(true);
      setTimeout(() => setCopiedInput(false), 2000);
    } else {
      setCopiedOutput(true);
      setTimeout(() => setCopiedOutput(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header & Actions Bar */}
      <GlassCard className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('database')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            title="Back to Database"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge type="difficulty" text={q.difficulty} />
              <Badge type="category" text={q.category} />
              <Badge type="company" text={q.company} />
              <Badge type="language" text={q.language} />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100">
              {q.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => toggleBookmark(q.id)}
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
              q.isBookmarked 
                ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-300 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400' 
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
            title="Bookmark Question"
          >
            <Bookmark className={`w-4 h-4 ${q.isBookmarked ? 'fill-indigo-600' : ''}`} />
          </button>

          <button
            onClick={() => downloadJson([q], `${q.title.replace(/\s+/g, '_')}.json`)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download JSON</span>
          </button>

          {q.sourceLink && (
            <a
              href={q.sourceLink}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
              title="Open External Source"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </GlassCard>

      {/* Main Grid: Problem Statement & Solutions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Problem Statement, Examples, Constraints, Test Cases */}
        <div className="lg:col-span-2 space-y-6">
          {/* Problem Statement Card */}
          <GlassCard className="p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Problem Statement</span>
            </h3>

            <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans space-y-2">
              <p>{q.problemStatement}</p>
            </div>

            {/* Explanation / Intuition */}
            <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 space-y-1.5 text-xs text-indigo-950 dark:text-indigo-200">
              <span className="font-bold flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300">
                <Sparkles className="w-3.5 h-3.5" />
                Algorithmic Intuition & Approach
              </span>
              <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                {q.explanation}
              </p>
            </div>
          </GlassCard>

          {/* Example Input & Output Card */}
          <GlassCard className="p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Terminal className="w-5 h-5 text-emerald-500" />
              <span>Example Input & Output</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Example Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Example Input</span>
                  <button 
                    onClick={() => copyText(q.exampleInput, 'input')}
                    className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedInput ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedInput ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs border border-slate-800 overflow-x-auto">
                  <code>{q.exampleInput}</code>
                </div>
              </div>

              {/* Example Output */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Example Output</span>
                  <button 
                    onClick={() => copyText(q.exampleOutput, 'output')}
                    className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedOutput ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedOutput ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs border border-slate-800 overflow-x-auto">
                  <code>{q.exampleOutput}</code>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Constraints Card */}
          <GlassCard className="p-6 space-y-3">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <ListChecks className="w-5 h-5 text-amber-500" />
              <span>Constraints</span>
            </h3>

            <ul className="space-y-2">
              {q.constraints.map((c, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  <code className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md text-xs border border-slate-200 dark:border-slate-700">
                    {c}
                  </code>
                </li>
              ))}
            </ul>
          </GlassCard>

          {/* Test Cases Suite */}
          <GlassCard className="p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <CheckCircle2 className="w-5 h-5 text-purple-500" />
              <span>Verified Test Cases Suite ({q.testCases.length})</span>
            </h3>

            <div className="space-y-3">
              {q.testCases.map((tc, idx) => (
                <div 
                  key={tc.id || idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs font-mono"
                >
                  <div className="flex items-center justify-between font-sans">
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      Test Case #{idx + 1}
                    </span>
                    {tc.isEdgeCase && (
                      <span className="px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold text-[10px]">
                        Edge Case
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-[10px] font-sans text-slate-400 block mb-0.5">Input:</span>
                      <div className="p-2 rounded-lg bg-slate-900 text-slate-200 overflow-x-auto">
                        {tc.input}
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] font-sans text-slate-400 block mb-0.5">Expected Output:</span>
                      <div className="p-2 rounded-lg bg-slate-900 text-emerald-400 overflow-x-auto">
                        {tc.expectedOutput}
                      </div>
                    </div>
                  </div>

                  {tc.explanation && (
                    <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-800">
                      Explanation: {tc.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right 1 Col: Verified Python & Java Solutions */}
        <div className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                Code Solutions
              </h3>

              <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
                <button
                  onClick={() => setActiveSolutionTab('both')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${activeSolutionTab === 'both' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs' : 'text-slate-500'}`}
                >
                  Both
                </button>
                <button
                  onClick={() => setActiveSolutionTab('python')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${activeSolutionTab === 'python' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs' : 'text-slate-500'}`}
                >
                  Python
                </button>
                <button
                  onClick={() => setActiveSolutionTab('java')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${activeSolutionTab === 'java' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs' : 'text-slate-500'}`}
                >
                  Java
                </button>
              </div>
            </div>

            {(activeSolutionTab === 'both' || activeSolutionTab === 'python') && (
              <div>
                <CodeBlock code={q.pythonSolution} language="python" title="Python 3 Solution" />
              </div>
            )}

            {(activeSolutionTab === 'both' || activeSolutionTab === 'java') && (
              <div>
                <CodeBlock code={q.javaSolution} language="java" title="Java 17 Solution" />
              </div>
            )}
          </GlassCard>

          {/* Question Metadata Summary Card */}
          <GlassCard className="p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Question Metadata
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">ID</span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{q.id}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Company</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{q.company}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Category</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{q.category}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Difficulty</span>
                <Badge type="difficulty" text={q.difficulty} />
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Created Date</span>
                <span className="text-slate-800 dark:text-slate-200">{q.createdAt}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Source Link</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-mono truncate max-w-[150px]">
                  {q.sourceLink}
                </span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
