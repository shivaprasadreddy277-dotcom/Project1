'use client';

interface KnowledgeEntry {
  keywords: string[];
  title: string;
  explanation: string;
}

const knowledgeBase: KnowledgeEntry[] = [
  {
    keywords: ['machine learning', 'ml', 'what is machine learning'],
    title: 'Machine Learning',
    explanation: `**Machine Learning (ML)** is a branch of artificial intelligence that enables computers to learn from data without being explicitly programmed.

**How it works:**
1. You feed data (examples) to an algorithm
2. The algorithm finds patterns in that data
3. It builds a model that can make predictions on new, unseen data

**Types of Machine Learning:**
- **Supervised Learning** — Learn from labeled data (e.g., emails labeled as spam/not spam)
- **Unsupervised Learning** — Find patterns in unlabeled data (e.g., customer segmentation)
- **Reinforcement Learning** — Learn by trial and error with rewards (e.g., game-playing AI)

**Common algorithms:**
- Linear Regression (predicting numbers)
- Decision Trees (classification)
- Neural Networks (complex pattern recognition)
- K-Means (clustering)

**Real-world examples:**
- Netflix recommendations
- Email spam filters
- Voice assistants (Siri, Alexa)
- Self-driving cars

**Getting started:** Learn Python first, then explore libraries like scikit-learn, TensorFlow, or PyTorch.`
  },
  {
    keywords: ['python', 'python programming', 'learn python', 'what is python'],
    title: 'Python Programming',
    explanation: `**Python** is a high-level, beginner-friendly programming language known for its clean syntax and versatility.

**Why learn Python:**
- Easy to read (almost like English)
- Huge ecosystem of libraries
- Used in web development, data science, AI, automation
- Highest demand in job market

**Core concepts:**
1. **Variables & Data Types** — \`name = "Alice"\`, \`age = 25\`, \`grades = [90, 85, 92]\`
2. **Control Flow** — \`if/elif/else\`, \`for\` loops, \`while\` loops
3. **Functions** — \`def greet(name): return f"Hello {name}"\`
4. **Classes/OOP** — \`class Student: ...\`
5. **Modules** — \`import math\`, \`from datetime import date\`

**Popular libraries:**
- **Web:** Django, Flask, FastAPI
- **Data Science:** pandas, NumPy, matplotlib
- **AI/ML:** TensorFlow, PyTorch, scikit-learn
- **Automation:** Selenium, Beautiful Soup

**Learning path:**
1. Basics (variables, loops, functions) — 2 weeks
2. Data structures (lists, dicts, sets) — 1 week
3. OOP (classes, inheritance) — 1 week
4. Projects (build something real) — ongoing

**Practice:** Try LeetCode, HackerRank, or build small projects like a calculator, todo app, or web scraper.`
  },
  {
    keywords: ['javascript', 'js', 'learn javascript', 'what is javascript'],
    title: 'JavaScript',
    explanation: `**JavaScript** is the language of the web — it runs in every browser and powers interactive websites, servers, and mobile apps.

**Core concepts:**
1. **Variables** — \`let x = 10;\` \`const name = "Alice";\`
2. **Functions** — \`const add = (a, b) => a + b;\`
3. **DOM Manipulation** — \`document.getElementById('btn').addEventListener('click', handler)\`
4. **Async/Await** — \`const data = await fetch(url);\`
5. **Objects & Arrays** — \`const user = { name: "Bob", age: 25 };\`

**Key features:**
- Event-driven and non-blocking (great for web)
- Prototype-based inheritance
- First-class functions (pass functions as arguments)
- Dynamic typing

**Ecosystem:**
- **Frontend:** React, Vue, Angular
- **Backend:** Node.js, Express, Nest.js
- **Mobile:** React Native, Ionic
- **Desktop:** Electron

**Modern JS (ES6+):**
- Destructuring: \`const { name, age } = user;\`
- Spread: \`const newArr = [...arr, 4, 5];\`
- Template literals: \`\`Hello \${name}\`\`
- Modules: \`import/export\`

**Learning path:**
1. Basics + DOM (2-3 weeks)
2. ES6+ features (1 week)
3. Async programming (1 week)
4. A framework (React recommended) (2-3 weeks)
5. Build projects!`
  },
  {
    keywords: ['data structure', 'data structures', 'dsa', 'algorithms'],
    title: 'Data Structures & Algorithms',
    explanation: `**Data Structures & Algorithms (DSA)** are the building blocks of efficient programs and crucial for coding interviews.

**Essential Data Structures:**

| Structure | Use Case | Time Complexity |
|-----------|----------|----------------|
| Array | Sequential data | O(1) access, O(n) search |
| Linked List | Dynamic insertions | O(1) insert, O(n) search |
| Stack | LIFO (undo, parsing) | O(1) push/pop |
| Queue | FIFO (scheduling) | O(1) enqueue/dequeue |
| Hash Map | Key-value lookup | O(1) average |
| Binary Tree | Hierarchical data | O(log n) search |
| Graph | Relationships/networks | Varies |
| Heap | Priority queues | O(log n) insert/extract |

**Must-know Algorithms:**
1. **Sorting** — Merge Sort (O(n log n)), Quick Sort, Bubble Sort
2. **Searching** — Binary Search (O(log n)), BFS, DFS
3. **Dynamic Programming** — Break problems into subproblems (Fibonacci, Knapsack)
4. **Greedy** — Make locally optimal choices (Dijkstra's, Huffman coding)
5. **Recursion** — Functions that call themselves

**Study approach:**
1. Understand the concept visually
2. Implement from scratch
3. Solve 3-5 problems per topic on LeetCode
4. Review time/space complexity

**Resources:** "Cracking the Coding Interview", LeetCode, NeetCode roadmap`
  },
  {
    keywords: ['react', 'reactjs', 'react.js', 'learn react'],
    title: 'React.js',
    explanation: `**React** is a JavaScript library for building user interfaces, created by Meta (Facebook).

**Core concepts:**
1. **Components** — Reusable UI building blocks
   \`\`\`
   function Button({ label, onClick }) {
     return <button onClick={onClick}>{label}</button>;
   }
   \`\`\`
2. **JSX** — HTML-like syntax in JavaScript
3. **State** — \`const [count, setCount] = useState(0);\`
4. **Props** — Pass data from parent to child
5. **Effects** — \`useEffect(() => { fetchData(); }, []);\`

**Important hooks:**
- \`useState\` — Manage component state
- \`useEffect\` — Side effects (API calls, subscriptions)
- \`useContext\` — Share data without prop drilling
- \`useRef\` — Access DOM elements directly
- \`useMemo/useCallback\` — Performance optimization

**Key patterns:**
- Lifting state up (share state between siblings)
- Controlled components (form inputs)
- Custom hooks (reusable logic)
- Conditional rendering (\`{isLoading ? <Spinner /> : <Content />}\`)

**Ecosystem:**
- Routing: React Router / Next.js
- State management: Redux, Zustand, Context API
- Styling: Tailwind CSS, styled-components
- Testing: Jest, React Testing Library

**Learning path:**
1. JavaScript fundamentals first
2. React basics (components, props, state)
3. Hooks and lifecycle
4. Routing and API calls
5. Build 2-3 projects`
  },
  {
    keywords: ['sql', 'database', 'databases', 'learn sql'],
    title: 'SQL & Databases',
    explanation: `**SQL (Structured Query Language)** is used to communicate with relational databases.

**Basic operations (CRUD):**
\`\`\`sql
-- Create
INSERT INTO students (name, age) VALUES ('Alice', 20);

-- Read
SELECT * FROM students WHERE age > 18;

-- Update
UPDATE students SET age = 21 WHERE name = 'Alice';

-- Delete
DELETE FROM students WHERE name = 'Alice';
\`\`\`

**Key concepts:**
1. **Tables** — Rows (records) and columns (fields)
2. **Primary Key** — Unique identifier for each row
3. **Foreign Key** — Links between tables
4. **JOINs** — Combine data from multiple tables
   - INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN
5. **Indexes** — Speed up queries (like a book's index)

**Advanced topics:**
- GROUP BY + aggregate functions (COUNT, SUM, AVG)
- Subqueries and CTEs
- Transactions (ACID properties)
- Normalization (1NF, 2NF, 3NF)
- Query optimization

**Types of databases:**
- **Relational (SQL):** PostgreSQL, MySQL, SQLite
- **Document (NoSQL):** MongoDB, CouchDB
- **Key-Value:** Redis, DynamoDB
- **Graph:** Neo4j

**When to use what:**
- Structured data with relationships → SQL
- Flexible/nested data → MongoDB
- Caching/sessions → Redis
- Complex relationships → Graph DB`
  },
  {
    keywords: ['web development', 'web dev', 'frontend', 'backend', 'full stack'],
    title: 'Web Development',
    explanation: `**Web Development** is building websites and web applications.

**Three layers:**
1. **Frontend (Client-side)** — What users see and interact with
   - HTML (structure), CSS (styling), JavaScript (interactivity)
   - Frameworks: React, Vue, Angular, Next.js

2. **Backend (Server-side)** — Logic, databases, APIs
   - Languages: Node.js, Python, Java, Go, Ruby
   - Frameworks: Express, Django, Spring Boot, FastAPI

3. **Database** — Data storage
   - SQL: PostgreSQL, MySQL
   - NoSQL: MongoDB, Redis

**How the web works:**
1. Browser sends HTTP request to server
2. Server processes request, queries database
3. Server sends HTML/JSON response
4. Browser renders the page

**Essential skills:**
- HTML/CSS/JavaScript (foundation)
- Git & GitHub (version control)
- REST APIs (how frontend talks to backend)
- Responsive design (mobile-friendly)
- Authentication (login systems)
- Deployment (Vercel, AWS, Docker)

**Learning roadmap:**
1. HTML + CSS (2 weeks)
2. JavaScript (3-4 weeks)
3. React or Vue (3 weeks)
4. Node.js + Express (2 weeks)
5. Database + API (2 weeks)
6. Build full projects!

**Project ideas:** Portfolio site, blog platform, e-commerce store, social media clone, task manager`
  },
  {
    keywords: ['physics', 'learn physics', 'mechanics', 'what is physics'],
    title: 'Physics Fundamentals',
    explanation: `**Physics** is the study of matter, energy, and the fundamental forces of nature.

**Main branches:**
1. **Classical Mechanics** — Motion of objects
   - Newton's Laws: F = ma
   - Energy conservation: KE + PE = constant
   - Momentum: p = mv

2. **Thermodynamics** — Heat and energy transfer
   - Laws of thermodynamics (0th through 3rd)
   - Entropy always increases in isolated systems

3. **Electromagnetism** — Electric and magnetic forces
   - Coulomb's law, Ohm's law
   - Maxwell's equations

4. **Optics** — Behavior of light
   - Reflection, refraction, diffraction
   - Lenses and mirrors

5. **Modern Physics** — Quantum mechanics & relativity
   - E = mc² (mass-energy equivalence)
   - Wave-particle duality
   - Uncertainty principle

**Problem-solving approach:**
1. Draw a diagram
2. Identify known/unknown quantities
3. Choose relevant equations
4. Solve algebraically, then plug in numbers
5. Check units and reasonableness

**Study tips:**
- Understand concepts before memorizing formulas
- Practice lots of problems (quantity matters)
- Use visual simulations (PhET, Desmos)
- Connect physics to real-world examples`
  },
  {
    keywords: ['math', 'mathematics', 'calculus', 'algebra', 'learn math'],
    title: 'Mathematics',
    explanation: `**Mathematics** is the foundation of science, engineering, and computer science.

**Key areas for students:**

**1. Algebra**
- Variables and equations: solve for x
- Quadratic formula: x = (-b ± sqrt(b²-4ac)) / 2a
- Systems of equations
- Polynomials and factoring

**2. Calculus**
- **Derivatives** — Rate of change (slope of tangent)
  - d/dx(x^n) = nx^(n-1)
  - Chain rule, product rule, quotient rule
- **Integrals** — Area under a curve (reverse of derivative)
  - Definite vs indefinite integrals
  - Integration techniques (substitution, by parts)

**3. Linear Algebra**
- Vectors and matrices
- Matrix operations (multiply, inverse, determinant)
- Eigenvalues and eigenvectors
- Critical for ML and computer graphics

**4. Statistics & Probability**
- Mean, median, mode, standard deviation
- Probability distributions (normal, binomial)
- Hypothesis testing
- Bayes' theorem

**Study strategies:**
- Practice daily (math is a skill, not memorization)
- Work through examples step by step
- Don't skip steps — write everything out
- Use Khan Academy, 3Blue1Brown (visual explanations)
- Form study groups for problem-solving`
  },
  {
    keywords: ['study tips', 'how to study', 'study techniques', 'learning tips', 'study effectively'],
    title: 'Effective Study Techniques',
    explanation: `**Science-backed study techniques** that actually work:

**Top techniques:**
1. **Spaced Repetition** — Review at increasing intervals (1, 3, 7, 14, 30 days)
   - This app has it built in! Use the Revision Scheduler.

2. **Active Recall** — Test yourself instead of re-reading
   - Close your notes and try to recall from memory
   - Use flashcards (Content Library has flashcard support)

3. **Pomodoro Technique** — 25 min focus + 5 min break
   - After 4 pomodoros, take a 15-30 min break
   - Log sessions in your Journal

4. **Feynman Technique** — Explain like you're teaching a child
   - If you can't explain it simply, you don't understand it well enough

5. **Interleaving** — Mix different topics in one session
   - Better than studying one topic for hours

**What DOESN'T work:**
- Highlighting/underlining (passive)
- Re-reading notes (illusion of familiarity)
- Cramming before exams (no long-term retention)
- Multitasking while studying

**Optimal study schedule:**
- Morning: Hard/new material (peak alertness)
- Afternoon: Practice problems and review
- Evening: Light review before sleep (aids consolidation)

**Environment tips:**
- Dedicated study space (brain associates it with focus)
- Phone in another room
- Background music without lyrics (if any)
- Stay hydrated, take walking breaks`
  },
  {
    keywords: ['git', 'github', 'version control', 'learn git'],
    title: 'Git & Version Control',
    explanation: `**Git** is a version control system that tracks changes to your code. **GitHub** hosts your repositories online.

**Essential commands:**
\`\`\`bash
git init                  # Start tracking a project
git add .                 # Stage all changes
git commit -m "message"   # Save a snapshot
git push origin main      # Upload to GitHub
git pull                  # Download latest changes
git branch feature-x      # Create a branch
git checkout feature-x    # Switch to branch
git merge feature-x       # Merge branch into current
\`\`\`

**Key concepts:**
1. **Repository** — Your project folder tracked by git
2. **Commit** — A saved snapshot of changes
3. **Branch** — Parallel version of code (for features/fixes)
4. **Merge** — Combine branches together
5. **Pull Request** — Propose changes for review

**Workflow (feature branch):**
1. \`git checkout -b my-feature\` (create branch)
2. Make changes, commit often
3. \`git push origin my-feature\`
4. Open Pull Request on GitHub
5. Get code review, merge to main

**Common scenarios:**
- Undo last commit: \`git reset --soft HEAD~1\`
- See history: \`git log --oneline\`
- Stash changes: \`git stash\` / \`git stash pop\`
- Resolve conflicts: edit files, then \`git add\` + \`git commit\`

**Best practices:**
- Commit often with clear messages
- Use branches for every feature/fix
- Never commit secrets/passwords
- Write good PR descriptions`
  },
  {
    keywords: ['ai', 'artificial intelligence', 'deep learning', 'neural network'],
    title: 'Artificial Intelligence & Deep Learning',
    explanation: `**Artificial Intelligence (AI)** is making machines that can think, learn, and make decisions.

**AI hierarchy:**
- **AI** (broad) → machines that mimic human intelligence
  - **Machine Learning** → learns from data
    - **Deep Learning** → neural networks with many layers

**Neural Networks:**
- Inspired by the human brain
- Layers: Input → Hidden layers → Output
- Each connection has a weight (learned during training)
- Activation functions introduce non-linearity (ReLU, Sigmoid)

**Types of neural networks:**
1. **CNN (Convolutional)** — Image recognition, computer vision
2. **RNN/LSTM** — Sequential data (text, time series)
3. **Transformer** — Language models (GPT, BERT, Gemini)
4. **GAN** — Generate realistic images/content

**How training works:**
1. Forward pass (make prediction)
2. Calculate loss (how wrong was it?)
3. Backpropagation (calculate gradients)
4. Update weights (gradient descent)
5. Repeat for thousands of iterations

**Current AI applications:**
- ChatGPT, Gemini (language understanding)
- DALL-E, Midjourney (image generation)
- GitHub Copilot (code completion)
- Self-driving cars
- Medical diagnosis

**Learning path:**
1. Python + Math (linear algebra, calculus, stats)
2. Machine Learning basics (scikit-learn)
3. Deep Learning (PyTorch or TensorFlow)
4. Specialize: NLP, Computer Vision, or RL`
  },
  {
    keywords: ['spaced repetition', 'revision', 'memory', 'retention', 'how to remember'],
    title: 'Spaced Repetition & Memory',
    explanation: `**Spaced Repetition** is a learning technique that reviews information at optimal intervals to maximize long-term retention.

**The science:**
- **Forgetting curve** (Ebbinghaus): We forget ~70% within 24 hours without review
- **Spacing effect**: Spreading reviews over time is far more effective than cramming
- Each successful review extends the time until next review

**How this app implements it:**
- Stage 1: Review after 1 day
- Stage 2: Review after 3 days
- Stage 3: Review after 7 days
- Stage 4: Review after 14 days
- Stage 5: Mastered (review after 30 days)
- Confidence ≥ 80% advances to next stage

**Tips for effective reviews:**
1. Review BEFORE you forget (don't wait until it's gone)
2. Try to recall actively before looking at the answer
3. Rate your confidence honestly
4. Keep sessions short (15-20 minutes)
5. Review first thing in the morning

**Combine with:**
- Flashcards (use the Content Library)
- Teaching others (Feynman technique)
- Writing summaries from memory
- Making connections to things you already know

**Why it works:**
- Each retrieval strengthens the memory trace
- Spacing creates "desirable difficulty" that forces deeper processing
- Your brain prioritizes information it needs repeatedly`
  },
];

