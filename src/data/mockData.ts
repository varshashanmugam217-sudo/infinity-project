import { Question, CategoryInfo, DownloadItem } from '../types';

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: 'q-101',
    title: 'Two Sum with Target Index Pair',
    problemStatement: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
    explanation: 'We can use a hash table to map values to their indices. For each element `nums[i]`, we check if `target - nums[i]` exists in our hash table. If it does, we found our pair in O(n) time complexity.',
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    exampleInput: 'nums = [2, 7, 11, 15], target = 9',
    exampleOutput: '[0, 1]',
    pythonSolution: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
    javaSolution: `import java.util.HashMap;
import java.util.Map;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
    testCases: [
      { id: 'tc-1', input: 'nums = [2, 7, 11, 15], target = 9', expectedOutput: '[0, 1]', explanation: '2 + 7 = 9' },
      { id: 'tc-2', input: 'nums = [3, 2, 4], target = 6', expectedOutput: '[1, 2]', explanation: '2 + 4 = 6' },
      { id: 'tc-3', input: 'nums = [-1, -8, 10, 5], target = 9', expectedOutput: '[0, 2]', explanation: '-1 + 10 = 9', isEdgeCase: true }
    ],
    company: 'Google',
    difficulty: 'Easy',
    category: 'Arrays & Hashing',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/two-sum/',
    createdAt: '2026-07-20',
    isBookmarked: true
  },
  {
    id: 'q-102',
    title: 'Longest Substring Without Repeating Characters',
    problemStatement: 'Given a string `s`, find the length of the longest substring without duplicate characters.',
    explanation: 'Utilize a sliding window approach with two pointers (`left` and `right`). Maintain a set/map of characters currently in the window. When a duplicate is found, increment `left` until the duplicate is removed.',
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.'
    ],
    exampleInput: 's = "abcabcbb"',
    exampleOutput: '3',
    pythonSolution: `def lengthOfLongestSubstring(s: str) -> int:
    char_map = {}
    left = 0
    max_len = 0
    for right, char in enumerate(s):
        if char in char_map and char_map[char] >= left:
            left = char_map[char] + 1
        char_map[char] = right
        max_len = max(max_len, right - left + 1)
    return max_len`,
    javaSolution: `import java.util.HashMap;

