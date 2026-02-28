export const PRACTICE_TRACKS = [
  {
    id: 'dsa',
    label: 'DSA',
    description: 'Problem-solving patterns and core data structures.',
    items: [
      { id: 'dsa_two_sum', title: 'Two Sum', difficulty: 'Easy', source: 'LeetCode', url: 'https://leetcode.com/problems/two-sum/', tags: ['Arrays', 'HashMap'] },
      { id: 'dsa_valid_parentheses', title: 'Valid Parentheses', difficulty: 'Easy', source: 'LeetCode', url: 'https://leetcode.com/problems/valid-parentheses/', tags: ['Stack'] },
      { id: 'dsa_binary_search', title: 'Binary Search', difficulty: 'Easy', source: 'LeetCode', url: 'https://leetcode.com/problems/binary-search/', tags: ['Binary Search'] },
      { id: 'dsa_merge_intervals', title: 'Merge Intervals', difficulty: 'Medium', source: 'LeetCode', url: 'https://leetcode.com/problems/merge-intervals/', tags: ['Intervals', 'Sorting'] },
      { id: 'dsa_longest_substring', title: 'Longest Substring Without Repeating', difficulty: 'Medium', source: 'LeetCode', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', tags: ['Sliding Window'] },
      { id: 'dsa_top_k_frequent', title: 'Top K Frequent Elements', difficulty: 'Medium', source: 'LeetCode', url: 'https://leetcode.com/problems/top-k-frequent-elements/', tags: ['Heap', 'HashMap'] },
      { id: 'dsa_lca_bst', title: 'Lowest Common Ancestor (BST)', difficulty: 'Easy', source: 'LeetCode', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', tags: ['Trees'] },
      { id: 'dsa_number_of_islands', title: 'Number of Islands', difficulty: 'Medium', source: 'LeetCode', url: 'https://leetcode.com/problems/number-of-islands/', tags: ['Graphs', 'DFS/BFS'] },
      { id: 'dsa_lru_cache', title: 'LRU Cache', difficulty: 'Medium', source: 'LeetCode', url: 'https://leetcode.com/problems/lru-cache/', tags: ['Design', 'HashMap'] },
      { id: 'dsa_climbing_stairs', title: 'Climbing Stairs', difficulty: 'Easy', source: 'LeetCode', url: 'https://leetcode.com/problems/climbing-stairs/', tags: ['DP'] },
    ],
  },
  {
    id: 'aptitude',
    label: 'Aptitude',
    description: 'Speed + accuracy for campus tests.',
    items: [
      { id: 'apt_ratio', title: 'Ratios & Proportions set (20)', difficulty: 'Easy', source: 'IndiaBix', url: 'https://www.indiabix.com/aptitude/ratio-and-proportion/', tags: ['Ratios'] },
      { id: 'apt_percentages', title: 'Percentages set (20)', difficulty: 'Easy', source: 'IndiaBix', url: 'https://www.indiabix.com/aptitude/percentage/', tags: ['Percentages'] },
      { id: 'apt_time_work', title: 'Time & Work set (20)', difficulty: 'Medium', source: 'IndiaBix', url: 'https://www.indiabix.com/aptitude/time-and-work/', tags: ['Time & Work'] },
      { id: 'apt_probability', title: 'Probability set (20)', difficulty: 'Medium', source: 'IndiaBix', url: 'https://www.indiabix.com/aptitude/probability/', tags: ['Probability'] },
      { id: 'apt_puzzles', title: 'Logical Puzzles set (10)', difficulty: 'Medium', source: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/puzzles/', tags: ['Logic'] },
    ],
  },
  {
    id: 'corecs',
    label: 'Core CS',
    description: 'OOP, DBMS, OS, Networks quick revision.',
    items: [
      { id: 'cs_oop_pillars', title: 'OOP pillars + examples', difficulty: 'Easy', source: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/', tags: ['OOP'] },
      { id: 'cs_dbms_indexes', title: 'DBMS indexing & B-Trees', difficulty: 'Medium', source: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/indexing-in-databases-set-1/', tags: ['DBMS'] },
      { id: 'cs_os_process_thread', title: 'Process vs Thread + scheduling', difficulty: 'Medium', source: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/difference-between-process-and-thread/', tags: ['OS'] },
      { id: 'cs_network_http', title: 'HTTP, TCP, and common status codes', difficulty: 'Easy', source: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', tags: ['Networks'] },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'React patterns and web fundamentals.',
    items: [
      { id: 'fe_react_hooks', title: 'React Hooks guide', difficulty: 'Easy', source: 'React Docs', url: 'https://react.dev/reference/react', tags: ['React'] },
      { id: 'fe_js_event_loop', title: 'JS event loop', difficulty: 'Medium', source: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop', tags: ['JavaScript'] },
      { id: 'fe_css_flex_grid', title: 'Flexbox + Grid revision', difficulty: 'Easy', source: 'CSS Tricks', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/', tags: ['CSS'] },
    ],
  },
  {
    id: 'systemdesign',
    label: 'System Design',
    description: 'High-level design thinking and common components.',
    items: [
      { id: 'sd_url_shortener', title: 'Design a URL shortener', difficulty: 'Medium', source: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', tags: ['Design'] },
      { id: 'sd_caching', title: 'Caching strategies', difficulty: 'Medium', source: 'AWS', url: 'https://aws.amazon.com/caching/', tags: ['Caching'] },
      { id: 'sd_rate_limit', title: 'Rate limiting basics', difficulty: 'Medium', source: 'Cloudflare', url: 'https://www.cloudflare.com/learning/bots/what-is-rate-limiting/', tags: ['Scaling'] },
    ],
  },
]

