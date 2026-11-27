export const PROFILE = {
  name: "Debasis Sikdar",
  monogram: "ds",
  handle: "DebasisX",
  role: "C++ Performance Engineer (AI Runtime)",
  company: "Ziroh Labs · Kompact AI",
  location: "Bangalore & Kolkata, India",
  email: "debasis.sikder123@gmail.com",
  avatar: "https://avatars.githubusercontent.com/u/115938061?v=4",
  resumeUrl: "./assets/Debasis_Sikdar_Resume.pdf",
  links: {
    github: "https://github.com/DebasisX",
    linkedin: "https://www.linkedin.com/in/debasis-sikdar-4a197b25a/",
    leetcode: "https://leetcode.com/u/IncinerateX",
    linktree: "https://linktr.ee/debasisx"
  },
  heroStats: [
    { value: "+34 tok/s", label: "KAI Runtime Gain", detail: "AVX2/AMX GEMM kernels" },
    { value: "15+ LLMs", label: "Built From Scratch", detail: "Pure CPU-optimized C++" },
    { value: "300%", label: "Faster Than C++ STL", detail: "x86 ASM & AVX2 vector" },
    { value: "232.5 MB/s", label: "Linux USB Driver", detail: "Multithreaded DMA + IRQ" }
  ]
};

export const PERSONAS = {
  ai: {
    id: "ai",
    badge: "01 // AI RUNTIME INNOVATOR",
    title: "AI Runtime & LLM Kernel Architect",
    accent: "#00f0ff",
    tagline: "Running frontier LLMs directly on bare-metal CPUs without GPU bottlenecks.",
    pipeline: "TOKENIZER ──▶ AVX2/AMX GEMM ──▶ KV_CACHE_TILE ──▶ +34 TOK/S",
    registerDump: [
      "ARCH_TARGET   : x86_64 AVX2 + Intel AMX + ICX",
      "RUNTIME_CORE  : Kompact AI (KAI) Co-designed w/ IIT",
      "MODELS_PORTED : Gemma · OpenELM · Qwen3 · Phi (15+)",
      "ACCELERATION  : 4.0x ICX speedup · 2.0x over ONNX"
    ],
    highlights: [
      "Engineered hand-tuned AVX2, AMX & SIMD GEMM kernels adding +34 tokens/sec",
      "Implemented 15+ LLM families from scratch in zero-overhead C++",
      "Built O(n log n) Hyperspace Classifier (50x faster inference vs SVM) & Mistral-7B RAG"
    ]
  },
  systems: {
    id: "systems",
    badge: "02 // SYSTEMS TINKERER",
    title: "Low-Level Kernel & Silicon Tinkerer",
    accent: "#ff5533",
    tagline: "Speaking fluent x86 assembly, cache lines, NUMA topologies, and kernel interrupts.",
    pipeline: "URB_SUBMIT ──▶ IRQ_HANDLER ──▶ DMA_RING_BUF ──▶ 232.5 MB/S",
    registerDump: [
      "RING_LEVEL    : Linux Kernel Driver + x86_64 ASM",
      "MEMORY_MODEL  : 64B Cache-Aligned · NUMA Node-Local",
      "DATA_STRUCTS  : Custom C Vector (300% > std::vector)",
      "OS_RESEARCH   : Ceazy x86 OS (Filesystem + Shell)"
    ],
    highlights: [
      "Production-grade multithreaded Linux USB driver with DMA & +25% CPU efficiency",
      "Custom C & x86 Assembly STL replacement with 4x AVX2 throughput boost",
      "NUMA-aware OpenMP scheduling keeping tensor tiles local per socket"
    ]
  },
  software: {
    id: "software",
    badge: "03 // SOFTWARE DEVELOPER",
    title: "Full-Stack Product & Distributed Builder",
    accent: "#7c5cff",
    tagline: "Turning systems rigor into resilient SaaS platforms, cryptographic protocols, and live products.",
    pipeline: "REACT_UI ──▶ DJANGO_REST ──▶ REDIS_PUBSUB ──▶ XGBOOST_ML",
    registerDump: [
      "FLAGSHIP_SAAS : B2S Platform (18,000+ LOC Production)",
      "IMPACT_METRIC : +35% Client Sales · +40% Net Profit",
      "CRYPTO_ENGINE : Offlet Dual-HMAC Offline Token Ledger",
      "CLOUD_DEPLOY  : Docker · Redis · WebSockets · Vercel"
    ],
    highlights: [
      "Founded B2S SaaS linking manufacturers & retailers with real-time ML analytics",
      "Designed dual-signature HMAC offline digital wallet with double-spend prevention",
      "Shipped Dockerized RAG microservices with OTP & CSRF hardening (-15% downtime)"
    ]
  }
};

