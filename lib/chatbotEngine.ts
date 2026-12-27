import {
  ALL_SKILLS,
  EXPERIENCE_DATA,
  HERO_NAME,
  PROJECTS_DATA,
  RESEARCH_DATA,
  YOUR_EMAIL,
  YOUR_GITHUB_USERNAME,
  YOUR_LEETCODE_USERNAME,
  YOUR_LINKEDIN_USERNAME,
  YOUR_RESUME_PATH,
} from '../constants';
import { ChatActionLink, ChatConversationContext, ChatMessage } from '../types';

export interface ChatbotReplyResult {
  message: ChatMessage;
  context: ChatConversationContext;
}

export const INITIAL_SUGGESTIONS: string[] = [
  'Elevator pitch',
  'Top projects',
  'Research papers',
  'Work experience',
  'Tech stack',
  'Contact & resume',
];

const EDUCATION = {
  university: 'Mahindra Ecole University',
  degree: 'BTech — Computer Science Engineering',
  duration: 'Nov 2022 – Jul 2026',
  cgpa: '7.8/10',
  location: 'Hyderabad, India',
  coursework: [
    'Distributed Systems',
    'Operating Systems',
    'Compilers',
    'Computer Networks',
    'DBMS',
    'Data Structures & Algorithms',
  ],
};

const ACHIEVEMENTS: string[] = [
  'Winner — IBM Qiskit Fall Fest, 2024 (1/180)',
  'Technical Excellence Award — Silicon Labs Challenge, 2026 (4/440)',
  'Best Startup Ideation Award — ENTREPX, 2025 (1/90)',
];

const SKILL_CATEGORIES: Record<string, { label: string; ids: string[]; aliases: string[] }> = {
  languages: {
    label: 'Languages',
    ids: ['java', 'python', 'cpp', 'c', 'rust', 'sql', 'javascript'],
    aliases: ['language', 'languages', 'coding', 'programming', 'lang'],
  },
  ai: {
    label: 'AI / ML',
    ids: ['pytorch', 'tensorflow', 'huggingface', 'langchain', 'lora', 'rag', 'faiss', 'tensorrt', 'genai'],
    aliases: ['ai', 'ml', 'machine learning', 'deep learning', 'llm', 'genai', 'nlp', 'vision'],
  },
  systems: {
    label: 'Systems & Backend',
    ids: ['dist_systems', 'java_nio', 'io_uring', 'tcp', 'grpc', 'rest', 'fastapi', 'nodejs'],
    aliases: ['system', 'systems', 'backend', 'distributed', 'concurrency', 'networking', 'api', 'server'],
  },
  databases: {
    label: 'Databases & Data',
    ids: ['postgres', 'mongodb', 'chromadb', 'redis', 'leveldb', 'sql_opt'],
    aliases: ['database', 'databases', 'db', 'data', 'storage', 'vector', 'cache'],
  },
  cloud: {
    label: 'Cloud & DevOps',
    ids: ['aws', 'gcp', 'docker', 'kubernetes', 'cicd'],
    aliases: ['cloud', 'devops', 'infra', 'infrastructure', 'deployment', 'container'],
  },
  core: {
    label: 'Core CS',
    ids: ['dsa', 'sysdesign', 'os', 'network', 'concurrency', 'oop'],
    aliases: ['core', 'cs', 'fundamentals', 'algorithms', 'dsa', 'design'],
  },
};

const EXPERIENCE_META: Record<
  string,
  { aliases: string[]; tech: string[]; highlights: string[] }
