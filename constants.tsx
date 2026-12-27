import React from 'react';
import { NavItem, Skill, Project, ContactLink, Experience, ResearchPaper } from './types';
// Import FontAwesome icons that are still used (e.g., for resume download, heart icon)
import { faDownload, faHeart } from '@fortawesome/free-solid-svg-icons';

export const YOUR_NAME = "T Karthik Reddy";
export const YOUR_EMAIL = "karthikreddytheepi@gmail.com";
export const YOUR_LINKEDIN_USERNAME = "tkarthikreddy"; 
export const YOUR_GITHUB_USERNAME = "T-Karthik-Reddy"; 
export const YOUR_LEETCODE_USERNAME = "u/T-Karthik-Reddy/"; 
export const YOUR_RESUME_PATH = "t_karthik_reddy_resume.pdf";

export const NAVBAR_LOGO_TEXT = "KR";
export const SITE_TITLE = `${YOUR_NAME} | AI & Systems Portfolio`;
export const HERO_NAME = YOUR_NAME;
export const FOOTER_NAME = YOUR_NAME;

export const ABOUT_ME_DESCRIPTION = `
  Software Engineer focused on distributed systems, AI infrastructure, and scalable backend services. Experienced building production GenAI platforms and high-performance concurrent systems using C++, Rust, Java, and Python.

  Achievements:
  • Winner - IBM Qiskit Fall Fest, 2024 (1/180)
  • Technical Excellence Award - Silicon Labs Challenge, 2026 (4/440)
  • Best Startup Ideation Award - ENTREPX, 2025 (1/90)
`;

// Export FontAwesome icons for use in components
export { faDownload, faHeart };

// Custom SVG Icons from PDF (used in HeroSection, kept as SVGs as no direct logo replacement)
export const ComputerDesktopIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z" />
  </svg>
);

export const CpuChipIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v3.75m0 6V21m3.75-18v3.75m0 6V21m-9-7.5h12c.621 0 1.125-.504 1.125-1.125V9.75c0-.621-.504-1.125-1.125-1.125h-12c-.621 0-1.125.504-1.125 1.125v3.375c0 .621.504 1.125 1.125 1.125Zm8.25-7.5h-4.5v3.75h4.5v-3.75Z" />
  </svg>
);


export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ALL_SKILLS: Skill[] = [
  // Languages
  { id: 'java', name: 'Java', icon: '' },
  { id: 'python', name: 'Python', icon: '' },
  { id: 'cpp', name: 'C++', icon: '' },
  { id: 'c', name: 'C', icon: '' },
  { id: 'rust', name: 'Rust', icon: '' },
  { id: 'sql', name: 'SQL', icon: '' },
  { id: 'javascript', name: 'JavaScript/TypeScript', icon: '' },
  // AI/ML
  { id: 'pytorch', name: 'PyTorch', icon: '' },
  { id: 'tensorflow', name: 'TensorFlow', icon: '' },
  { id: 'huggingface', name: 'Hugging Face', icon: '' },
  { id: 'langchain', name: 'LangChain', icon: '' },
  { id: 'lora', name: 'LoRA/PEFT', icon: '' },
  { id: 'rag', name: 'RAG', icon: '' },
  { id: 'faiss', name: 'FAISS', icon: '' },
  { id: 'tensorrt', name: 'TensorRT', icon: '' },
  { id: 'genai', name: 'Generative AI', icon: '' },
  // Systems & Backend
  { id: 'dist_systems', name: 'Distributed Systems', icon: '' },
  { id: 'java_nio', name: 'Java NIO', icon: '' },
  { id: 'io_uring', name: 'Linux io_uring', icon: '' },
  { id: 'tcp', name: 'TCP Protocol Design', icon: '' },
  { id: 'grpc', name: 'gRPC', icon: '' },
  { id: 'rest', name: 'REST APIs', icon: '' },
  { id: 'fastapi', name: 'FastAPI', icon: '' },
  { id: 'nodejs', name: 'Node.js', icon: '' },
  // Databases & Data
  { id: 'postgres', name: 'PostgreSQL', icon: '' },
  { id: 'mongodb', name: 'MongoDB', icon: '' },
  { id: 'chromadb', name: 'Chroma DB', icon: '' },
  { id: 'redis', name: 'Redis', icon: '' },
  { id: 'leveldb', name: 'LevelDB', icon: '' },
  { id: 'sql_opt', name: 'SQL query optimization', icon: '' },
  // Cloud & DevOps
  { id: 'aws', name: 'AWS (EC2, S3)', icon: '' },
  { id: 'gcp', name: 'Google Cloud Platform', icon: '' },
  { id: 'docker', name: 'Docker', icon: '' },
  { id: 'kubernetes', name: 'Kubernetes', icon: '' },
  { id: 'cicd', name: 'CI/CD', icon: '' },
  // Core CS
  { id: 'dsa', name: 'Data Structures & Algorithms', icon: '' },
  { id: 'sysdesign', name: 'System Design', icon: '' },
  { id: 'os', name: 'Operating Systems', icon: '' },
  { id: 'network', name: 'Computer Networks', icon: '' },
  { id: 'concurrency', name: 'Concurrency', icon: '' },
  { id: 'oop', name: 'OOP', icon: '' }
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: `https://linkedin.com/in/${YOUR_LINKEDIN_USERNAME}`,
    icon: 'https://t-karthik-reddy.github.io/my-portfolio/logos/linkedin-logo.png',
    ariaLabel: `Connect with ${HERO_NAME} on LinkedIn`
  },
  {
    id: 'github',
    name: 'GitHub',
    url: `https://github.com/${YOUR_GITHUB_USERNAME}`,
    icon: 'https://t-karthik-reddy.github.io/my-portfolio/logos/github-logo.png',
    ariaLabel: `View ${HERO_NAME}'s projects on GitHub`
  },
  {
    id: 'email',
    name: 'Email',
    url: `mailto:${YOUR_EMAIL}`,
    icon: 'https://t-karthik-reddy.github.io/my-portfolio/logos/email-logo.png',
    ariaLabel: `Send an email to ${HERO_NAME}`
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    url: `https://leetcode.com/${YOUR_LEETCODE_USERNAME}`,
    icon: 'https://t-karthik-reddy.github.io/my-portfolio/logos/leetcode-logo.png',
    ariaLabel: `View ${HERO_NAME}'s LeetCode profile`
  },
];


