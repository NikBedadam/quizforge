export type Difficulty = "Easy" | "Medium" | "Hard";
export type Topic = "Arrays" | "Trees" | "Graphs" | "Dynamic Programming" | "System Design" | "Behavioral";

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIdx: number;
  explanation: string;
  topic: Topic;
  difficulty: Difficulty;
  company: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  topic: Topic;
  difficulty: Difficulty;
  questionCount: number;
  timeLimit: number;
  questions: Question[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  topic: Topic;
  score: number;
  totalQuestions: number;
  completedAt: string;
  timeSpent: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  score: number;
  quizzesCompleted: number;
  trend: "up" | "down" | "same";
}

export interface UserStats {
  totalQuizzes: number;
  avgScore: number;
  totalQuestions: number;
  streak: number;
  rank: number;
  topTopics: { topic: Topic; accuracy: number }[];
  recentAttempts: QuizAttempt[];
  weeklyProgress: { day: string; score: number; quizzes: number }[];
}

const sampleQuestions: Question[] = [
  // Arrays (10)
  { id: "q1", text: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correctIdx: 1, explanation: "Binary search divides the search space in half at each step, resulting in O(log n) time complexity.", topic: "Arrays", difficulty: "Easy", company: "Google" },
  { id: "q2", text: "Which data structure uses LIFO principle?", options: ["Queue", "Stack", "Array", "Linked List"], correctIdx: 1, explanation: "A Stack follows Last In, First Out (LIFO) principle.", topic: "Arrays", difficulty: "Easy", company: "Amazon" },
  { id: "q3", text: "What is the worst-case time complexity of quicksort?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], correctIdx: 1, explanation: "Quicksort degrades to O(n²) when the pivot selection is poor.", topic: "Arrays", difficulty: "Medium", company: "Meta" },
  { id: "q4a", text: "What is the time complexity of inserting at the beginning of an array?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correctIdx: 2, explanation: "Inserting at the beginning requires shifting all elements, which takes O(n).", topic: "Arrays", difficulty: "Easy", company: "Microsoft" },
  { id: "q5a", text: "Which sorting algorithm is stable and has O(n log n) worst-case?", options: ["Quicksort", "Merge sort", "Heap sort", "Selection sort"], correctIdx: 1, explanation: "Merge sort is stable and guarantees O(n log n) in all cases.", topic: "Arrays", difficulty: "Medium", company: "Google" },
  { id: "q6a", text: "What does the two-pointer technique primarily help with?", options: ["Sorting", "Searching in sorted arrays", "Graph traversal", "Tree balancing"], correctIdx: 1, explanation: "Two pointers efficiently search or compare elements in sorted arrays.", topic: "Arrays", difficulty: "Medium", company: "Amazon" },
  { id: "q7a", text: "What is the space complexity of merge sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correctIdx: 2, explanation: "Merge sort requires O(n) auxiliary space for merging.", topic: "Arrays", difficulty: "Medium", company: "Apple" },
  { id: "q8a", text: "Which algorithm finds the kth largest element in O(n) average time?", options: ["Binary search", "Quickselect", "Merge sort", "Heap sort"], correctIdx: 1, explanation: "Quickselect uses partitioning to find the kth element in O(n) average time.", topic: "Arrays", difficulty: "Hard", company: "Meta" },
  { id: "q9a", text: "What is a circular buffer used for?", options: ["Sorting data", "Fixed-size FIFO queue", "Binary search", "Graph storage"], correctIdx: 1, explanation: "A circular buffer implements a fixed-size FIFO queue that wraps around.", topic: "Arrays", difficulty: "Medium", company: "Netflix" },
  { id: "q10a", text: "Dutch National Flag problem is solved using how many pointers?", options: ["1", "2", "3", "4"], correctIdx: 2, explanation: "The Dutch National Flag algorithm uses 3 pointers (low, mid, high) for 3-way partitioning.", topic: "Arrays", difficulty: "Hard", company: "Google" },

  // Trees (10)
  { id: "q4", text: "In a BST, which traversal gives sorted order?", options: ["Preorder", "Postorder", "Inorder", "Level order"], correctIdx: 2, explanation: "Inorder traversal of a BST visits nodes in ascending sorted order.", topic: "Trees", difficulty: "Easy", company: "Microsoft" },
  { id: "q8", text: "What is the height of a balanced BST with n nodes?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correctIdx: 1, explanation: "A balanced BST maintains O(log n) height ensuring efficient operations.", topic: "Trees", difficulty: "Medium", company: "Amazon" },
  { id: "q11t", text: "What is a complete binary tree?", options: ["All leaves at same level", "Every level filled except possibly last, filled left to right", "Every node has 2 children", "Height is always log n"], correctIdx: 1, explanation: "A complete binary tree has all levels filled except possibly the last, which is filled left to right.", topic: "Trees", difficulty: "Easy", company: "Google" },
  { id: "q12t", text: "Which tree rotation fixes a left-left imbalance in AVL trees?", options: ["Left rotation", "Right rotation", "Left-right rotation", "Right-left rotation"], correctIdx: 1, explanation: "A single right rotation fixes the left-left case in AVL trees.", topic: "Trees", difficulty: "Hard", company: "Meta" },
  { id: "q13t", text: "What is the maximum number of nodes at level k in a binary tree?", options: ["k", "2k", "2^k", "k²"], correctIdx: 2, explanation: "At level k (0-indexed), a binary tree can have at most 2^k nodes.", topic: "Trees", difficulty: "Easy", company: "Amazon" },
  { id: "q14t", text: "What data structure is used for level-order traversal?", options: ["Stack", "Queue", "Heap", "Hash map"], correctIdx: 1, explanation: "Level-order (BFS) traversal uses a queue to process nodes level by level.", topic: "Trees", difficulty: "Easy", company: "Microsoft" },
  { id: "q15t", text: "What is the time complexity of searching in a balanced BST?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correctIdx: 1, explanation: "Balanced BSTs guarantee O(log n) search by halving the search space.", topic: "Trees", difficulty: "Easy", company: "Apple" },
  { id: "q16t", text: "A red-black tree guarantees which property?", options: ["Perfect balance", "Height ≤ 2 log(n+1)", "All paths same length", "No rotations needed"], correctIdx: 1, explanation: "Red-black trees ensure height is at most 2·log(n+1), giving O(log n) operations.", topic: "Trees", difficulty: "Hard", company: "Google" },
  { id: "q17t", text: "What is a trie used for?", options: ["Sorting numbers", "Prefix-based string search", "Graph shortest paths", "Memory management"], correctIdx: 1, explanation: "Tries (prefix trees) efficiently store and search strings by prefix.", topic: "Trees", difficulty: "Medium", company: "Amazon" },
  { id: "q18t", text: "Morris traversal achieves inorder traversal in what space?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correctIdx: 2, explanation: "Morris traversal uses threading to achieve O(1) space inorder traversal.", topic: "Trees", difficulty: "Hard", company: "Meta" },

  // Graphs (9)
  { id: "q5", text: "What is the space complexity of BFS?", options: ["O(1)", "O(V)", "O(E)", "O(V+E)"], correctIdx: 1, explanation: "BFS uses a queue that can hold up to O(V) vertices in the worst case.", topic: "Graphs", difficulty: "Medium", company: "Google" },
  { id: "q9", text: "Dijkstra's algorithm doesn't work with:", options: ["Directed graphs", "Undirected graphs", "Negative edge weights", "Weighted graphs"], correctIdx: 2, explanation: "Dijkstra's algorithm assumes non-negative edge weights. For negative weights, use Bellman-Ford.", topic: "Graphs", difficulty: "Hard", company: "Google" },
  { id: "q19g", text: "What is the time complexity of DFS on an adjacency list?", options: ["O(V)", "O(E)", "O(V+E)", "O(V·E)"], correctIdx: 2, explanation: "DFS visits each vertex and edge once, giving O(V+E) time.", topic: "Graphs", difficulty: "Medium", company: "Amazon" },
  { id: "q20g", text: "Topological sort is only possible on:", options: ["Undirected graphs", "DAGs (directed acyclic graphs)", "Complete graphs", "Bipartite graphs"], correctIdx: 1, explanation: "Topological ordering requires a DAG — cycles make it impossible.", topic: "Graphs", difficulty: "Medium", company: "Meta" },
  { id: "q21g", text: "Which algorithm finds minimum spanning tree greedily by edges?", options: ["Dijkstra's", "Kruskal's", "Bellman-Ford", "Floyd-Warshall"], correctIdx: 1, explanation: "Kruskal's sorts edges by weight and adds them greedily using union-find.", topic: "Graphs", difficulty: "Medium", company: "Microsoft" },
  { id: "q22g", text: "Floyd-Warshall computes:", options: ["Single-source shortest paths", "All-pairs shortest paths", "Minimum spanning tree", "Strongly connected components"], correctIdx: 1, explanation: "Floyd-Warshall computes shortest paths between all pairs in O(V³).", topic: "Graphs", difficulty: "Hard", company: "Google" },
  { id: "q23g", text: "Union-Find (disjoint set) uses which optimization?", options: ["Memoization", "Path compression and union by rank", "Dynamic programming", "Backtracking"], correctIdx: 1, explanation: "Path compression flattens trees and union by rank keeps them balanced, achieving nearly O(1) per operation.", topic: "Graphs", difficulty: "Hard", company: "Amazon" },
  { id: "q24g", text: "A bipartite graph can be detected using:", options: ["DFS with 2-coloring", "Dijkstra's algorithm", "Topological sort", "Prim's algorithm"], correctIdx: 0, explanation: "A graph is bipartite iff it can be 2-colored; this is checked via DFS/BFS.", topic: "Graphs", difficulty: "Medium", company: "Apple" },
  { id: "q25g", text: "What does Tarjan's algorithm find?", options: ["Shortest paths", "Strongly connected components", "Minimum spanning tree", "Bridges"], correctIdx: 1, explanation: "Tarjan's algorithm finds all strongly connected components in O(V+E).", topic: "Graphs", difficulty: "Hard", company: "Meta" },

  // Dynamic Programming (9)
  { id: "q6", text: "Which principle does the optimal substructure property relate to?", options: ["Greedy", "Dynamic Programming", "Divide & Conquer", "All of the above"], correctIdx: 3, explanation: "Optimal substructure is used in Greedy, DP, and Divide & Conquer approaches.", topic: "Dynamic Programming", difficulty: "Medium", company: "Apple" },
  { id: "q10", text: "The Fibonacci sequence is best solved with:", options: ["Brute force recursion", "Memoization / DP", "Binary search", "BFS"], correctIdx: 1, explanation: "Memoization avoids redundant calculations, reducing time from O(2^n) to O(n).", topic: "Dynamic Programming", difficulty: "Easy", company: "Meta" },
  { id: "q26d", text: "What is the time complexity of 0/1 Knapsack with DP?", options: ["O(n)", "O(nW)", "O(2^n)", "O(n²)"], correctIdx: 1, explanation: "0/1 Knapsack DP has O(n·W) time where n is items and W is capacity.", topic: "Dynamic Programming", difficulty: "Medium", company: "Amazon" },
  { id: "q27d", text: "Longest Common Subsequence of two strings of length m and n is:", options: ["O(m+n)", "O(mn)", "O(2^n)", "O(m²)"], correctIdx: 1, explanation: "LCS uses a 2D DP table of size m×n, giving O(mn) time and space.", topic: "Dynamic Programming", difficulty: "Medium", company: "Google" },
  { id: "q28d", text: "What is 'bottom-up' DP also called?", options: ["Recursion", "Tabulation", "Memoization", "Greedy"], correctIdx: 1, explanation: "Bottom-up DP fills a table iteratively (tabulation) vs top-down memoization.", topic: "Dynamic Programming", difficulty: "Easy", company: "Microsoft" },
  { id: "q29d", text: "The coin change problem asks for:", options: ["Maximum coins", "Minimum coins to make amount", "Sorting coins", "Largest coin"], correctIdx: 1, explanation: "The classic coin change problem finds the minimum number of coins that make the target amount.", topic: "Dynamic Programming", difficulty: "Medium", company: "Amazon" },
  { id: "q30d", text: "Edit distance between two strings uses which DP approach?", options: ["1D array", "2D table", "Stack", "Graph BFS"], correctIdx: 1, explanation: "Edit distance fills a 2D table comparing prefixes of both strings.", topic: "Dynamic Programming", difficulty: "Hard", company: "Google" },
  { id: "q31d", text: "What is the overlapping subproblems property?", options: ["Problems can be divided independently", "Same subproblems are solved multiple times", "Problems have no dependencies", "Solutions are always optimal"], correctIdx: 1, explanation: "Overlapping subproblems means the same sub-computations recur, making caching effective.", topic: "Dynamic Programming", difficulty: "Easy", company: "Meta" },
  { id: "q32d", text: "Matrix chain multiplication DP has what time complexity?", options: ["O(n)", "O(n²)", "O(n³)", "O(2^n)"], correctIdx: 2, explanation: "Matrix chain multiplication DP considers all split points, giving O(n³).", topic: "Dynamic Programming", difficulty: "Hard", company: "Apple" },

  // System Design (8)
  { id: "q7", text: "What does CAP theorem stand for?", options: ["Consistency, Availability, Partition tolerance", "Cache, API, Protocol", "Compute, Analyze, Process", "None of the above"], correctIdx: 0, explanation: "CAP theorem: a distributed system can only guarantee two of Consistency, Availability, and Partition tolerance.", topic: "System Design", difficulty: "Medium", company: "Netflix" },
  { id: "q11", text: "What is a load balancer used for?", options: ["Data encryption", "Distributing traffic across servers", "Database indexing", "Memory management"], correctIdx: 1, explanation: "A load balancer distributes incoming network traffic across multiple servers.", topic: "System Design", difficulty: "Easy", company: "Amazon" },
  { id: "q33s", text: "What is database sharding?", options: ["Copying data to replicas", "Splitting data across multiple databases", "Encrypting database", "Compressing tables"], correctIdx: 1, explanation: "Sharding horizontally partitions data across multiple database instances for scalability.", topic: "System Design", difficulty: "Medium", company: "Google" },
  { id: "q34s", text: "A CDN primarily helps with:", options: ["Database queries", "Reducing latency for static content", "Authentication", "Logging"], correctIdx: 1, explanation: "CDNs cache static content at edge locations close to users, reducing latency.", topic: "System Design", difficulty: "Easy", company: "Netflix" },
  { id: "q35s", text: "Rate limiting prevents:", options: ["Data loss", "Abuse and DDoS attacks", "SQL injection", "Memory leaks"], correctIdx: 1, explanation: "Rate limiting restricts request frequency to prevent abuse and protect services.", topic: "System Design", difficulty: "Medium", company: "Meta" },
  { id: "q36s", text: "What is eventual consistency?", options: ["All reads always see latest write", "System will become consistent over time", "Data is never consistent", "Transactions are always atomic"], correctIdx: 1, explanation: "Eventual consistency means replicas will converge to the same state over time.", topic: "System Design", difficulty: "Medium", company: "Amazon" },
  { id: "q37s", text: "A message queue like Kafka is used for:", options: ["Direct API calls", "Asynchronous event processing", "Database indexing", "Frontend rendering"], correctIdx: 1, explanation: "Message queues decouple services and enable asynchronous processing of events.", topic: "System Design", difficulty: "Medium", company: "Apple" },
  { id: "q38s", text: "What is the purpose of a reverse proxy?", options: ["Client-side caching", "Forwarding client requests to backend servers", "DNS resolution", "Compiling code"], correctIdx: 1, explanation: "A reverse proxy sits in front of backend servers, handling routing, load balancing, and caching.", topic: "System Design", difficulty: "Easy", company: "Google" },

  // Behavioral (6)
  { id: "q12", text: "Tell me about a time you disagreed with a team member.", options: ["Explain the technical details", "Focus on collaboration and resolution", "Blame the other person", "Avoid the question"], correctIdx: 1, explanation: "Behavioral questions look for conflict resolution, empathy, and collaboration skills.", topic: "Behavioral", difficulty: "Medium", company: "Google" },
  { id: "q39b", text: "What does the STAR method stand for?", options: ["Start, Think, Act, Review", "Situation, Task, Action, Result", "Strategy, Timeline, Assessment, Report", "Scope, Target, Approach, Resolution"], correctIdx: 1, explanation: "STAR = Situation, Task, Action, Result — a structured way to answer behavioral questions.", topic: "Behavioral", difficulty: "Easy", company: "Amazon" },
  { id: "q40b", text: "When asked about failure, what should you emphasize?", options: ["That it wasn't your fault", "What you learned and how you grew", "Technical details of the failure", "That you never fail"], correctIdx: 1, explanation: "Interviewers want to see self-awareness, learning, and growth from failures.", topic: "Behavioral", difficulty: "Easy", company: "Meta" },
  { id: "q41b", text: "How should you discuss a project you led?", options: ["Focus only on your individual work", "Highlight team contributions and your leadership", "Minimize others' roles", "Only discuss technical aspects"], correctIdx: 1, explanation: "Good leaders acknowledge team contributions while showing their leadership impact.", topic: "Behavioral", difficulty: "Medium", company: "Apple" },
  { id: "q42b", text: "When asked 'Why this company?', what's most effective?", options: ["Mention salary and benefits", "Connect your skills to the company's mission and challenges", "Say it's a backup option", "Only discuss the tech stack"], correctIdx: 1, explanation: "Show genuine interest by connecting your experience to the company's specific goals.", topic: "Behavioral", difficulty: "Easy", company: "Google" },
  { id: "q43b", text: "How should you handle a question you don't know the answer to?", options: ["Make something up", "Admit it honestly and discuss your approach to finding answers", "Change the subject", "Say you've never encountered it"], correctIdx: 1, explanation: "Honesty plus demonstrating problem-solving approach shows intellectual maturity.", topic: "Behavioral", difficulty: "Medium", company: "Netflix" },
];

export const quizzes: Quiz[] = [
  { id: "quiz1", title: "Array Mastery", description: "Test your knowledge of array operations, sorting, and searching algorithms.", topic: "Arrays", difficulty: "Medium", questionCount: 10, timeLimit: 20, questions: sampleQuestions.filter(q => q.topic === "Arrays") },
  { id: "quiz2", title: "Tree Traversals", description: "Deep dive into binary trees, BSTs, and tree traversal techniques.", topic: "Trees", difficulty: "Medium", questionCount: 10, timeLimit: 20, questions: sampleQuestions.filter(q => q.topic === "Trees") },
  { id: "quiz3", title: "Graph Algorithms", description: "Master BFS, DFS, shortest paths, and graph theory fundamentals.", topic: "Graphs", difficulty: "Hard", questionCount: 9, timeLimit: 20, questions: sampleQuestions.filter(q => q.topic === "Graphs") },
  { id: "quiz4", title: "DP Fundamentals", description: "Practice dynamic programming patterns and optimization techniques.", topic: "Dynamic Programming", difficulty: "Hard", questionCount: 9, timeLimit: 25, questions: sampleQuestions.filter(q => q.topic === "Dynamic Programming") },
  { id: "quiz5", title: "System Design Basics", description: "Learn about scalability, load balancing, and distributed systems.", topic: "System Design", difficulty: "Medium", questionCount: 8, timeLimit: 20, questions: sampleQuestions.filter(q => q.topic === "System Design") },
  { id: "quiz6", title: "Behavioral Prep", description: "Prepare for behavioral interview questions with STAR method.", topic: "Behavioral", difficulty: "Easy", questionCount: 6, timeLimit: 15, questions: sampleQuestions.filter(q => q.topic === "Behavioral") },
];

export const recentAttempts: QuizAttempt[] = [
  { id: "a1", quizId: "quiz1", quizTitle: "Array Mastery", topic: "Arrays", score: 85, totalQuestions: 10, completedAt: "2026-03-06T14:30:00Z", timeSpent: 720 },
  { id: "a2", quizId: "quiz3", quizTitle: "Graph Algorithms", topic: "Graphs", score: 60, totalQuestions: 9, completedAt: "2026-03-05T10:15:00Z", timeSpent: 540 },
  { id: "a3", quizId: "quiz5", quizTitle: "System Design Basics", topic: "System Design", score: 90, totalQuestions: 8, completedAt: "2026-03-04T16:00:00Z", timeSpent: 900 },
  { id: "a4", quizId: "quiz2", quizTitle: "Tree Traversals", topic: "Trees", score: 75, totalQuestions: 10, completedAt: "2026-03-03T09:30:00Z", timeSpent: 480 },
];

export const leaderboardData: LeaderboardEntry[] = Array.from({ length: 20 }, (_, i) => ({
  rank: i + 1,
  userId: `user${i + 1}`,
  name: ["Alex Chen", "Sarah Kim", "Mike Johnson", "Priya Patel", "James Wilson", "Emma Davis", "Raj Kumar", "Lisa Zhang", "Tom Brown", "Ana Martinez", "Chris Lee", "Maya Gupta", "David Park", "Sofia Rivera", "Kevin Wu", "Nina Adams", "Ryan O'Brien", "Zara Khan", "Luke Harris", "Mei Lin"][i],
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`,
  score: Math.max(1000 - i * 47, 100) + Math.floor(Math.random() * 30),
  quizzesCompleted: Math.max(50 - i * 2, 5) + Math.floor(Math.random() * 5),
  trend: i < 5 ? "up" : i < 12 ? "same" : "down",
}));

export const userStats: UserStats = {
  totalQuizzes: 24,
  avgScore: 78,
  totalQuestions: 156,
  streak: 7,
  rank: 42,
  topTopics: [
    { topic: "System Design", accuracy: 92 },
    { topic: "Arrays", accuracy: 85 },
    { topic: "Trees", accuracy: 75 },
    { topic: "Graphs", accuracy: 60 },
    { topic: "Dynamic Programming", accuracy: 55 },
    { topic: "Behavioral", accuracy: 88 },
  ],
  recentAttempts,
  weeklyProgress: [
    { day: "Mon", score: 72, quizzes: 3 },
    { day: "Tue", score: 80, quizzes: 4 },
    { day: "Wed", score: 65, quizzes: 2 },
    { day: "Thu", score: 88, quizzes: 5 },
    { day: "Fri", score: 76, quizzes: 3 },
    { day: "Sat", score: 90, quizzes: 4 },
    { day: "Sun", score: 85, quizzes: 3 },
  ],
};