> = {
  'techolution-associate': {
    aliases: ['associate', 'current job', 'current role', 'bpa', 'healthcare', 'hipaa', 'microservices', 'present'],
    tech: ['Python', 'Rust', 'C++', 'Java', 'FastAPI', 'LangGraph', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes', 'CI/CD'],
    highlights: [
      'Compressed a 6-month manual healthcare document process into an automated, audit-ready, HIPAA-compliant pipeline',
      'Built a multi-database platform (PostgreSQL, MongoDB, Redis) across 15–30 microservices for peaks up to 500K requests',
      'Engineered repository-analysis LLM agents & code generation pipelines, reducing prompt iterations by 40%',
    ],
  },
  'techolution-intern': {
    aliases: ['pixel', 'mcts', 'monte carlo', 'judging swarm', 'intern', 'ray', 'qdrant'],
    tech: ['Python', 'PyTorch', 'Ray', 'Qdrant', 'Docker', 'AWS', 'Distributed Concurrency'],
    highlights: [
      'Designed foundational architecture for a Pixel-to-Website AI tool using parallel-rollout MCTS',
      'Orchestrated a multi-tiered judging swarm using Ray actor-model concurrency',
      'Built an async conflict-resolution retrieval pipeline over Qdrant and cloud storage',
    ],
  },
  'nrsc-intern': {
    aliases: ['nrsc', 'isro', 'satellite', 'sar', 'vit', 'vision transformer', 'denoising', 'space', 'cuda', 'tensorrt'],
    tech: ['Python', 'C++', 'CUDA', 'TensorRT', 'Linux', 'Vision Transformers', 'FP16'],
    highlights: [
      'Evaluated and deployed Vision Transformer (ViT) models to denoise high-resolution SAR satellite imagery',
      'Optimized batched FP16 inference pipelines on Linux clusters, cutting VRAM footprint by 40%',
    ],
  },
};

const PROJECT_ALIASES: Record<string, string[]> = {
  'project-kv-store': ['kv', 'kv-store', 'kvstore', 'key-value', 'key value', 'raft', 'wal', 'write-ahead', 'wrk', 'consensus', 'storage'],
  'project-message-broker': ['broker', 'message broker', 'messaging', 'kafka', 'event', 'streaming', 'netty', 'disruptor', 'panama', 'ffm', 'jmh', 'java 22'],
  'project-agent-engine': ['agent', 'agents', 'multi-agent', 'orchestrator', 'orchestration', 'swarm', 'nsw', 'spsc', 'lock-free', 'bare-metal', 'atomics'],
  'project-wasm-runtime': ['wasm', 'webassembly', 'wasmtime', 'serverless', 'runtime', 'edge', 'sandbox', 'micro-sandbox', 'jit', 'migration', 'failover'],
};

const PAPER_ALIASES: Record<string, string[]> = {
  'paper-agent-audit': ['say what you did', 'facct', 'audit', 'auditing', 'explanation', 'explanations', 'faithfulness', 'openreview', 'action log', 'tool-using', 'tool use', 'llm agent'],
  'paper-sparse-moe': ['sparse moe', 'sparse-moe', 'moe', 'icml', 'precision floor', 'rounding', 'bf16', 'routing', 'amplification', '2-bit', 'quantization', 'gemma', 'qwen', 'olmoe', 'longcat', 'causal'],
};

const LINKEDIN_URL = `https://linkedin.com/in/${YOUR_LINKEDIN_USERNAME}`;
const GITHUB_URL = `https://github.com/${YOUR_GITHUB_USERNAME}`;
const LEETCODE_URL = `https://leetcode.com/${YOUR_LEETCODE_USERNAME}`;

const SECTION_LINKS: Record<string, ChatActionLink> = {
  about: { label: 'About section', url: '#about', kind: 'section' },
  skills: { label: 'Skills section', url: '#skills', kind: 'section' },
  experience: { label: 'Experience section', url: '#experience', kind: 'section' },
  projects: { label: 'Projects section', url: '#projects', kind: 'section' },
  research: { label: 'Research section', url: '#research', kind: 'section' },
  contact: { label: 'Contact section', url: '#contact', kind: 'section' },
};

const CONTACT_ACTION_LINKS: ChatActionLink[] = [
  { label: 'Copy email', url: YOUR_EMAIL, kind: 'copy-email' },
  { label: 'Email Karthik', url: `mailto:${YOUR_EMAIL}`, kind: 'email' },
  { label: 'Download resume', url: YOUR_RESUME_PATH, kind: 'resume' },
  { label: 'LinkedIn', url: LINKEDIN_URL, kind: 'external' },
  { label: 'GitHub', url: GITHUB_URL, kind: 'external' },
  { label: 'LeetCode', url: LEETCODE_URL, kind: 'external' },
];

const TECH_DISPLAY_ALIASES: Record<string, string[]> = {
  rust: ['rust'],
  'c++': ['c++', 'cpp', 'c++20'],
  java: ['java', 'java 22', 'panama', 'ffm'],
  python: ['python'],
  'io_uring': ['io_uring', 'iouring', 'io uring'],
  raft: ['raft', 'consensus'],
  wasm: ['wasm', 'webassembly', 'wasmtime'],
  grpc: ['grpc'],
  netty: ['netty'],
  disruptor: ['disruptor', 'lmax'],
  pytorch: ['pytorch', 'fp16', 'vit'],
  cuda: ['cuda', 'tensorrt'],
  langgraph: ['langgraph', 'langchain'],
  rag: ['rag', 'qdrant', 'chromadb', 'faiss', 'retrieval'],
  redis: ['redis'],
  postgres: ['postgres', 'postgresql'],
  mongodb: ['mongodb', 'mongo'],
  docker: ['docker', 'kubernetes', 'k8s'],
  ray: ['ray', 'actor-model'],
  fastapi: ['fastapi'],
};

const normalize = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[^\w\s+#._/-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const tokenize = (normalized: string): string[] =>
  normalized.split(/[\s,/]+/).filter(Boolean);

const escapeRegExp = (str: string): string =>
  str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const boundedLevenshtein = (a: string, b: string, maxDist: number): number => {
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array<number>(b.length + 1);

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (curr[j] < rowMin) rowMin = curr[j];
    }
    if (rowMin > maxDist) return maxDist + 1;
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
};

const matchesPhraseOrFuzzy = (normalized: string, tokens: string[], term: string): boolean => {
  const cleanTerm = normalize(term);
  if (!cleanTerm) return false;

  // Word-boundary exact check prevents "hi" matching "this" or "t" matching everything
  const pattern = new RegExp(`(?:^|\\s|[^a-z0-9+#_])${escapeRegExp(cleanTerm)}(?:$|\\s|[^a-z0-9+#_])`, 'i');
  if (pattern.test(normalized)) return true;

  // Single-word typo tolerance for terms >= 5 chars
  if (!cleanTerm.includes(' ') && !cleanTerm.includes('-') && cleanTerm.length >= 5) {
    const maxDist = cleanTerm.length >= 8 ? 2 : 1;
    return tokens.some(
      (token) => token.length >= 4 && boundedLevenshtein(token, cleanTerm, maxDist) <= maxDist
    );
  }

  return false;
};

const countMatches = (normalized: string, tokens: string[], terms: string[]): number => {
  let score = 0;
  for (const term of terms) {
    if (matchesPhraseOrFuzzy(normalized, tokens, term)) {
      score += term.includes(' ') || term.length >= 8 ? 2 : 1;
    }
  }
  return score;
};

const makeBotMessage = (
  text: string,
  options: Partial<Pick<ChatMessage, 'badge' | 'highlights' | 'links' | 'suggestions'>> = {}
): ChatMessage => ({
  id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  text,
  sender: 'bot',
  timestamp: new Date(),
  ...options,
});

export const createWelcomeMessage = (): ChatMessage =>
  makeBotMessage(
    `Hi! I'm ${HERO_NAME}'s portfolio assistant. Ask me about his distributed systems projects, research papers, experience at Techolution & ISRO, tech stack, or how to reach him.`,
    {
      badge: 'AI Portfolio Guide',
      suggestions: INITIAL_SUGGESTIONS,
    }
  );

const buildProjectReply = (projectId: string, focus?: 'metrics' | 'architecture' | 'link'): ChatbotReplyResult => {
  const project = PROJECTS_DATA.find((p) => p.id === projectId) ?? PROJECTS_DATA[0];
  const otherProjects = PROJECTS_DATA.filter((p) => p.id !== project.id);
  const nextProject = otherProjects[0];

  const links: ChatActionLink[] = [
    ...(project.repoUrl ? [{ label: 'View GitHub repo', url: project.repoUrl, kind: 'external' as const }] : []),
    SECTION_LINKS.projects,
  ];

  const suggestions = [
    focus === 'architecture' ? `${shortProjectName(project.id)} metrics` : `${shortProjectName(project.id)} architecture`,
    `Next project: ${shortProjectName(nextProject.id)}`,
    'Research papers',
  ];

  if (focus === 'metrics') {
    return {
      message: makeBotMessage(`Key benchmark & performance highlights for **${project.title}**:`, {
        badge: 'Benchmarks',
        highlights: project.performanceMetrics,
        links,
        suggestions,
      }),
      context: { lastIntent: 'project', lastEntityId: project.id },
    };
  }

  if (focus === 'architecture') {
    return {
      message: makeBotMessage(
        `**${project.title}** follows this execution pipeline:\n\n${project.architecture.join(' → ')}\n\nStack: ${project.tags.join(', ')}.`,
        {
          badge: 'Architecture',
          highlights: project.performanceMetrics.slice(0, 2),
          links,
          suggestions,
        }
      ),
      context: { lastIntent: 'project', lastEntityId: project.id },
    };
  }

  if (focus === 'link') {
    return {
      message: makeBotMessage(
        `You can inspect the full source code and benchmarks for **${project.title}** on GitHub.`,
        {
          badge: 'Repository',
          links,
          suggestions,
        }
      ),
      context: { lastIntent: 'project', lastEntityId: project.id },
    };
  }

  return {
    message: makeBotMessage(project.description, {
      badge: `Featured • ${project.tags.slice(0, 2).join(' / ')}`,
      highlights: [
        ...project.performanceMetrics,
        `Architecture: ${project.architecture.join(' → ')}`,
      ],
      links,
      suggestions,
    }),
    context: { lastIntent: 'project', lastEntityId: project.id },
  };
};

const shortProjectName = (projectId: string): string => {
  switch (projectId) {
    case 'project-kv-store':
      return 'KV Store';
    case 'project-message-broker':
      return 'Message Broker';
    case 'project-agent-engine':
      return 'Agent Engine';
    case 'project-wasm-runtime':
      return 'WASM Runtime';
    default:
      return 'Project';
  }
};

const buildPaperReply = (paperId: string): ChatbotReplyResult => {
  const paper = RESEARCH_DATA.find((p) => p.id === paperId) ?? RESEARCH_DATA[0];
  const otherPaper = RESEARCH_DATA.find((p) => p.id !== paper.id);

  const links: ChatActionLink[] = [
    ...(paper.url ? [{ label: paper.linkLabel || 'Read paper', url: paper.url, kind: 'external' as const }] : []),
    SECTION_LINKS.research,
  ];

  const textParts = [
    `**${paper.title}**`,
    `${paper.venue} • ${paper.date} — ${paper.authors}`,
    paper.abstract,
  ];
  if (!paper.url && paper.availabilityNote) {
    textParts.push(paper.availabilityNote);
  }

  return {
    message: makeBotMessage(textParts.join('\n\n'), {
      badge: paper.status,
      highlights: paper.keyFindings,
      links,
      suggestions: [
        ...(otherPaper
          ? [otherPaper.id === 'paper-sparse-moe' ? 'Sparse-MoE paper' : 'LLM Audit paper']
          : []),
        'Top projects',
        'Contact & resume',
      ],
    }),
    context: { lastIntent: 'research', lastEntityId: paper.id },
  };
};

const buildExperienceReply = (expId: string): ChatbotReplyResult => {
  const exp = EXPERIENCE_DATA.find((e) => e.id === expId) ?? EXPERIENCE_DATA[0];
  const meta = EXPERIENCE_META[exp.id];
  const otherSuggestions =
    exp.id === 'nrsc-intern'
      ? ['Techolution role', 'Research papers', 'Top projects']
      : ['ISRO internship', 'Techolution intern', 'Top projects'];

  return {
    message: makeBotMessage(
      `**${exp.role}** at **${exp.company}** (${exp.duration})\n\n${meta ? `Technologies: ${meta.tech.join(', ')}.` : exp.description}`,
      {
        badge: exp.company,
        highlights: meta ? meta.highlights : [exp.description],
        links: [SECTION_LINKS.experience, { label: 'Download resume', url: YOUR_RESUME_PATH, kind: 'resume' }],
        suggestions: otherSuggestions,
      }
    ),
    context: { lastIntent: 'experience', lastEntityId: exp.id },
  };
};

const buildTechSearchReply = (techKey: string): ChatbotReplyResult => {
  const aliases = TECH_DISPLAY_ALIASES[techKey] || [techKey];
  const hits: string[] = [];
  const links: ChatActionLink[] = [];
  let matchedProjectId: string | undefined;

  for (const project of PROJECTS_DATA) {
    const haystack = normalize(
      `${project.title} ${project.description} ${project.tags.join(' ')} ${project.performanceMetrics.join(' ')} ${project.architecture.join(' ')}`
    );
    if (aliases.some((alias) => haystack.includes(normalize(alias)))) {
      hits.push(`**Project:** ${project.title} — ${project.performanceMetrics[0]}`);
      if (!matchedProjectId) matchedProjectId = project.id;
      if (project.repoUrl && links.length < 2) {
        links.push({ label: `${shortProjectName(project.id)} repo`, url: project.repoUrl, kind: 'external' });
      }
    }
  }

  for (const exp of EXPERIENCE_DATA) {
    const meta = EXPERIENCE_META[exp.id];
    const haystack = normalize(
      `${exp.role} ${exp.company} ${exp.description} ${(meta?.tech ?? []).join(' ')} ${(meta?.highlights ?? []).join(' ')}`
    );
    if (aliases.some((alias) => haystack.includes(normalize(alias)))) {
      hits.push(`**Experience:** ${exp.role} @ ${exp.company} (${exp.duration})`);
    }
  }

  for (const paper of RESEARCH_DATA) {
    const haystack = normalize(`${paper.title} ${paper.abstract} ${paper.tags.join(' ')} ${paper.keyFindings.join(' ')}`);
    if (aliases.some((alias) => haystack.includes(normalize(alias)))) {
      hits.push(`**Research:** ${paper.title} (${paper.venue})`);
    }
  }

  const displayName =
    techKey === 'cpp' || techKey === 'c++'
      ? 'C++'
      : techKey === 'io_uring'
      ? 'Linux io_uring'
      : techKey === 'wasm'
      ? 'WASM / Wasmtime'
      : techKey === 'grpc'
      ? 'gRPC'
      : techKey === 'rag'
      ? 'RAG / Retrieval'
      : techKey.charAt(0).toUpperCase() + techKey.slice(1);

  if (hits.length === 0) {
    return buildSkillsOverviewReply();
  }

  links.push(SECTION_LINKS.skills);
  return {
    message: makeBotMessage(`Here's where ${HERO_NAME} has used **${displayName}** across his work:`, {
      badge: `Tech Match • ${displayName}`,
      highlights: hits,
      links,
      suggestions: [
        ...(matchedProjectId ? [`Tell me about ${shortProjectName(matchedProjectId)}`] : []),
        'Tech stack',
        'Top projects',
      ],
    }),
    context: { lastIntent: 'tech', lastEntityId: matchedProjectId },
  };
};

const buildSkillsOverviewReply = (categoryKey?: string): ChatbotReplyResult => {
  if (categoryKey && SKILL_CATEGORIES[categoryKey]) {
    const cat = SKILL_CATEGORIES[categoryKey];
    const names = cat.ids
      .map((id) => ALL_SKILLS.find((s) => s.id === id)?.name)
      .filter(Boolean) as string[];
    return {
      message: makeBotMessage(`**${cat.label}** skills:`, {
        badge: cat.label,
        highlights: [names.join(', ')],
        links: [SECTION_LINKS.skills],
        suggestions: ['Languages', 'AI/ML skills', 'Systems skills', 'Top projects'],
      }),
      context: { lastIntent: 'skills', lastEntityId: categoryKey },
    };
  }

  const highlights = Object.values(SKILL_CATEGORIES).map((cat) => {
    const names = cat.ids
      .slice(0, 6)
      .map((id) => ALL_SKILLS.find((s) => s.id === id)?.name)
      .filter(Boolean)
      .join(', ');
    return `**${cat.label}:** ${names}`;
  });

  return {
    message: makeBotMessage(
      `${HERO_NAME}'s toolkit spans low-level systems engineering, distributed infrastructure, and production GenAI:`,
      {
        badge: 'Technical Stack',
        highlights,
        links: [SECTION_LINKS.skills],
        suggestions: ['Rust projects', 'AI/ML skills', 'Systems skills', 'Work experience'],
      }
    ),
    context: { lastIntent: 'skills' },
  };
};

const buildProjectsOverviewReply = (): ChatbotReplyResult => ({
  message: makeBotMessage(
    `${HERO_NAME} has built 4 flagship systems & AI infrastructure projects — all focused on high throughput, low latency, and fault tolerance:`,
    {
      badge: 'Selected Works',
      highlights: PROJECTS_DATA.map((p) => `**${p.title}** (${p.tags[0]}) — ${p.performanceMetrics[0]}`),
      links: [SECTION_LINKS.projects, { label: 'All on GitHub', url: GITHUB_URL, kind: 'external' }],
      suggestions: ['KV Store', 'Message Broker', 'Agent Engine', 'WASM Runtime'],
    }
  ),
  context: { lastIntent: 'projects' },
});

const buildResearchOverviewReply = (): ChatbotReplyResult => ({
  message: makeBotMessage(
    `${HERO_NAME} currently has 2 research works spanning LLM agent auditing and Sparse-MoE numerical precision:`,
    {
      badge: 'Research',
      highlights: RESEARCH_DATA.map((p) => `**${p.title}** — ${p.venue} (${p.status})`),
      links: [
        SECTION_LINKS.research,
        ...(RESEARCH_DATA[0]?.url
          ? [{ label: 'OpenReview paper', url: RESEARCH_DATA[0].url, kind: 'external' as const }]
          : []),
      ],
      suggestions: ['LLM Audit paper', 'Sparse-MoE paper', 'Contact & resume'],
    }
  ),
  context: { lastIntent: 'research' },
});

const buildExperienceOverviewReply = (): ChatbotReplyResult => ({
  message: makeBotMessage(
    `${HERO_NAME} works at **Techolution** as an Associate AI Engineer and previously interned at both **Techolution** and **NRSC – ISRO**:`,
    {
      badge: 'Career Timeline',
      highlights: EXPERIENCE_DATA.map((e) => `**${e.role}**, ${e.company} (${e.duration})`),
      links: [SECTION_LINKS.experience, { label: 'Download resume', url: YOUR_RESUME_PATH, kind: 'resume' }],
      suggestions: ['Techolution role', 'Techolution intern', 'ISRO internship'],
    }
  ),
  context: { lastIntent: 'experience' },
});

const buildElevatorPitchReply = (): ChatbotReplyResult => ({
  message: makeBotMessage(
    `**${HERO_NAME}** is an Associate AI Engineer at **Techolution** specializing in distributed systems, AI infrastructure, and high-performance concurrent computing (Rust, C++, Java, Python). He completed his BTech in CSE at Mahindra Ecole University (2022–2026) and interned at **NRSC – ISRO**.`,
    {
      badge: 'TL;DR Profile',
      highlights: [
        'Production GenAI & multi-DB backend scaling up to 500K requests (Techolution)',
        'Flagship engines hitting 2.42M agents/sec (Rust) & 1.64M req/s (C++20 / io_uring / Raft)',
        '2 research papers: ACM FAccT 2027 submission & ICML 2027 working paper',
        'Winner, IBM Qiskit Fall Fest 2024 (1/180) • Silicon Labs Technical Excellence 2026',
      ],
      links: [
        { label: 'Download resume', url: YOUR_RESUME_PATH, kind: 'resume' },
        { label: 'Copy email', url: YOUR_EMAIL, kind: 'copy-email' },
        SECTION_LINKS.projects,
      ],
      suggestions: ['Top projects', 'Research papers', 'Work experience', 'Contact'],
    }
  ),
  context: { lastIntent: 'summary' },
});

const buildBenchmarksReply = (): ChatbotReplyResult => ({
  message: makeBotMessage('Peak measured benchmarks across his 4 featured systems projects:', {
    badge: 'Performance',
    highlights: [
      '**Agent Engine (Rust):** 2.42M agents/sec peak • 413 ns average latency (8-core Apple Silicon)',
      '**Distributed KV Store (C++20 / io_uring):** 1,640,631 req/s (wrk, 8 threads, 400 conns)',
      '**Message Broker (Java 22 / Panama):** >1M ops/sec on Linux • 133.8 ns JMH response (arm64)',
      '**WASM Runtime (Rust / Wasmtime):** 54.16 µs cold starts • 3.81 ms stateful live migration',
    ],
    links: [SECTION_LINKS.projects],
    suggestions: ['KV Store', 'Message Broker', 'Agent Engine', 'WASM Runtime'],
  }),
  context: { lastIntent: 'benchmarks' },
});

const buildEducationReply = (): ChatbotReplyResult => ({
  message: makeBotMessage(
    `**${EDUCATION.degree}** at **${EDUCATION.university}** (${EDUCATION.duration}) — ${EDUCATION.location}.`,
    {
      badge: `CGPA ${EDUCATION.cgpa}`,
      highlights: [`Coursework: ${EDUCATION.coursework.join(', ')}`],
      links: [SECTION_LINKS.about, { label: 'Download resume', url: YOUR_RESUME_PATH, kind: 'resume' }],
      suggestions: ['Achievements', 'Work experience', 'Research papers'],
    }
  ),
  context: { lastIntent: 'education' },
});

const buildAchievementsReply = (): ChatbotReplyResult => ({
  message: makeBotMessage(`Selected awards and competition wins for ${HERO_NAME}:`, {
    badge: 'Achievements',
    highlights: ACHIEVEMENTS,
    links: [SECTION_LINKS.about, { label: 'Download resume', url: YOUR_RESUME_PATH, kind: 'resume' }],
    suggestions: ['Education', 'Top projects', 'Research papers'],
  }),
  context: { lastIntent: 'achievements' },
});

const buildContactReply = (badge = 'Get in Touch'): ChatbotReplyResult => ({
  message: makeBotMessage(
    `You can reach **${HERO_NAME}** at **${YOUR_EMAIL}**. He is currently open to **ML and Computer Architecture research** collaborations and discussions.`,
    {
      badge,
      links: CONTACT_ACTION_LINKS,
      suggestions: ['Download resume', 'Elevator pitch', 'Research papers'],
    }
  ),
  context: { lastIntent: 'contact' },
});

const buildCompoundReply = (
  primary: ChatbotReplyResult,
  secondary: ChatbotReplyResult
): ChatbotReplyResult => {
  const combinedHighlights = [
    ...(primary.message.highlights ?? []).slice(0, 3),
    ...(secondary.message.highlights ?? []).slice(0, 3),
  ];
  const seenUrls = new Set<string>();
  const combinedLinks = [...(primary.message.links ?? []), ...(secondary.message.links ?? [])].filter((link) => {
    const key = `${link.kind}:${link.url}`;
    if (seenUrls.has(key)) return false;
    seenUrls.add(key);
    return true;
  }).slice(0, 4);

  return {
    message: makeBotMessage(`${primary.message.text}\n\n${secondary.message.text}`, {
      badge: 'Combined Answer',
      highlights: combinedHighlights.length > 0 ? combinedHighlights : undefined,
      links: combinedLinks.length > 0 ? combinedLinks : undefined,
      suggestions: secondary.message.suggestions ?? primary.message.suggestions,
    }),
    context: primary.context,
  };
};

export const generateChatReply = (
  rawInput: string,
  context: ChatConversationContext
): ChatbotReplyResult => {
  const normalized = normalize(rawInput);
  const tokens = tokenize(normalized);

  if (!normalized) {
    return {
      message: makeBotMessage('Try asking about projects, research, experience, skills, or contact details.', {
        suggestions: INITIAL_SUGGESTIONS,
      }),
      context,
    };
  }

  // 1. Follow-up resolution using conversation context
  const wantsMore = matchesPhraseOrFuzzy(normalized, tokens, 'tell me more') ||
    matchesPhraseOrFuzzy(normalized, tokens, 'more details') ||
    matchesPhraseOrFuzzy(normalized, tokens, 'elaborate') ||
    matchesPhraseOrFuzzy(normalized, tokens, 'deep dive') ||
    normalized === 'more' ||
    normalized === 'details';
  const wantsNext = matchesPhraseOrFuzzy(normalized, tokens, 'next project') ||
    matchesPhraseOrFuzzy(normalized, tokens, 'other project') ||
    matchesPhraseOrFuzzy(normalized, tokens, 'another project') ||
    matchesPhraseOrFuzzy(normalized, tokens, 'next one') ||
    matchesPhraseOrFuzzy(normalized, tokens, 'other one') ||
    normalized === 'next';
  const wantsLinkOnly = countMatches(normalized, tokens, ['github link', 'repo link', 'source code', 'the link', 'url', 'openreview link']) > 0 ||
    normalized === 'link' || normalized === 'repo' || normalized === 'github';
  const wantsMetricsOnly = countMatches(normalized, tokens, ['benchmark', 'benchmarks', 'metric', 'metrics', 'numbers', 'latency', 'throughput', 'speed', 'fast', 'fastest', 'performance']) > 0;
  const wantsArchOnly = countMatches(normalized, tokens, ['architecture', 'pipeline', 'flow', 'how does it work', 'design']) > 0;

  // Handle "next / other" cycling when viewing a project or paper
  if (wantsNext && context.lastEntityId) {
    const projIdx = PROJECTS_DATA.findIndex((p) => p.id === context.lastEntityId);
    if (projIdx >= 0) {
      return buildProjectReply(PROJECTS_DATA[(projIdx + 1) % PROJECTS_DATA.length].id);
    }
    const paperIdx = RESEARCH_DATA.findIndex((p) => p.id === context.lastEntityId);
    if (paperIdx >= 0) {
      return buildPaperReply(RESEARCH_DATA[(paperIdx + 1) % RESEARCH_DATA.length].id);
    }
  }

  // 2. Direct entity checks (specific project, paper, company)
  for (const project of PROJECTS_DATA) {
    const aliases = PROJECT_ALIASES[project.id] ?? [];
    if (countMatches(normalized, tokens, [project.title, ...aliases]) > 0) {
      const focus = wantsArchOnly ? 'architecture' : wantsMetricsOnly ? 'metrics' : wantsLinkOnly ? 'link' : undefined;
      return buildProjectReply(project.id, focus);
    }
  }

  for (const paper of RESEARCH_DATA) {
    const aliases = PAPER_ALIASES[paper.id] ?? [];
    if (countMatches(normalized, tokens, [paper.title, ...aliases]) > 0) {
      return buildPaperReply(paper.id);
    }
  }

  // Check if user asks a contextual follow-up about the active project/paper/experience
  if (context.lastEntityId && (wantsMore || wantsLinkOnly || wantsMetricsOnly || wantsArchOnly)) {
    const isProject = PROJECTS_DATA.some((p) => p.id === context.lastEntityId);
    if (isProject) {
      const focus = wantsArchOnly ? 'architecture' : wantsMetricsOnly ? 'metrics' : wantsLinkOnly ? 'link' : undefined;
      return buildProjectReply(context.lastEntityId, focus);
    }
    const isPaper = RESEARCH_DATA.some((p) => p.id === context.lastEntityId);
    if (isPaper && (wantsMore || wantsLinkOnly)) {
      return buildPaperReply(context.lastEntityId);
    }
    const isExp = EXPERIENCE_DATA.some((e) => e.id === context.lastEntityId);
    if (isExp && wantsMore) {
      return buildExperienceReply(context.lastEntityId);
    }
  }

  // Specific experience matching
  if (matchesPhraseOrFuzzy(normalized, tokens, 'techolution')) {
    if (countMatches(normalized, tokens, ['intern', 'internship', 'pixel', 'mcts', 'ray', 'qdrant']) > 0) {
      return buildExperienceReply('techolution-intern');
    }
    return buildExperienceReply('techolution-associate');
  }

  for (const exp of EXPERIENCE_DATA) {
    const meta = EXPERIENCE_META[exp.id];
    if (meta && countMatches(normalized, tokens, meta.aliases) > 0) {
      return buildExperienceReply(exp.id);
    }
  }

  // Benchmarks across all projects
  if (wantsMetricsOnly && countMatches(normalized, tokens, ['all', 'projects', 'fastest', 'best', 'peak', 'benchmark', 'benchmarks', 'throughput', 'latency']) > 0) {
    return buildBenchmarksReply();
  }

  // Specific tech cross-search (e.g. "rust projects", "where did he use io_uring", "cuda")
  for (const [techKey, aliases] of Object.entries(TECH_DISPLAY_ALIASES)) {
    if (aliases.some((alias) => matchesPhraseOrFuzzy(normalized, tokens, alias))) {
      // Only trigger cross-search when query isn't just a broad "skills" listing
      const isBroadStack = countMatches(normalized, tokens, ['all skills', 'full stack', 'tech stack']) > 0;
      if (!isBroadStack) {
        return buildTechSearchReply(techKey);
      }
    }
  }

  // 3. Skill category deep-dive
  for (const [catKey, cat] of Object.entries(SKILL_CATEGORIES)) {
    if (
      countMatches(normalized, tokens, cat.aliases) > 0 &&
      countMatches(normalized, tokens, ['skill', 'skills', 'stack', 'tech', 'know', 'tools', 'languages']) > 0
    ) {
      return buildSkillsOverviewReply(catKey);
    }
  }
  if (['languages', 'ai/ml skills', 'systems skills', 'databases', 'cloud'].includes(normalized)) {
    if (normalized.startsWith('lang')) return buildSkillsOverviewReply('languages');
    if (normalized.startsWith('ai')) return buildSkillsOverviewReply('ai');
    if (normalized.startsWith('sys')) return buildSkillsOverviewReply('systems');
    if (normalized.startsWith('data')) return buildSkillsOverviewReply('databases');
    if (normalized.startsWith('cloud')) return buildSkillsOverviewReply('cloud');
  }

  // 4. Scored intent matching (supports compound queries!)
  const intents: Array<{ id: string; score: number; build: () => ChatbotReplyResult }> = [
    {
      id: 'summary',
      score: countMatches(normalized, tokens, ['elevator pitch', 'tldr', 'tl dr', 'pitch', 'why hire', 'summarize', 'summary', 'overview', 'highlight', 'highlights', 'who is karthik', 'about karthik', 'karthik', 'theepireddy', 'reddy', 'bio', 'about']),
      build: buildElevatorPitchReply,
    },
    {
      id: 'projects',
      score: countMatches(normalized, tokens, ['project', 'projects', 'work', 'works', 'built', 'build', 'portfolio pieces', 'repo', 'repos', 'selected works', 'top projects']),
      build: buildProjectsOverviewReply,
    },
    {
      id: 'research',
      score: countMatches(normalized, tokens, ['research', 'paper', 'papers', 'publication', 'publications', 'preprint', 'preprints', 'manuscript', 'published', 'openreview', 'facct', 'icml']),
      build: buildResearchOverviewReply,
    },
    {
      id: 'experience',
      score: countMatches(normalized, tokens, ['experience', 'career', 'job', 'jobs', 'role', 'roles', 'company', 'companies', 'internship', 'internships', 'worked', 'employment', 'history']),
      build: buildExperienceOverviewReply,
    },
    {
      id: 'skills',
      score: countMatches(normalized, tokens, ['skill', 'skills', 'tech stack', 'stack', 'technologies', 'technology', 'tools', 'toolkit', 'proficient', 'know']),
      build: () => buildSkillsOverviewReply(),
    },
    {
      id: 'education',
      score: countMatches(normalized, tokens, ['education', 'degree', 'college', 'university', 'school', 'study', 'studied', 'grad', 'graduate', 'btech', 'cgpa', 'gpa', 'coursework', 'mahindra']),
      build: buildEducationReply,
    },
    {
      id: 'achievements',
      score: countMatches(normalized, tokens, ['achievement', 'achievements', 'award', 'awards', 'hackathon', 'winner', 'won', 'prize', 'qiskit', 'ibm', 'silicon labs', 'entrepx', 'competition']),
      build: buildAchievementsReply,
    },
    {
      id: 'availability',
      score: countMatches(normalized, tokens, ['hire', 'hiring', 'available', 'availability', 'open to', 'opportunity', 'opportunities', 'collaborate', 'collaboration', 'research position', 'location', 'where based', 'based in', 'hyderabad']),
      build: () => buildContactReply('Availability'),
    },
    {
      id: 'contact',
      score: countMatches(normalized, tokens, ['contact', 'email', 'mail', 'reach out', 'reach', 'connect', 'message', 'get in touch', 'talk', 'linkedin', 'leetcode']),
      build: () => buildContactReply('Contact'),
    },
    {
      id: 'resume',
      score: countMatches(normalized, tokens, ['resume', 'cv', 'pdf', 'download resume', 'download cv']),
      build: () => ({
        message: makeBotMessage(`You can view or download **${HERO_NAME}'s latest resume (PDF)** below.`, {
          badge: 'Resume',
          links: [
            { label: 'Download resume (PDF)', url: YOUR_RESUME_PATH, kind: 'resume' },
            { label: 'Copy email', url: YOUR_EMAIL, kind: 'copy-email' },
          ],
          suggestions: ['Elevator pitch', 'Work experience', 'Top projects'],
        }),
        context: { lastIntent: 'resume' },
      }),
    },
    {
      id: 'github',
      score: countMatches(normalized, tokens, ['github', 'git hub', 'profile', 'code']),
      build: () => ({
        message: makeBotMessage(`Explore **${HERO_NAME}'s repositories** on GitHub (@${YOUR_GITHUB_USERNAME}).`, {
          badge: 'GitHub',
          links: [
            { label: 'Open GitHub', url: GITHUB_URL, kind: 'external' },
            SECTION_LINKS.projects,
          ],
          suggestions: ['KV Store', 'Message Broker', 'Agent Engine', 'WASM Runtime'],
        }),
        context: { lastIntent: 'github' },
      }),
    },
    {
      id: 'meta',
      score: countMatches(normalized, tokens, ['this site', 'this website', 'built this', 'how are you built', 'what model', 'are you ai', 'chatgpt', 'gemini', 'openai', 'how do you work']),
      build: () => ({
        message: makeBotMessage(
          `This portfolio is built with **React, TypeScript, Vite, Tailwind CSS, and Framer Motion**. I'm a fast, privacy-friendly in-browser assistant powered directly by ${HERO_NAME}'s verified portfolio data—no external tracking or API calls.`,
          {
            badge: 'About This Site',
            suggestions: ['Elevator pitch', 'Top projects', 'Research papers'],
          }
        ),
        context: { lastIntent: 'meta' },
      }),
    },
  ];

  const matched = intents.filter((i) => i.score > 0).sort((a, b) => b.score - a.score);

  if (matched.length >= 2 && matched[0].id !== matched[1].id && normalized.includes(' and ')) {
    return buildCompoundReply(matched[0].build(), matched[1].build());
  }

  if (matched.length >= 1) {
    return matched[0].build();
  }

  // 5. Conversational intents (strict word-boundary checks)
  if (countMatches(normalized, tokens, ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'yo']) > 0) {
    return {
      message: makeBotMessage(
        `Hey there! I can walk you through ${HERO_NAME}'s systems projects, research papers, experience, skills, or contact links. Where should we start?`,
        {
          suggestions: INITIAL_SUGGESTIONS.slice(0, 4),
        }
      ),
      context: { lastIntent: 'greeting' },
    };
  }

  if (countMatches(normalized, tokens, ['who are you', 'your name', 'what can you do', 'help', 'options', 'menu']) > 0) {
    return {
      message: makeBotMessage(
        `I'm ${HERO_NAME}'s portfolio assistant! I can answer questions about:`,
        {
          badge: 'How I Can Help',
          highlights: [
            'Featured projects, benchmarks & architecture (KV Store, Message Broker, Agent Engine, WASM Runtime)',
            'Research papers (ACM FAccT 2027 submission & ICML 2027 working paper)',
            'Experience (Techolution, NRSC – ISRO), education & awards',
            'Tech stack cross-search (try "Rust", "io_uring", "CUDA", or "LangGraph")',
          ],
          suggestions: INITIAL_SUGGESTIONS,
        }
      ),
      context: { lastIntent: 'help' },
    };
  }

  if (countMatches(normalized, tokens, ['thank', 'thanks', 'thank you', 'appreciate', 'awesome', 'great', 'cool', 'nice']) > 0) {
    return {
      message: makeBotMessage("You're welcome! Let me know if you want to dive into a project, paper, or grab Karthik's resume.", {
        suggestions: ['Download resume', 'Contact', 'Top projects'],
      }),
      context,
    };
  }

  if (countMatches(normalized, tokens, ['bye', 'goodbye', 'see you', 'cya']) > 0) {
    return {
      message: makeBotMessage(`Thanks for stopping by ${HERO_NAME}'s portfolio! Feel free to reach out anytime at ${YOUR_EMAIL}.`, {
        links: [{ label: 'Copy email', url: YOUR_EMAIL, kind: 'copy-email' }],
      }),
      context,
    };
  }

  // 6. Smart fallback
  return {
    message: makeBotMessage(
      `I don't have a specific answer for "${rawInput.trim()}" yet—try asking about a project, paper, technology (like "Rust" or "io_uring"), experience, or how to contact ${HERO_NAME}.`,
      {
        suggestions: ['Elevator pitch', 'Top projects', 'Research papers', 'Contact & resume'],
        links: [SECTION_LINKS.contact, { label: 'Copy email', url: YOUR_EMAIL, kind: 'copy-email' }],
      }
    ),
    context,
  };
};