export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'techolution-associate',
    role: 'Associate AI Engineer',
    company: 'Techolution',
    duration: 'Mar 2026 - Present',
    description: 'Implemented a flagship healthcare BPA platform, compressing a 6-month manual document process into a fully automated, audit-ready pipeline while maintaining HIPAA-grade compliance. Built a highly scalable multi-database system (PostgreSQL, MongoDB, Redis) supporting 15-30 microservices; engineered to support production traffic peaks of up to 500K requests. Developed intelligent code generation pipelines and multi-modal requirement extraction tools.',
  },
  {
    id: 'techolution-intern',
    role: 'Generative AI Engineer Intern',
    company: 'Techolution',
    duration: 'Sep 2025 - Mar 2026',
    description: 'Designed the foundational architecture for a Pixel-to-Website AI tool; developed an optimized Monte Carlo Tree Search (MCTS) algorithm with parallel rollout execution. Managed a multi-tiered judging swarm utilizing actor-model concurrency. Integrated a dynamic conflict-resolution pipeline for a Knowledge Retrieval agent.',
  },
  {
    id: 'nrsc-intern',
    role: 'Research Intern',
    company: 'NRSC - ISRO',
    duration: 'Jun 2025 - Aug 2025',
    description: 'Evaluated and deployed Vision Transformer (ViT) architectures to denoise high-resolution SAR satellite imagery. Optimized deep learning inference pipelines utilizing mixed-precision (FP16) and batched execution, reducing VRAM footprint by 40% and accelerating throughput over baseline CNN models.',
    images: [
      {
        thumb: 'experience/nrsc-1-thumb.webp',
        full: 'experience/nrsc-1-full.webp',
        alt: 'NRSC - ISRO research internship work 1',
      },
      {
        thumb: 'experience/nrsc-2-thumb.webp',
        full: 'experience/nrsc-2-full.webp',
        alt: 'NRSC - ISRO research internship work 2',
      },
    ]
  },
];


