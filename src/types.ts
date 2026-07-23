export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Language = 'Python' | 'Java' | 'Both';
export type CategoryName = 
  | 'Arrays & Hashing'
  | 'Two Pointers'
  | 'Dynamic Programming'
  | 'Trees & Graphs'
  | 'String Manipulation'
  | 'Linked Lists'
  | 'Stack & Queue'
  | 'Bit Manipulation'
  | 'Sorting & Searching';

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  explanation?: string;
  isEdgeCase?: boolean;
}

export interface Question {
  id: string;
  title: string;
  problemStatement: string;
  explanation: string;
  constraints: string[];
  exampleInput: string;
  exampleOutput: string;
  pythonSolution: string;
  javaSolution: string;
  testCases: TestCase[];
  company: string; // e.g. 'Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Netflix', 'Uber'
  difficulty: Difficulty;
  category: CategoryName;
  language: 'Python' | 'Java' | 'Python & Java';
  sourceLink: string;
  createdAt: string;
  isBookmarked?: boolean;
}

export interface CategoryInfo {
  id: string;
  name: CategoryName;
  description: string;
  iconName: string;
  count: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  topCompanies: string[];
}

export interface DownloadItem {
  id: string;
  fileName: string;
  date: string;
  fileSize: string;
  questionCount: number;
  format: 'JSON' | 'CSV' | 'PDF';
  category?: string;
  status: 'Completed' | 'Processing' | 'Failed';
}

export interface StatMetric {
  title: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  icon: string;
}

export interface GenerationParams {
  language: 'Python' | 'Java' | 'Both';
  difficulty: Difficulty;
  category: CategoryName;
  count: number;
  targetCompany?: string;
  includeEdgeCases: boolean;
}