public class Solution {
    public int lengthOfLongestSubstring(String s) {
        HashMap<Character, Integer> map = new HashMap<>();
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (map.containsKey(c) && map.get(c) >= left) {
                left = map.get(c) + 1;
            }
            map.put(c, right);
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
    testCases: [
      { id: 'tc-4', input: 's = "abcabcbb"', expectedOutput: '3', explanation: 'The answer is "abc", with the length of 3.' },
      { id: 'tc-5', input: 's = "bbbbb"', expectedOutput: '1', explanation: 'The answer is "b", with length 1.' },
      { id: 'tc-6', input: 's = "pwwkew"', expectedOutput: '3', explanation: 'Subsequence "wke" has length 3.', isEdgeCase: true }
    ],
    company: 'Amazon',
    difficulty: 'Medium',
    category: 'Two Pointers',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    createdAt: '2026-07-21',
    isBookmarked: false
  },
  {
    id: 'q-103',
    title: 'Coin Change Minimum Coins Dynamic Programming',
    problemStatement: 'You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.',
    explanation: 'We solve this using dynamic programming. `dp[i]` represents the minimum coins needed to form amount `i`. Base case: `dp[0] = 0`. For each amount from 1 to `amount`, we try subtracting each coin denomination.',
    constraints: [
      '1 <= coins.length <= 12',
      '1 <= coins[i] <= 2^31 - 1',
      '0 <= amount <= 10^4'
    ],
    exampleInput: 'coins = [1, 2, 5], amount = 11',
    exampleOutput: '3',
    pythonSolution: `def coinChange(coins: list[int], amount: int) -> int:
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
        for coin in coins:
            if i - coin >= 0:
                dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1`,
    javaSolution: `import java.util.Arrays;

public class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (i - coin >= 0) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
    testCases: [
      { id: 'tc-7', input: 'coins = [1, 2, 5], amount = 11', expectedOutput: '3', explanation: '11 = 5 + 5 + 1' },
      { id: 'tc-8', input: 'coins = [2], amount = 3', expectedOutput: '-1', explanation: '3 cannot be formed using 2' },
      { id: 'tc-9', input: 'coins = [1], amount = 0', expectedOutput: '0', explanation: 'Amount 0 requires 0 coins', isEdgeCase: true }
    ],
    company: 'Meta',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/coin-change/',
    createdAt: '2026-07-19',
    isBookmarked: true
  },
  {
    id: 'q-104',
    title: 'Validate Binary Search Tree',
    problemStatement: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST). A valid BST is defined such that left subtree nodes contain keys strictly less than the root node, and right subtree nodes contain keys strictly greater than the root node.',
    explanation: 'We perform a depth-first traversal while keeping track of lower and upper allowed bounds for each node. If a node value violates `lower < val < upper`, it is invalid.',
    constraints: [
      'The number of nodes in the tree is in the range [1, 10^4].',
      '-2^31 <= Node.val <= 2^31 - 1'
    ],
    exampleInput: 'root = [2, 1, 3]',
    exampleOutput: 'true',
    pythonSolution: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def isValidBST(root: TreeNode) -> bool:
    def validate(node, low=float('-inf'), high=float('inf')):
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return validate(node.left, low, node.val) and validate(node.right, node.val, high)
    
    return validate(root)`,
    javaSolution: `public class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, null, null);
    }
    
    private boolean validate(TreeNode node, Integer low, Integer high) {
        if (node == null) return true;
        if ((low != null && node.val <= low) || (high != null && node.val >= high)) {
            return false;
        }
        return validate(node.left, low, node.val) && validate(node.right, node.val, high);
    }
}`,
    testCases: [
      { id: 'tc-10', input: 'root = [2, 1, 3]', expectedOutput: 'true', explanation: 'Left child 1 < 2, Right child 3 > 2' },
      { id: 'tc-11', input: 'root = [5, 1, 4, null, null, 3, 6]', expectedOutput: 'false', explanation: 'Root is 5, but right child value 4 is smaller' }
    ],
    company: 'Microsoft',
    difficulty: 'Medium',
    category: 'Trees & Graphs',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/validate-binary-search-tree/',
    createdAt: '2026-07-18',
    isBookmarked: false
  },
  {
    id: 'q-105',
    title: 'Valid Anagram Check',
    problemStatement: 'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase using all the original letters exactly once.',
    explanation: 'Count the frequency of each character in both strings using a frequency map or array of size 26. If the frequency counts match for all characters, return true.',
    constraints: [
      '1 <= s.length, t.length <= 5 * 10^4',
      's and t consist of lowercase English letters.'
    ],
    exampleInput: 's = "anagram", t = "nagaram"',
    exampleOutput: 'true',
    pythonSolution: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    counts = {}
    for char in s:
        counts[char] = counts.get(char, 0) + 1
    for char in t:
        if char not in counts or counts[char] == 0:
            return False
        counts[char] -= 1
    return True`,
    javaSolution: `public class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] counts = new int[26];
        for (int i = 0; i < s.length(); i++) {
            counts[s.charAt(i) - 'a']++;
            counts[t.charAt(i) - 'a']--;
        }
        for (int count : counts) {
            if (count != 0) return false;
        }
        return true;
    }
}`,
    testCases: [
      { id: 'tc-12', input: 's = "anagram", t = "nagaram"', expectedOutput: 'true', explanation: 'Exact same letter frequencies' },
      { id: 'tc-13', input: 's = "rat", t = "car"', expectedOutput: 'false', explanation: 'Different set of characters' }
    ],
    company: 'Apple',
    difficulty: 'Easy',
    category: 'String Manipulation',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/valid-anagram/',
    createdAt: '2026-07-17',
    isBookmarked: false
  },
  {
    id: 'q-106',
    title: 'Reverse Linked List',
    problemStatement: 'Given the head of a singly linked list, reverse the list, and return the reversed list head.',
    explanation: 'Iterate through the linked list while maintaining three pointers: `prev`, `curr`, and `next_node`. At each step, update `curr.next = prev`, then advance pointers.',
    constraints: [
      'The number of nodes in the list is in the range [0, 5000].',
      '-5000 <= Node.val <= 5000'
    ],
    exampleInput: 'head = [1, 2, 3, 4, 5]',
    exampleOutput: '[5, 4, 3, 2, 1]',
    pythonSolution: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverseList(head: ListNode) -> ListNode:
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
    javaSolution: `public class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
}`,
    testCases: [
      { id: 'tc-14', input: 'head = [1,2,3,4,5]', expectedOutput: '[5,4,3,2,1]', explanation: 'Completely reversed order' },
      { id: 'tc-15', input: 'head = [1,2]', expectedOutput: '[2,1]', explanation: 'Two element reverse' }
    ],
    company: 'Netflix',
    difficulty: 'Easy',
    category: 'Linked Lists',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/reverse-linked-list/',
    createdAt: '2026-07-16',
    isBookmarked: true
  },
  {
    id: 'q-107',
    title: 'Min Stack Implementation',
    problemStatement: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant O(1) time.',
    explanation: 'Maintain two stacks: a main value stack and a minStack that keeps track of the minimum value seen up to each point.',
    constraints: [
      '-2^31 <= val <= 2^31 - 1',
      'Methods pop, top and getMin will always be called on non-empty stacks.',
      'At most 3 * 10^4 calls will be made.'
    ],
    exampleInput: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]',
    exampleOutput: '[null,null,null,null,-3,null,0,-2]',
    pythonSolution: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val: int) -> None:
        self.stack.append(val)
        val = min(val, self.min_stack[-1] if self.min_stack else val)
        self.min_stack.append(val)

    def pop(self) -> None:
        self.stack.pop()
        self.min_stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_stack[-1]`,
    javaSolution: `import java.util.Stack;

public class MinStack {
    private Stack<Integer> stack = new Stack<>();
    private Stack<Integer> minStack = new Stack<>();

    public void push(int val) {
        stack.push(val);
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        } else {
            minStack.push(minStack.peek());
        }
    }

    public void pop() {
        stack.pop();
        minStack.pop();
    }

    public int top() {
        return stack.peek();
    }

    public int getMin() {
        return minStack.peek();
    }
}`,
    testCases: [
      { id: 'tc-16', input: 'push(-2), push(0), push(-3), getMin()', expectedOutput: '-3', explanation: 'Minimum element in stack' }
    ],
    company: 'Uber',
    difficulty: 'Medium',
    category: 'Stack & Queue',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/min-stack/',
    createdAt: '2026-07-15',
    isBookmarked: false
  },
  {
    id: 'q-108',
    title: 'Single Number Bit Manipulation',
    problemStatement: 'Given a non-empty array of integers `nums`, every element appears twice except for one. Find that single one. You must implement a solution with a linear runtime complexity and use only constant extra space.',
    explanation: 'Using the bitwise XOR operation (`^`): `a ^ a = 0` and `a ^ 0 = a`. XORing all numbers in the array cancels out all paired numbers, leaving only the single unique number.',
    constraints: [
      '1 <= nums.length <= 3 * 10^4',
      '-3 * 10^4 <= nums[i] <= 3 * 10^4',
      'Each element in the array appears twice except for one element which appears once.'
    ],
    exampleInput: 'nums = [4, 1, 2, 1, 2]',
    exampleOutput: '4',
    pythonSolution: `def singleNumber(nums: list[int]) -> int:
    res = 0
    for num in nums:
        res ^= num
    return res`,
    javaSolution: `public class Solution {
    public int singleNumber(int[] nums) {
        int res = 0;
        for (int num : nums) {
            res ^= num;
        }
        return res;
    }
}`,
    testCases: [
      { id: 'tc-17', input: 'nums = [2, 2, 1]', expectedOutput: '1', explanation: '2 ^ 2 ^ 1 = 1' },
      { id: 'tc-18', input: 'nums = [4, 1, 2, 1, 2]', expectedOutput: '4', explanation: '1 and 2 appear twice' }
    ],
    company: 'Google',
    difficulty: 'Easy',
    category: 'Bit Manipulation',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/single-number/',
    createdAt: '2026-07-14',
    isBookmarked: false
  },
  {
    id: 'q-109',
    title: 'Merge K Sorted Lists Hard Priority Queue',
    problemStatement: 'You are given an array of `k` linked-lists `lists`, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.',
    explanation: 'Utilize a min-heap (Priority Queue) of size `k`. Push the head node of each of the `k` lists into the heap. Extract the minimum, append it to result, and push its next pointer into the heap until empty.',
    constraints: [
      'k == lists.length',
      '0 <= k <= 10^4',
      '0 <= lists[i].length <= 500',
      '-10^4 <= lists[i][j] <= 10^4'
    ],
    exampleInput: 'lists = [[1,4,5],[1,3,4],[2,6]]',
    exampleOutput: '[1,1,2,3,4,4,5,6]',
    pythonSolution: `import heapq

def mergeKLists(lists: list[ListNode]) -> ListNode:
    heap = []
    for i, l in enumerate(lists):
        if l:
            heapq.heappush(heap, (l.val, i, l))
    
    dummy = ListNode(0)
    curr = dummy
    while heap:
        val, i, node = heapq.heappop(heap)
        curr.next = node
        curr = curr.next
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
            
    return dummy.next`,
    javaSolution: `import java.util.PriorityQueue;

public class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        if (lists == null || lists.length == 0) return null;
        PriorityQueue<ListNode> queue = new PriorityQueue<>(lists.length, (a, b) -> a.val - b.val);
        for (ListNode node : lists) {
            if (node != null) queue.add(node);
        }
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        while (!queue.isEmpty()) {
            tail.next = queue.poll();
            tail = tail.next;
            if (tail.next != null) queue.add(tail.next);
        }
        return dummy.next;
    }
}`,
    testCases: [
      { id: 'tc-19', input: 'lists = [[1,4,5],[1,3,4],[2,6]]', expectedOutput: '[1,1,2,3,4,4,5,6]', explanation: 'All nodes sorted in ascending order' },
      { id: 'tc-20', input: 'lists = []', expectedOutput: '[]', explanation: 'Empty list input', isEdgeCase: true }
    ],
    company: 'Amazon',
    difficulty: 'Hard',
    category: 'Sorting & Searching',
    language: 'Python & Java',
    sourceLink: 'https://leetcode.com/problems/merge-k-sorted-lists/',
    createdAt: '2026-07-13',
    isBookmarked: true
  }
];