export const PROJECTS_DATA: Project[] = [
  {
    id: 'project-kv-store',
    title: 'High-Performance Distributed Key-Value Store',
    description: 'A distributed key-value store built from scratch in C++20 leveraging io_uring and a deterministic thread-per-core architecture, backed by Raft consensus and an append-only Write-Ahead Log (WAL) for strict fault tolerance.',
    tags: ['C++20', 'io_uring', 'Raft Consensus', 'Zero-Copy'],
    performanceMetrics: [
      '1,640,631 Requests/sec (wrk, 8 threads, 400 conns)',
      'Dockerized Ubuntu 24.04 pipelined HTTP benchmark',
      'Raft leader election & log replication',
      'Append-only WAL & deterministic recovery'
    ],
    architecture: ['HTTP Client', 'Work-Stealing Pool', 'io_uring Ring', 'Raft & WAL'],
    date: 'Featured',
    repoUrl: 'https://github.com/T-Karthik-Reddy/Distributed-KV-Store'
  },
  {
    id: 'project-message-broker',
    title: 'Low-Latency Distributed Message Broker',
    description: 'A clustered event-streaming broker in Java 22 bypassing JVM overhead via Project Panama (FFM API), io_uring zero-copy network ingestion, an LMAX Disruptor ring buffer, and a custom binary Netty wire protocol.',
    tags: ['Java 22 (FFM API)', 'io_uring', 'Netty', 'Disruptor'],
    performanceMetrics: [
      '> 1,000,000 ops/sec on Linux',
      '133.8 ns JMH response time (arm64)',
      'Zero-copy ingestion via Project Panama',
      'Leader-follower replication & automated failover'
    ],
    architecture: ['Netty TCP', 'LMAX Disruptor', 'io_uring / Page Cache'],
    date: 'Featured',
    repoUrl: 'https://github.com/T-Karthik-Reddy/Distributed-Message-Broker'
  },
  {
    id: 'project-agent-engine',
    title: 'High-Frequency Multi-Agent Orchestration Engine',
    description: 'A bare-metal Rust orchestration engine designed to coordinate massive concurrent agent swarms with lock-free inter-agent message channels, atomic state management, and strict resource bounds.',
    tags: ['Rust', 'Lock-Free', 'Bare-Metal', 'Atomics'],
    performanceMetrics: [
      '2.42M agents/sec peak (8-core Apple Silicon)',
      '413 ns average latency',
      'NSW graph-based routing & thread partitioning',
      'Lock-free SPSC queues (zero false sharing)'
    ],
    architecture: ['Agents', 'Lock-Free Queues', 'Consumer Cores (NSW Graph)'],
    date: 'Featured',
    repoUrl: 'https://github.com/T-Karthik-Reddy/Multi-Agent-Orhcestrator-Engine'
  },
  {
    id: 'project-wasm-runtime',
    title: 'Distributed WebAssembly (WASM) Serverless Runtime',
    description: 'A distributed edge-compute runtime built in Rust for executing untrusted developer code and agent workloads inside Wasmtime JIT micro-sandboxes with microsecond cold starts and stateful live migration over gRPC.',
    tags: ['Rust', 'Wasmtime', 'gRPC', 'JIT Compilation'],
    performanceMetrics: [
      '54.16 µs cold starts',
      '3.81 ms stateful live migration',
      'Zero-trust Wasmtime JIT memory isolation',
      'Zero-downtime gRPC node failover'
    ],
    architecture: ['gRPC Controller', 'Worker Node', 'Wasmtime JIT Sandbox'],
    date: 'Featured',
    repoUrl: 'https://github.com/T-Karthik-Reddy/WASM-Serverless-Runtime'
  },
];

export const RESEARCH_DATA: ResearchPaper[] = [
  {
    id: 'paper-agent-audit',
    title: "Say What You Did: Auditing Whether Tool-Using LLM Agents' Explanations Match Their Action Logs",
    authors: 'Shritij Reddy Ramidi, Theepireddy Karthik Reddy',
    venue: 'ACM FAccT 2027 Submission',
    date: 'Oct 2026',
    status: 'Under Review',
    abstract: 'Built a deterministic audit harness evaluating explanation faithfulness against ground-truth execution traces across 40 tool-use tasks and 720 runs on open-weight models (1.7B–9B), exposing systematic gaps between agent self-reports and logged actions.',
    keyFindings: [
      '~35% of agent explanations misrepresent logged tool calls',
      '89% of free-text reports omit recovered tool failures',
      '40 tool-use tasks & 720 audited runs (1.7B–9B open-weight models)',
    ],
    tags: ['LLM Agents', 'AI Auditing', 'Faithfulness', 'Evaluation'],
    url: 'https://openreview.net/forum?id=BtaqaDSuH5',
    linkLabel: 'View on OpenReview',
  },
  {
    id: 'paper-sparse-moe',
    title: 'Precision Floors, Routing Amplification, and 2-Bit Allocation: A 4-Architecture Causal Study of Sparse-MoE Distortion',
    authors: 'Theepireddy Karthik Reddy',
    venue: 'ICML 2027 Manuscript',
    date: 'Dec 2026',
    status: 'Working Paper',
    abstract: 'A controlled four-architecture causal study across Qwen4-35B-A3B, LongCat-Flash-Lite, OLMoE-1B-7B-0924, and dense Gemma-4-E2B (12,944 audited records) separating BF16 matmul rounding floors from sparse-MoE routing cascades and auditing strict 2-bit allocation of conditional n-gram memory tables.',
    keyFindings: [
      'BF16 rounding floor: 3.2–8.4 × 10⁻⁴ KL (1,537×–1,996× above FP32)',
      'Dynamic routing amplification: 1.0× to 35.1× at λ = 10⁻⁴',
      '24/24 Holm–Bonferroni tests survive across disjoint n = 60 panels',
      'Negative PT-RC result & byte-ledger attribution of 2-bit table allocation',
    ],
    tags: ['Sparse MoE', 'Quantization', 'Numerical Precision', 'Causal Study'],
    availabilityNote: 'Manuscript in preparation (anonymous review copy kept private)',
  },
];