export const SKILLS = [
  {
    name: "C++ (17/20)",
    category: "silicon",
    tag: "Core Language",
    proof: "15+ LLM architectures & KAI runtime kernels built from scratch",
    glyph: "C++"
  },
  {
    name: "C & x86 Assembly",
    category: "silicon",
    tag: "Bare Metal",
    proof: "300% faster custom vector over C++ STL + Ceazy x86 OS",
    glyph: "ASM"
  },
  {
    name: "AVX2 / AMX / SIMD",
    category: "silicon",
    tag: "Vector Intrinsics",
    proof: "Tiled GEMM kernels delivering +34 tok/s & 4x ICX speedup",
    glyph: "SIMD"
  },
  {
    name: "OpenMP & NUMA",
    category: "silicon",
    tag: "Parallel Compute",
    proof: "Dynamic scheduling, thread affinity & socket-local cache tiling",
    glyph: "NUMA"
  },
  {
    name: "Linux Kernel & DMA",
    category: "systems",
    tag: "OS Internals",
    proof: "Multithreaded USB driver sustaining 232.5 MB/s with IRQ handling",
    glyph: "KERN"
  },
  {
    name: "KAI & LLM Runtimes",
    category: "ai",
    tag: "AI Inference",
    proof: "Gemma, OpenELM, Qwen3 & Microsoft Phi in pure CPU C++",
    glyph: "KAI"
  },
  {
    name: "PyTorch & Scikit-Learn",
    category: "ai",
    tag: "ML Research",
    proof: "O(n log n) Hyperspace classifier — 99.4% acc & 50x faster vs SVM",
    glyph: "ML"
  },
  {
    name: "FAISS · RAG · Ollama",
    category: "ai",
    tag: "GenAI Systems",
    proof: "Mistral-7B university assistant & Gemini real-time voice agent",
    glyph: "RAG"
  },
  {
    name: "Python",
    category: "fullstack",
    tag: "Systems & AI Glue",
    proof: "C++/Python shared inference bindings, Django/Flask & ML pipelines",
    glyph: "PY"
  },
  {
    name: "Django & Flask APIs",
    category: "fullstack",
    tag: "Backend",
    proof: "18k+ LOC B2S SaaS backend & Offlet cryptographic transaction API",
    glyph: "API"
  },
  {
    name: "React · Redis · WS",
    category: "fullstack",
    tag: "Realtime Web",
    proof: "Live WebSocket chat, Redis caching & AI logistics dashboards",
    glyph: "WEB"
  },
  {
    name: "Docker · Git · CI/CD",
    category: "systems",
    tag: "DevOps & Cloud",
    proof: "IBM Certified DevOps · Containerized deployments & Vercel pipelines",
    glyph: "OPS"
  }
];