export const MOCK_CATEGORIES: CategoryInfo[] = [
  {
    id: 'cat-1',
    name: 'Arrays & Hashing',
    description: 'Fundamental data structures storing elements in contiguous memory with fast lookups.',
    iconName: 'Grid',
    count: 24,
    easyCount: 10,
    mediumCount: 11,
    hardCount: 3,
    topCompanies: ['Google', 'Amazon', 'Meta']
  },
  {
    id: 'cat-2',
    name: 'Two Pointers',
    description: 'Algorithmic technique iterating with two indices across linear arrays or strings.',
    iconName: 'GitBranch',
    count: 18,
    easyCount: 7,
    mediumCount: 8,
    hardCount: 3,
    topCompanies: ['Meta', 'Microsoft', 'Apple']
  },
  {
    id: 'cat-3',
    name: 'Dynamic Programming',
    description: 'Optimizing complex recursive problems by breaking them into overlapping subproblems.',
    iconName: 'Zap',
    count: 32,
    easyCount: 5,
    mediumCount: 17,
    hardCount: 10,
    topCompanies: ['Google', 'Amazon', 'Netflix']
  },
  {
    id: 'cat-4',
    name: 'Trees & Graphs',
    description: 'Hierarchical & connected node structures involving DFS, BFS, and graph traversals.',
    iconName: 'Network',
    count: 28,
    easyCount: 8,
    mediumCount: 14,
    hardCount: 6,
    topCompanies: ['Microsoft', 'Uber', 'Google']
  },
  {
    id: 'cat-5',
    name: 'String Manipulation',
    description: 'Text processing, pattern matching, sliding windows, and string parsing algorithms.',
    iconName: 'FileText',
    count: 15,
    easyCount: 8,
    mediumCount: 5,
    hardCount: 2,
    topCompanies: ['Amazon', 'Apple', 'Meta']
  },
  {
    id: 'cat-6',
    name: 'Linked Lists',
    description: 'Linear collections of data nodes connected via references and pointers.',
    iconName: 'Link',
    count: 12,
    easyCount: 6,
    mediumCount: 4,
    hardCount: 2,
    topCompanies: ['Netflix', 'Microsoft', 'Uber']
  },
  {
    id: 'cat-7',
    name: 'Stack & Queue',
    description: 'LIFO & FIFO linear containers used for state evaluation, monostacks, and buffering.',
    iconName: 'Layers',
    count: 16,
    easyCount: 6,
    mediumCount: 8,
    hardCount: 2,
    topCompanies: ['Uber', 'Amazon', 'Google']
  },
  {
    id: 'cat-8',
    name: 'Bit Manipulation',
    description: 'Direct binary bitwise logic operations for memory-efficient arithmetic tricks.',
    iconName: 'Binary',
    count: 10,
    easyCount: 6,
    mediumCount: 3,
    hardCount: 1,
    topCompanies: ['Google', 'Apple', 'Meta']
  },
  {
    id: 'cat-9',
    name: 'Sorting & Searching',
    description: 'Binary search variants, quicksort, mergesort, and divide-and-conquer strategies.',
    iconName: 'Search',
    count: 22,
    easyCount: 7,
    mediumCount: 11,
    hardCount: 4,
    topCompanies: ['Amazon', 'Google', 'Meta']
  }
];