export function searchKnowledgeBase(query: string): string | null {
  const lowerQuery = query.toLowerCase();

  // Direct keyword match
  for (const entry of knowledgeBase) {
    if (entry.keywords.some(kw => lowerQuery.includes(kw))) {
      return `## ${entry.title}\n\n${entry.explanation}`;
    }
  }

  // Partial match - check if any keyword word appears in query
  for (const entry of knowledgeBase) {
    const queryWords = lowerQuery.split(/\s+/);
    if (entry.keywords.some(kw => {
      const kwWords = kw.split(/\s+/);
      return kwWords.some(w => queryWords.includes(w) && w.length > 3);
    })) {
      return `## ${entry.title}\n\n${entry.explanation}`;
    }
  }

  return null;
}

export function getAvailableTopics(): string[] {
  return knowledgeBase.map(e => e.title);
}

export function generateFallbackResponse(userMessage: string): string {
  const lowerMsg = userMessage.toLowerCase();

  // Check knowledge base first
  const kbResult = searchKnowledgeBase(userMessage);
  if (kbResult) return kbResult;

  // Study-related responses
  if (lowerMsg.includes('suggest') || lowerMsg.includes('what should') || lowerMsg.includes('recommend')) {
    return `Here are some study suggestions:\n\n1. **Review due topics** — Check your Revision Scheduler for pending reviews\n2. **Complete pending tasks** — Check Study Tasks for your to-do items\n3. **Learn something new** — Add a new topic to your Learning Tree\n4. **Practice active recall** — Create flashcards in the Content Library\n\n**Available topics I can explain in detail:**\n${knowledgeBase.map(e => `- ${e.title}`).join('\n')}\n\nAsk me about any of these topics for a detailed explanation!`;
  }

  if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
    return `Hello! I'm your AI Study Tutor. I can help you with:\n\n- **Explain topics** — Ask about Python, JavaScript, ML, Data Structures, Physics, Math, and more\n- **Study tips** — Learn effective study techniques\n- **Daily planning** — Get study suggestions based on your progress\n\n**Topics I can explain in detail:**\n${knowledgeBase.map(e => `- ${e.title}`).join('\n')}\n\nFor even more detailed and unlimited explanations, add a free Gemini API key (click the key icon). But feel free to ask me anything!`;
  }

  if (lowerMsg.includes('help') || lowerMsg.includes('what can you')) {
    return `I can help you with:\n\n**Built-in explanations (no API key needed):**\n${knowledgeBase.map(e => `- ${e.title}`).join('\n')}\n\n**With Gemini API key (free):**\n- Explain ANY topic in depth\n- Answer specific doubts\n- Generate practice questions\n- Personalized study plans\n\nGet a free Gemini key at: https://aistudio.google.com/app/apikey\n\nTry asking: "Explain machine learning" or "How do I learn Python?"`;
  }

  return `I don't have a built-in explanation for that topic yet, but I can help with:\n\n${knowledgeBase.map(e => `- **${e.title}** — ask me to explain it`).join('\n')}\n\nFor unlimited topic explanations, add a free Gemini API key (click the key icon above). Get one at: https://aistudio.google.com/app/apikey\n\nOr try asking about one of the topics listed above!`;
}
