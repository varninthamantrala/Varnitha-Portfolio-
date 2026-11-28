// Edit this file to update the whole site. Empty link strings render as "soon" buttons.
export const profile = {
  name: 'Varnitha Mantrala',
  handle: 'varnitha',
  role: 'Full-stack developer · FinTech & economic simulation',
  location: 'Hyderabad, India',
  email: 'varninthamantrala@gmail.com',
  github: 'https://github.com/varninthamantrala',
  linkedin: 'https://www.linkedin.com/in/varnitha-mantrala-2570ab341/',
  resume: './Varnitha_Mantrala_Resume_v2.docx', // e.g. ./path/to/resume- make it pdf later
  about:
    'Analyst at HCLTech and I build full-stack and simulation software for finance: a real-time trading platform, a credit-risk game, and a monetary-policy engine whose scores are verified by replaying every decision on the server.',
  tagline: "Building financial systems, simulations, and data-driven products.",
};

export interface Project {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  highlights: string[];
  stack: string[];
  flow: string[];
  flowTitle: string;
  demo: string;
  repo: string;
  stat: { k: string; v: string }[];
}

export const projects: Project[] = [
  {
    id: 'rate-setter',
    name: 'Rate Setter',
    kind: 'Monetary policy simulation · TypeScript · full-stack',
    blurb: 'Run a central bank for 24 quarters on an agent-based economy of 10,000 households and 1,000 firms, with a replay-verified global leaderboard.',
    highlights: [
      'Deterministic seeded engine: the same seed and decisions always give the same run.',
      'Models debt repricing, sticky wages and prices, expectations anchoring, FX pass-through, housing and financial stress.',
      'Counterfactual attribution re-runs each quarter with one factor removed to explain what drove inflation and output.',
      'Express + SQLite API with JWT auth. The server replays every submitted run, so scores cannot be forged.',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'SQLite', 'JWT', 'Vitest'],
    flowTitle: 'Verified leaderboard',
    flow: ['Browser plays 24 quarters', 'Sends seed + decisions only', 'Server replays the pure engine', 'Score computed server-side', 'Ranked on the board'],
    demo: 'https://rate-setter.vercel.app',
    repo: '',
    stat: [{ k: 'agents', v: '11,000' }, { k: 'tests', v: '21' }, { k: 'quarters', v: '24' }],
  },
  {
    id: 'novatrade',
    name: 'NovaTrade',
    kind: 'Stock market simulator · full-stack JavaScript',
    blurb: 'A virtual-money trading platform with a pixel-art UI, all 50 NIFTY stocks, live prices and portfolio tracking.',
    highlights: [
      'Portfolio, holdings and order flow with simulated capital.',
      'REST API in Express with MongoDB (Mongoose) models and auth middleware.',
      'JWT login with bcrypt password hashing.',
      'Live price streaming to every client over Socket.IO; server tests with Vitest.',
    ],
    stack: ['React 18', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'JWT', 'Vitest'],
    flowTitle: 'Live price pipeline',
    flow: ['Price engine ticks', 'Server updates stock state', 'Socket.IO broadcasts', 'Client re-renders dashboard', 'Orders hit REST API'],
    demo: 'https://novatrade.vercel.app',
    repo: '',
    stat: [{ k: 'stocks', v: '50' }, { k: 'realtime', v: 'WebSocket' }, { k: 'db', v: 'MongoDB' }],
  },
  {
    id: 'credit-tycoon',
    name: 'Credit Underwriting & Default Risk Tycoon',
    kind: 'Credit risk game · TypeScript',
    blurb: 'Run a lending book for 10 quarters: price risk, set limits, survive defaults, and read an audit of every loan that went bad.',
    highlights: [
      'Probability-of-default pricing and risk-adjusted returns (RAROC) with economic capital buffers.',
      'Audit screen that explains why each defaulted loan failed.',
      'Simulation engine is a separate, tested TypeScript module with no UI code.',
      'Calibrated with scripted bot players so both insolvency and strong profit are reachable.',
    ],
    stack: ['TypeScript', 'React', 'Tailwind', 'Recharts', 'Vitest', 'tsx'],
    flowTitle: 'Quarter loop',
    flow: ['Underwrite applicants', 'Price by PD and capital', 'Draw macro scenario', 'Settle defaults and income', 'Audit the book'],
    demo: 'https://credit-tycoon.vercel.app/',
    repo: '',
    stat: [{ k: 'quarters', v: '10' }, { k: 'engine', v: 'pure TS' }, { k: 'tuned by', v: 'bots' }],
  },
  {
    id: 'meridian',
    name: 'MERIDIAN',
    kind: 'City economic strategy simulation · in progress',
    blurb: 'A cinematic city-builder centred on interconnected economic systems, growth and resource management.',
    highlights: [
      'Express API with PostgreSQL via Prisma and JWT/bcrypt authentication.',
      'Zustand state, SVG interactive graphics and Recharts visualisation.',
      'Motion and CSS animation for an immersive interface.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Zustand', 'ESLint'],
    flowTitle: 'Architecture',
    flow: ['React + Zustand client', 'REST API (Express)', 'Prisma ORM', 'PostgreSQL', 'SVG city and charts'],
    demo: '',
    repo: '',
    stat: [{ k: 'db', v: 'Postgres' }, { k: 'orm', v: 'Prisma' }, { k: 'status', v: 'building' }],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C', 'C++', 'SQL', 'HTML', 'CSS'] },
  { group: 'frontend', items: ['React', 'Vite', 'Tailwind CSS', 'Zustand', 'Recharts'] },
  { group: 'backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT auth', 'Socket.IO', 'Prisma'] },
  { group: 'databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite'] },
  { group: 'testing & tools', items: ['Vitest', 'ESLint', 'Git', 'GitHub', 'Postman'] },
  { group: 'data', items: ['Pandas', 'NumPy', 'Power BI', 'Tableau', 'Excel'] },
  { group: 'domain', items: ['Financial markets', 'Credit risk', 'Monetary economics', 'Agent-based simulation'] },
];

export const timeline = [
  { when: '[2025] – now', title: 'Analyst, HCLTech', body: 'Corporate technology environment working with partners and structured processes. •	Worked for providing field service support for network incidents and maintaining by acting as a bridge between client and vendors.' },
  {title: 'BCA, AI & Data Science', body: 'IIIT Kottayam.' },
  {title: 'BA, Economics', body: 'IGNOU. The economics background behind the simulations.' },
];