export const PROJECTS = [
  {
    id: "kai-inference",
    title: "CPU Inference Engine & Ternary ResNet",
    domain: "ai",
    domainLabel: "AI RUNTIME · C++ / SIMD",
    metric: "2x Faster Than ONNX · +34 tok/s",
    summary:
      "CPU-optimized C++ shared inference library with Python bindings, tiled GEMM kernels, AVX2/AMX intrinsics, and a 2-bit ternary quantized ResNet-50 engine beating ONNX Runtime by 2x.",
    tech: ["C++", "AVX2", "AMX", "OpenMP", "Tiled GEMM", "Python CTypes"],
    github: "https://github.com/DebasisX/inference_engine",
    secondaryLink: "https://github.com/DebasisX/fastest-ternary-resnet-inference",
    secondaryLabel: "Ternary ResNet Repo",
    architecture: [
      "64-byte aligned tensor arenas with explicit software prefetching (_mm_prefetch)",
      "Register-blocked micro-kernels utilizing AVX2 FMA & Intel AMX tile instructions",
      "2-bit ternary quantization packing weights to slash memory bandwidth bottlenecks",
      "Zero-copy C ABI bridge exposing bare-metal C++ execution directly to Python"
    ]
  },
  {
    id: "custom-stl",
    title: "High-Performance x86 SIMD Data Structures",
    domain: "systems",
    domainLabel: "BARE METAL · C / x86 ASM",
    metric: "300% Gain Over C++ STL · 4x AVX2",
    summary:
      "Header-first C & x86 Assembly data structures library featuring an AVX2-accelerated dynamic vector outperforming std::vector by 300%, alongside generic DFS, cycle detection, and Dijkstra graph engines.",
    tech: ["C", "x86 Assembly", "AVX2 Intrinsics", "Memory Alignment", "Graph Algorithms"],
    github: "https://github.com/DebasisX/My-C-STL",
    architecture: [
      "Geometric cache-line aligned allocator minimizing reallocations and page faults",
      "256-bit YMM register bulk copy, fill, and SIMD scan routines via x86 intrinsics",
      "Type-erased generic C macros & void-stride containers (#include \"vector.h\", \"graph.h\")",
      "Benchmarked 300% throughput gain vs GCC/MSVC std::vector & 4x speedup on vector ops"
    ]
  },
  {
    id: "linux-usb",
    title: "Multithreaded Linux Kernel USB Driver",
    domain: "systems",
    domainLabel: "KERNEL · C / DMA / IRQ",
    metric: "232.5 MB/s Sustained · +25% CPU Eff.",
    summary:
      "Production-grade Linux kernel USB device driver engineered with a lock-minimized multithreaded producer-consumer pipeline, hardware interrupt handling, and zero-copy DMA transfers.",
    tech: ["C", "Linux Kernel", "DMA Transfers", "Interrupts", "Multithreading"],
    github: "https://github.com/DebasisX",
    architecture: [
      "Asynchronous URB ring submission decoupling top-half IRQ handlers from worker threads",
      "Direct Memory Access (DMA) scatter-gather buffers bypassing redundant user-kernel copies",
      "Producer-consumer synchronization cutting CPU contention by 25% under saturation",
      "Sustained 232.5 MB/s deterministic bulk transfer throughput in stress benchmarks"
    ]
  },
  {
    id: "b2s-platform",
    title: "B2S — Brands to Stores SaaS Platform",
    domain: "fullstack",
    domainLabel: "FOUNDER · FULL-STACK + ML",
    metric: "18k+ LOC · +35% Sales · +40% Profit",
    summary:
      "End-to-end B2B logistics & commerce SaaS linking manufacturers and retailers with live inventory sync, Redis-backed WebSocket chat, and XGBoost/NLTK demand recommendation dashboards.",
    tech: ["Django REST", "React.js", "MongoDB", "Redis", "WebSockets", "XGBoost", "Vercel"],
    github: "https://github.com/DebasisX/b2s",
    live: "https://b2s-six.vercel.app",
    architecture: [
      "18,000+ lines of modular Django REST + React architecture deployed via Vercel CI/CD",
      "Django Channels + Redis low-latency pub/sub messaging & hot-query response caching",
      "XGBoost predictive demand forecasting + NLTK NLP recommendations driving +40% client profit",
      "Role-isolated multi-tenant inventory ledger connecting supply nodes in real time"
    ]
  },
  {
    id: "hyperspace-ml",
    title: "Hyperspace Classification Algorithm",
    domain: "ai",
    domainLabel: "ML RESEARCH · ALGORITHMS",
    metric: "99.4% Acc · 50x Faster Than SVM",
    summary:
      "Novel adaptive hierarchical classifier using O(n log n) dynamic feature-space partitioning—running 10% faster than k-NN at 99.4% accuracy and 50x faster at inference than SVMs on 50D datasets.",
    tech: ["Python", "NumPy", "Scikit-learn", "O(n log n) Partitioning", "Vectorization"],
    github: "https://github.com/DebasisX/ML-Model-for-Hyperspace-Classification",
    architecture: [
      "Dynamic hyper-rectangular bounding & hierarchical range trees in O(n log n) build complexity",
      "Eliminates O(n·d) brute-force distance sweeps required by classic k-Nearest Neighbors",
      "99.4% accuracy on benchmark sets (10% faster than k-NN) & 50x faster inference vs RBF-SVM",
      "Pure NumPy vectorized hyperplane evaluation for cache-friendly batch predictions"
    ]
  },
  {
    id: "offlet",
    title: "Offlet — Cryptographic Offline Wallet",
    domain: "fullstack",
    domainLabel: "CRYPTOGRAPHY · FINTECH",
    metric: "Dual-HMAC Offline P2P Ledger",
    summary:
      "Offline-first digital transaction protocol converting balances into tamper-proof dual-signature HMAC tokens transferable over QR codes with receiver binding, expiry, and double-spend prevention.",
    tech: ["Python", "Flask", "HMAC-SHA256", "QR Protocol", "Encrypted Storage"],
    github: "https://github.com/DebasisX/offlet",
    architecture: [
      "Dual-signature HMAC token minting binding sender nonce, receiver ID, and TTL window",
      "Air-gapped peer-to-peer QR payload exchange with encrypted local device storage",
      "Deterministic monotonic counter & online reconciliation ledger preventing replay/double-spend",
      "Designed for zero-connectivity zones with atomic state sync upon network restoration"
    ]
  },
  {
    id: "kira-rag",
    title: "KIRA — KIIT Intelligent RAG Assistant",
    domain: "ai",
    domainLabel: "GEN-AI · RAG / DOCKER",
    metric: "Mistral-7B + FAISS · -15% Downtime",
    summary:
      "24/7 university academic and administrative RAG assistant powered by FAISS dense vector retrieval and local Mistral-7B via Ollama, hardened with OTP auth, CSRF protection, and Docker.",
    tech: ["Flask", "Mistral-7B", "Ollama", "FAISS", "MongoDB", "Docker"],
    github: "https://github.com/DebasisX/KIRA-KIIT",
    architecture: [
      "Sub-second semantic chunk retrieval over institutional knowledge bases via FAISS indexes",
      "Local quantized Mistral-7B inference through Ollama eliminating external API data leakage",
      "Session security hardened with email OTP verification and strict CSRF token middleware",
      "Automated edge-case regression suite & Dockerized service cutting downtime by 15%"
    ]
  },
  {
    id: "ceazy-os",
    title: "Ceazy x86 OS & ResLan Compiler DSL",
    domain: "systems",
    domainLabel: "OS & COMPILERS · ASM / PY",
    metric: "Custom Bootloader · FS · DSL",
    summary:
      "Low-level operating system experiment in x86 Assembly featuring a custom terminal and filesystem, paired with ResLan—a domain-specific language compiling declarative source into pixel-exact PDFs.",
    tech: ["x86 Assembly", "C", "Bootloader", "File System", "DSL Parser"],
    github: "https://github.com/DebasisX/Ceazy",
    secondaryLink: "https://github.com/DebasisX/ResLan",
    secondaryLabel: "ResLan DSL Repo",
    architecture: [
      "Real-to-protected mode x86 Assembly bootstrap with BIOS/VGA text-mode interactive shell",
      "Lightweight block table & directory entry primitives for bare-metal file persistence",
      "ResLan lexer + layout AST compiler giving deterministic typographic control over PDF output"
    ]
  },
  {
    id: "debx-voice",
    title: "DebX Voice AI & DecisionHub",
    domain: "ai",
    domainLabel: "MULTIMODAL AI · WEB TOOLS",
    metric: "Real-Time Speech LLM + Rule Engine",
    summary:
      "Low-latency bidirectional voice interface enabling natural spoken conversations with Gemini (speech-in, speech-out + text), alongside DecisionHub—a live financial rule-builder on Vercel.",
    tech: ["Python", "Gemini API", "Speech I/O", "JavaScript", "Vercel"],
    github: "https://github.com/DebasisX/DebX",
    live: "https://decision-hub.vercel.app",
    architecture: [
      "Streaming audio capture -> speech recognition -> LLM context -> synthesized voice loop",
      "Hybrid voice + text transcript fallback designed for hands-free developer workflows",
      "DecisionHub live web engine allowing analysts to compose dynamic rate-evaluation rules"
    ]
  }
];