export const MOCK_DOWNLOAD_HISTORY: DownloadItem[] = [
  {
    id: 'dl-1',
    fileName: 'Google_Python_Arrays_Export.json',
    date: '2026-07-22 10:45 AM',
    fileSize: '24.8 KB',
    questionCount: 8,
    format: 'JSON',
    category: 'Arrays & Hashing',
    status: 'Completed'
  },
  {
    id: 'dl-2',
    fileName: 'Amazon_Medium_DP_Collection.json',
    date: '2026-07-21 04:12 PM',
    fileSize: '42.1 KB',
    questionCount: 15,
    format: 'JSON',
    category: 'Dynamic Programming',
    status: 'Completed'
  },
  {
    id: 'dl-3',
    fileName: 'Full_Database_Backup_2026.json',
    date: '2026-07-19 11:30 AM',
    fileSize: '158.3 KB',
    questionCount: 45,
    format: 'JSON',
    category: 'All Categories',
    status: 'Completed'
  },
  {
    id: 'dl-4',
    fileName: 'Meta_Trees_and_Graphs_Java.json',
    date: '2026-07-18 02:20 PM',
    fileSize: '31.2 KB',
    questionCount: 10,
    format: 'JSON',
    category: 'Trees & Graphs',
    status: 'Completed'
  },
  {
    id: 'dl-5',
    fileName: 'Hard_Difficulty_Question_Batch.json',
    date: '2026-07-15 09:10 AM',
    fileSize: '19.5 KB',
    questionCount: 6,
    format: 'JSON',
    category: 'Sorting & Searching',
    status: 'Completed'
  }
];

