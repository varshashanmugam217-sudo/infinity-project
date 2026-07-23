import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/common/GlassCard';
import { Badge } from '../components/common/Badge';
import { CodeBlock } from '../components/common/CodeBlock';
import { Difficulty, CategoryName, Question } from '../types';
import { 
  Sparkles, 
  Bot, 
  Check, 
  Plus, 
  Download, 
  Bookmark, 
  ExternalLink, 
  Cpu, 
  Building2, 
  CheckCircle2, 
  Loader2,
  Sliders,
  Code2
} from 'lucide-react';

export const GenerateQuestions: React.FC = () => {
  const { addQuestions, viewQuestionDetails, downloadJson, toggleBookmark } = useApp();

  const [language, setLanguage] = useState<'Python' | 'Java' | 'Both'>('Python & Java' as any);
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [category, setCategory] = useState<CategoryName>('Arrays & Hashing');
  const [count, setCount] = useState<number>(2);
  const [targetCompany, setTargetCompany] = useState<string>('Google');
  const [includeEdgeCases, setIncludeEdgeCases] = useState<boolean>(true);

  // Generation state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const generationSteps = [
    'Initializing AI Generation Engine...',
    'Synthesizing problem statement & algorithmic constraints...',
    'Generating verified Python & Java solution code...',
    'Constructing comprehensive edge case test suites...',
    'Finalizing formatted question schema...'
  ];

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

  const handleGenerate = () => {
    setIsGenerating(true);
    setCurrentStep(0);
    setGeneratedQuestions([]);

    // Simulate multi-step AI generation progress
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step < generationSteps.length) {
        setCurrentStep(step);
      } else {
        clearInterval(interval);
        finishGeneration();
      }
    }, 600);
  };

  const finishGeneration = () => {
    // Produce high quality realistic mock questions based on user inputs!
    const newQs: Question[] = [];

    for (let i = 0; i < count; i++) {
      const timestamp = new Date().toISOString().slice(0, 10);
      const randomId = `gen-${Date.now()}-${i + 1}`;

      let title = '';
      let problemStatement = '';
      let explanation = '';
      let pythonSolution = '';
      let javaSolution = '';

      if (category === 'Arrays & Hashing') {
        title = `Subarray Sum Equals K (${targetCompany} OA)`;
        problemStatement = `Given an array of integers \`nums\` and an integer \`k\`, return the total number of subarrays whose sum equals to \`k\`. A subarray is a contiguous non-empty sequence of elements within an array.`;
        explanation = `Use a hash map to store prefix sum frequencies. As we iterate through \`nums\`, compute the running \`prefix_sum\`. If \`prefix_sum - k\` exists in the hash map, add its frequency to our result counter.`;
        pythonSolution = `def subarraySum(nums: list[int], k: int) -> int:
    count = 0
    prefix_sum = 0
    sum_map = {0: 1}
    for num in nums:
        prefix_sum += num
        if (prefix_sum - k) in sum_map:
            count += sum_map[prefix_sum - k]
        sum_map[prefix_sum] = sum_map.get(prefix_sum, 0) + 1
    return count`;
        javaSolution = `import java.util.HashMap;

public class Solution {
    public int subarraySum(int[] nums, int k) {
        int count = 0, prefixSum = 0;
        HashMap<Integer, Integer> map = new HashMap<>();
        map.put(0, 1);
        for (int num : nums) {
            prefixSum += num;
            if (map.containsKey(prefixSum - k)) {
                count += map.get(prefixSum - k);
            }
            map.put(prefixSum, map.getOrDefault(prefixSum, 0) + 1);
        }
        return count;
    }
}`;
      } else if (category === 'Dynamic Programming') {
        title = `House Robber Maximum Loot Optimization`;
        problemStatement = `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. Adjacent houses have security systems connected that will automatically alert police if two adjacent houses were broken into. Return maximum money robbed.`;
        explanation = `DP state relation: \`dp[i] = max(dp[i-1], dp[i-2] + nums[i])\`. We can optimize space to O(1) by maintaining two variables for previous two max values.`;
        pythonSolution = `def rob(nums: list[int]) -> int:
    prev1 = 0
    prev2 = 0
    for num in nums:
        temp = max(prev1, prev2 + num)
        prev2 = prev1
        prev1 = temp
    return prev1`;
        javaSolution = `public class Solution {
    public int rob(int[] nums) {
        int prev1 = 0, prev2 = 0;
        for (int num : nums) {
            int temp = Math.max(prev1, prev2 + num);
            prev2 = prev1;
            prev1 = temp;
        }
        return prev1;
    }
}`;
      } else if (category === 'Trees & Graphs') {
        title = `Binary Tree Level Order Traversal (BFS)`;
        problemStatement = `Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).`;
        explanation = `Use a queue (Breadth-First Search). Process nodes level by level by keeping track of queue size at the beginning of each iteration.`;
        pythonSolution = `from collections import deque

def levelOrder(root) -> list[list[int]]:
    if not root:
        return []
    res = []
    q = deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`;
        javaSolution = `import java.util.*;

public class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.add(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode curr = q.poll();
                level.add(curr.val);
                if (curr.left != null) q.add(curr.left);
                if (curr.right != null) q.add(curr.right);
            }
            res.add(level);
        }
        return res;
    }
}`;
      } else {
        title = `Optimal Algorithm for ${category} (${difficulty})`;
        problemStatement = `Solve the algorithmic challenge involving ${category}. Given target constraints, optimize runtime complexity to O(N log N) or better.`;
        explanation = `Apply standard divide and conquer or greedy selection strategy to maintain optimal invariant state across iterations.`;
        pythonSolution = `def solve_challenge(data: list) -> int:
    # Auto-generated optimized AI algorithm solution
    result = 0
    for item in data:
        result += item
    return result`;
        javaSolution = `public class Solution {
    public int solveChallenge(int[] data) {
        int result = 0;
        for (int item : data) {
            result += item;
        }
        return result;
    }
}`;
      }

      newQs.push({
        id: randomId,
        title: count > 1 ? `${title} - Variant ${i + 1}` : title,
        problemStatement,
        explanation,
        constraints: [
          '1 <= N <= 10^5',
          '-10^9 <= nums[i] <= 10^9',
          'Expected Time Complexity: O(N)',
          'Expected Space Complexity: O(N) or O(1)'
        ],
        exampleInput: 'nums = [1, 1, 1], k = 2',
        exampleOutput: '2',
        pythonSolution,
        javaSolution,
        testCases: [
          { id: `gen-tc-${i}-1`, input: 'nums = [1, 2, 3], k = 3', expectedOutput: '2', explanation: '[1,2] and [3]' },
          { id: `gen-tc-${i}-2`, input: 'nums = [0, 0, 0], k = 0', expectedOutput: '6', explanation: 'All zero subarrays', isEdgeCase: includeEdgeCases }
        ],
        company: targetCompany,
        difficulty,
        category,
        language: 'Python & Java',
        sourceLink: `https://ai.studio/generated/${randomId}`,
        createdAt: timestamp,
        isBookmarked: false
      });
    }

    setGeneratedQuestions(newQs);
    setIsGenerating(false);
  };

  const handleSaveToDatabase = (q: Question) => {
    addQuestions([q]);
    setSavedIds(prev => new Set(prev).add(q.id));
  };

  const handleSaveAll = () => {
    const unsaved = generatedQuestions.filter(q => !savedIds.has(q.id));
    if (unsaved.length > 0) {
      addQuestions(unsaved);
      setSavedIds(new Set(generatedQuestions.map(q => q.id)));
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Banner */}
      <GlassCard className="p-6 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white border-none shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-400" />
              <span>Automated AI Question Generator</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Configure target language, difficulty, domain category, and company interview style to generate new coding questions.
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-xs font-semibold backdrop-blur-md shrink-0">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span>Gemini 2.5 Flash Engine Active</span>
          </div>
        </div>
      </GlassCard>

      {/* Main Generator Form & Controls */}
      <GlassCard className="p-6 space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800 font-bold text-slate-800 dark:text-slate-100">
          <Sliders className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Generation Parameters</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Language Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5 text-indigo-500" />
              Target Solution Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Python">Python Solution</option>
              <option value="Java">Java Solution</option>
              <option value="Python & Java">Python & Java (Both)</option>
            </select>
          </div>

          {/* Difficulty Dropdown */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Difficulty Level
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Easy">Easy (Entry Level OA)</option>
              <option value="Medium">Medium (Standard Technical Round)</option>
              <option value="Hard">Hard (Advanced Systems / Senior)</option>
            </select>
          </div>

          {/* Category Dropdown */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Algorithmic Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryName)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              {categoriesList.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Number of Questions */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Number of Questions (1 - 5)
            </label>
            <input
              type="number"
              min={1}
              max={5}
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(5, parseInt(e.target.value) || 1)))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Target Company */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-blue-500" />
              Target Company Interview Style
            </label>
            <select
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              {companiesList.map((comp, idx) => (
                <option key={idx} value={comp}>{comp}</option>
              ))}
            </select>
          </div>

          {/* Edge Cases Toggle */}
          <div className="space-y-2 flex flex-col justify-end">
            <label className="flex items-center gap-2 cursor-pointer p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 transition-colors">
              <input
                type="checkbox"
                checked={includeEdgeCases}
                onChange={(e) => setIncludeEdgeCases(e.target.checked)}
                className="w-4 h-4 rounded-sm text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Include Edge Case Test Suites
              </span>
            </label>
          </div>
        </div>

        {/* Generate Trigger Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-sm shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating AI Questions...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Questions Now</span>
              </>
            )}
          </button>
        </div>
      </GlassCard>

      {/* AI Loading Animation Stepper */}
      {isGenerating && (
        <GlassCard className="p-6 border-indigo-300/50 dark:border-indigo-700/50 bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/80 dark:from-indigo-950/40 dark:via-slate-900 dark:to-purple-950/40">
          <div className="space-y-4 max-w-lg mx-auto text-center">
            <div className="inline-flex p-3 rounded-full bg-indigo-600 text-white shadow-lg animate-pulse">
              <Bot className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
              Generating Algorithmic Questions
            </h3>

            <div className="space-y-2 text-left">
              {generationSteps.map((stepText, idx) => {
                const isCurrent = idx === currentStep;
                const isCompleted = idx < currentStep;

                return (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : isCurrent ? (
                      <Loader2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 animate-spin shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-300 dark:border-slate-600 shrink-0" />
                    )}
                    <span className={isCurrent ? 'font-bold text-indigo-600 dark:text-indigo-400' : isCompleted ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400'}>
                      {stepText}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </GlassCard>
      )}

      {/* Display Generated Questions as Cards */}
      {generatedQuestions.length > 0 && !isGenerating && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span>Generated Mock Questions ({generatedQuestions.length})</span>
            </h3>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveAll}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Save All to Database</span>
              </button>
              <button
                onClick={() => downloadJson(generatedQuestions, `AI_Generated_${category.replace(/\s+/g, '_')}_Questions.json`)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export Generated JSON</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {generatedQuestions.map((q) => {
              const isSaved = savedIds.has(q.id);

              return (
                <GlassCard key={q.id} className="p-6 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge type="difficulty" text={q.difficulty} />
                        <Badge type="category" text={q.category} />
                        <Badge type="company" text={q.company} />
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                        {q.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => toggleBookmark(q.id)}
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                        title="Bookmark Question"
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleSaveToDatabase(q)}
                        disabled={isSaved}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                          isSaved 
                            ? 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800' 
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20'
                        }`}
                      >
                        {isSaved ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        <span>{isSaved ? 'Saved to DB' : 'Save Question'}</span>
                      </button>

                      <button
                        onClick={() => viewQuestionDetails(q)}
                        className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Full View</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Problem Statement */}
                  <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                    {q.problemStatement}
                  </div>

                  {/* Sample Code Solution */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-bold text-slate-500 mb-1">Python 3 Solution</div>
                      <CodeBlock code={q.pythonSolution} language="python" title="Python 3" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 mb-1">Java Solution</div>
                      <CodeBlock code={q.javaSolution} language="java" title="Java 17" />
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