export const TIMELINE = [
  {
    year: "AUG 2025 — PRESENT",
    shortYear: "2025+",
    role: "C++ Developer (AI Runtime Optimization)",
    org: "Ziroh Labs · Kompact AI",
    location: "Bangalore, India",
    type: "AI RUNTIME",
    points: [
      "Engineered AVX2, AMX & SIMD GEMM kernels with Intel intrinsics inside the KAI runtime, boosting LLM inference by +34 tokens/sec.",
      "Implemented 15+ AI model architectures from scratch in CPU-optimized C++ (Google Gemma, Apple OpenELM, Qwen3, Microsoft Phi).",
      "Achieved a 4x performance boost on Intel ICX via cache-line alignment, software prefetching, loop unrolling & register blocking.",
      "Architected NUMA-aware OpenMP parallelization and co-designed the KAI runtime interface with IIT researchers."
    ]
  },
  {
    year: "MAY 2025 — JUL 2026",
    shortYear: "2025",
    role: "Founder & Full-Stack Developer",
    org: "B2S Platform (Brands to Stores)",
    location: "Kolkata, India",
    type: "FOUNDER / SAAS",
    points: [
      "Architected an 18,000+ LOC production SaaS linking manufacturers and retailers with live inventory & Vercel CI/CD.",
      "Built Redis caching, WebSocket chat & XGBoost/NLTK ML analytics—lifting client sales by 35% and profits by 40%."
    ]
  },
  {
    year: "MAR 2025 — PRESENT",
    shortYear: "2025",
    role: "Development Team Lead",
    org: "UiPath Community KIIT",
    location: "Bhubaneswar, India",
    type: "LEADERSHIP",
    points: [
      "Spearheading AI automation engineering builds, technical workshops, and national hackathon squads across KIIT."
    ]
  },
  {
    year: "MAY 2024 — JUL 2024",
    shortYear: "2024",
    role: "Open-Source Contributor (Level 3)",
    org: "GirlScript Summer of Code (GSSoC)",
    location: "Remote",
    type: "OPEN SOURCE",
    points: [
      "Delivered high-complexity Level-3 backend/systems pull requests and containerized multi-service apps using Docker."
    ]
  },
  {
    year: "APR 2023 — OCT 2023",
    shortYear: "2023",
    role: "Community Manager",
    org: "Code Social",
    location: "Remote",
    type: "COMMUNITY",
    points: [
      "Mentored 5,000+ early-career developers and orchestrated technical sprints, growing active participation by 15%."
    ]
  },
  {
    year: "AUG 2022 — SEP 2026",
    shortYear: "2022–26",
    role: "B.Tech in Computer Science & Engineering",
    org: "Kalinga Institute of Industrial Technology (KIIT)",
    location: "Bhubaneswar, Odisha",
    type: "EDUCATION",
    points: [
      "CGPA: 8.38 / 10.0 · AIR 1644 (Top 1.6% among 100,000+ entrance applicants). Deep focus on OS kernels, compilers, algorithms & ML."
    ]
  }
];

