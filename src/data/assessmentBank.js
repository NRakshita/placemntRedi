export const ASSESSMENTS = [
  {
    id: 'dsa_mock',
    title: 'DSA Mock Test',
    minutes: 15,
    questions: [
      {
        id: 'dsa_q1',
        question: 'Which data structure is best for checking duplicates in an array in average O(n) time?',
        options: ['Stack', 'Queue', 'Hash Set', 'Binary Tree'],
        answerIndex: 2,
      },
      {
        id: 'dsa_q2',
        question: 'Time complexity of binary search on a sorted array of size n is:',
        options: ['O(n)', 'O(sqrt(n))', 'O(log n)', 'O(1)'],
        answerIndex: 2,
      },
      {
        id: 'dsa_q3',
        question: 'Which traversal of a BST gives sorted order?',
        options: ['Preorder', 'Inorder', 'Postorder', 'Level order'],
        answerIndex: 1,
      },
      {
        id: 'dsa_q4',
        question: 'A queue implemented using two stacks has amortized complexity per operation of:',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answerIndex: 0,
      },
      {
        id: 'dsa_q5',
        question: 'Which technique is commonly used for cycle detection in a linked list?',
        options: ['Binary search', 'Two pointers (slow/fast)', 'Heap', 'Prefix sum'],
        answerIndex: 1,
      },
      {
        id: 'dsa_q6',
        question: 'In a min-heap, the smallest element is always at:',
        options: ['A leaf', 'The root', 'The rightmost node', 'Random position'],
        answerIndex: 1,
      },
      {
        id: 'dsa_q7',
        question: 'Which algorithm is used to find shortest paths in an unweighted graph?',
        options: ['DFS', 'BFS', 'Dijkstra', 'Kruskal'],
        answerIndex: 1,
      },
      {
        id: 'dsa_q8',
        question: 'Dynamic programming is mainly used when a problem has:',
        options: ['No recursion', 'Optimal substructure + overlapping subproblems', 'Only greedy choice property', 'Only backtracking'],
        answerIndex: 1,
      },
      {
        id: 'dsa_q9',
        question: 'Worst-case time complexity of quicksort is:',
        options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'],
        answerIndex: 2,
      },
      {
        id: 'dsa_q10',
        question: 'Which data structure is used for implementing recursion?',
        options: ['Queue', 'Stack', 'Heap', 'Graph'],
        answerIndex: 1,
      },
    ],
  },
  {
    id: 'aptitude_mock',
    title: 'Aptitude Mock Test',
    minutes: 12,
    questions: [
      {
        id: 'apt_q1',
        question: 'If 25% of a number is 50, the number is:',
        options: ['100', '150', '200', '250'],
        answerIndex: 2,
      },
      {
        id: 'apt_q2',
        question: 'A can do a work in 10 days, B in 15 days. Together they finish in:',
        options: ['6 days', '5 days', '7 days', '8 days'],
        answerIndex: 0,
      },
      {
        id: 'apt_q3',
        question: 'The ratio 3:5 means for every 3 parts, total parts are:',
        options: ['5', '8', '15', '3'],
        answerIndex: 1,
      },
      {
        id: 'apt_q4',
        question: 'Simple interest on 1000 at 10% for 2 years is:',
        options: ['100', '150', '200', '250'],
        answerIndex: 2,
      },
      {
        id: 'apt_q5',
        question: 'If speed is doubled, time to cover same distance becomes:',
        options: ['Doubles', 'Halves', 'Triples', 'Same'],
        answerIndex: 1,
      },
      {
        id: 'apt_q6',
        question: 'Average of 10 and 20 is:',
        options: ['10', '15', '20', '25'],
        answerIndex: 1,
      },
      {
        id: 'apt_q7',
        question: 'If a shirt marked 500 is sold at 10% discount, selling price is:',
        options: ['450', '460', '470', '480'],
        answerIndex: 0,
      },
      {
        id: 'apt_q8',
        question: 'Find the next number: 2, 4, 8, 16, ?',
        options: ['18', '24', '32', '30'],
        answerIndex: 2,
      },
      {
        id: 'apt_q9',
        question: 'If x + 5 = 12, then x is:',
        options: ['5', '6', '7', '8'],
        answerIndex: 2,
      },
      {
        id: 'apt_q10',
        question: 'Probability of getting head in a fair coin toss is:',
        options: ['0', '1/4', '1/2', '1'],
        answerIndex: 2,
      },
    ],
  },
]