export const MOCK_COMPANY_DISTRIBUTION = [
  { name: 'Google', count: 38, percentage: 28, color: '#4285F4' },
  { name: 'Amazon', count: 32, percentage: 24, color: '#FF9900' },
  { name: 'Meta', count: 26, percentage: 19, color: '#0668E1' },
  { name: 'Microsoft', count: 18, percentage: 13, color: '#00A4EF' },
  { name: 'Apple', count: 12, percentage: 9, color: '#A2AAAD' },
  { name: 'Netflix', count: 9, percentage: 7, color: '#E50914' }
];

export const CHART_DATA_GENERATION_TREND = [
  { month: 'Jan', generated: 24, downloaded: 18 },
  { month: 'Feb', generated: 35, downloaded: 28 },
  { month: 'Mar', generated: 48, downloaded: 42 },
  { month: 'Apr', generated: 62, downloaded: 55 },
  { month: 'May', generated: 85, downloaded: 78 },
  { month: 'Jun', generated: 110, downloaded: 98 },
  { month: 'Jul', generated: 145, downloaded: 132 }
];

export const CHART_DATA_DIFFICULTY = [
  { name: 'Easy', value: 48, color: '#10B981' },
  { name: 'Medium', value: 72, color: '#F59E0B' },
  { name: 'Hard', value: 25, color: '#EF4444' }
];

export const CHART_DATA_CATEGORY_BAR = [
  { category: 'Arrays', count: 24 },
  { category: 'DP', count: 32 },
  { category: 'Trees', count: 28 },
  { category: 'Searching', count: 22 },
  { category: 'Pointers', count: 18 },
  { category: 'Stack/Queue', count: 16 }
];