export const GEMM_MODES = {
  scalar: {
    id: "scalar",
    label: "01. Naive Scalar C++ (-O2)",
    tokPerSec: 12.4,
    speedup: "1.0x Baseline",
    cacheHit: "41.2% L1D",
    simdWidth: "64-bit Scalar",
    numaTraffic: "High Cross-Node",
    color: "#64748b",
    stepDelay: 95,
    modeType: "scalar",
    code: `// Naive triple-loop GEMM: cache thrashing on B[k][j]
for (int i = 0; i < M; ++i)
  for (int j = 0; j < N; ++j)
    for (int k = 0; k < K; ++k)
      C[i * N + j] += A[i * K + k] * B[k * N + j];`
  },
  openmp: {
    id: "openmp",
    label: "02. Cache-Tiled + OpenMP NUMA",
    tokPerSec: 29.8,
    speedup: "2.4x Speedup",
    cacheHit: "86.7% L1D/L2",
    simdWidth: "128/256-bit Auto",
    numaTraffic: "Socket-Pinned",
    color: "#ff5533",
    stepDelay: 52,
    modeType: "tiled",
    code: `// NUMA-pinned OpenMP + L1/L2 cache-blocked micro-tiles
#pragma omp parallel for schedule(dynamic) proc_bind(close)
for (int i0 = 0; i0 < M; i0 += BM)
  for (int k0 = 0; k0 < K; k0 += BK)
    for (int j0 = 0; j0 < N; j0 += BN)
      micro_tile_kernel(&A[i0*K+k0], &B[k0*N+j0], &C[i0*N+j0]);`
  },
  kai_amx: {
    id: "kai_amx",
    label: "03. KAI Runtime: AVX2 + AMX + ICX",
    tokPerSec: 46.8,
    speedup: "4.0x ICX (+34.4 tok/s)",
    cacheHit: "98.4% L1D Hit",
    simdWidth: "512b / AMX Tile",
    numaTraffic: "Zero Cross-Socket",
    color: "#00f0ff",
    stepDelay: 22,
    modeType: "amx",
    code: `// Hand-tuned AVX2/AMX register blocking + L1 prefetch (KAI)
_mm_prefetch((const char*)&A[idx + 64], _MM_HINT_T0);
__m256 va = _mm256_load_ps(&A_aligned[k]);      // 64B aligned
__m256 vb = _mm256_broadcast_ss(&B_packed[k]);
vc0 = _mm256_fmadd_ps(va, vb, vc0);             // +34+ tok/sec`
  }
};

export const ACHIEVEMENTS = [
  {
    metric: "AIR 650",
    badge: "TOP 0.3%",
    title: "CodeKaze 2024",
    detail: "Ranked 650th All-India out of 200,000+ engineers in India's flagship coding championship."
  },
  {
    metric: "3RD PLACE",
    badge: "PODIUM",
    title: "Hack-a-Bot 2024",
    detail: "Built an AI-powered Resume Ranker in UiPath Studio using precision-recall metric optimization."
  },
  {
    metric: "#2330",
    badge: "GLOBAL",
    title: "LeetCode Contests",
    detail: "Global Rank #2330 (Weekly) & #3668 (Bi-Weekly) — handle: IncinerateX."
  },
  {
    metric: "AIR 1644",
    badge: "TOP 1.6%",
    title: "KIITEE Entrance",
    detail: "Top 1.6% nationwide among 100,000+ candidates entering B.Tech CSE at KIIT."
  }
];

export const CERTIFICATIONS = [
  {
    issuer: "HARVARD UNIVERSITY",
    code: "CS50x",
    name: "Introduction to Computer Science",
    score: "100% Score · 20 Projects Completed"
  },
  {
    issuer: "HARVARD UNIVERSITY",
    code: "CS50AI",
    name: "Introduction to Artificial Intelligence with Python",
    score: "92.5% Score · 10 AI Projects Completed"
  },
  {
    issuer: "IBM",
    code: "DEVOPS PRO",
    name: "IBM DevOps & Software Engineering Professional Certificate",
    score: "Containers · CI/CD · Microservices · Linux"
  }
];
