/**
 * Debasis Sikdar — Monograph Ledger Portfolio Data
 * Single source of truth for identity, flagship research & systems dossiers,
 * complete artifact index, experience ledger, technical capabilities, and credentials.
 */

export const PROFILE = {
  name: "Debasis Sikdar",
  handle: "DebasisX",
  edition: "EDITION 2026",
  headerSubtitle: "CS Engineer · C++ & AI Runtime",
  headlineRole: "CS Engineer, C++ AI Runtime Architect, & a Scientific Polymath.",
  role: "C++ Performance Engineer (AI Runtime)",
  company: "Ziroh Labs · Kompact AI",
  education: "B.Tech CSE · KIIT University (2022–2026) · CGPA 8.38/10",
  location: "Bangalore & Kolkata, India",
  email: "debasis.sikder123@gmail.com",
  portrait: "./assets/portrait-whiteboard.jpg",
  portraitAlt:
    "Debasis Sikdar writing ancestral reconstruction and credal lower envelope derivations on a whiteboard",
  portraitCaption: "FIG. 1 — CREDAL LOWER ENVELOPE & JC69 MLE DERIVATIONS",
  bio:
    "I engineer deterministic, hardware-profiled C++23 inference runtimes and study formal probabilistic inference. My work spans heterogeneous CPU + GPU + NPU execution, hand-tuned AVX2/AMX GEMM kernels inside Ziroh Labs' KAI runtime, and provable error bounds in ancestral sequence reconstruction.",
  counterFieldLines: [
    "C++23 / SIMD / CUDA",
    "HETERO. AI RUNTIME",
    "PROBABILITY & TREES",
    "LINUX KERNEL / DMA"
  ],
  resumeUrl: "./resume.html",
  links: {
    github: "https://github.com/DebasisX",
    linkedin: "https://www.linkedin.com/in/debasis-sikdar-4a197b25a/",
    leetcode: "https://leetcode.com/u/IncinerateX",
    linktree: "https://linktr.ee/debasisx"
  }
};

export const SPECIALTIES = [
  {
    index: "[01] HETEROGENEOUS AI RUNTIMES",
    title: "Modern C++23 & Silicon Kernels",
    body:
      "Profile-guided CPU + GPU + NPU execution, AVX2/AVX-512/VNNI/AMX micro-kernels, CUDA/Vulkan/Hexagon backends, and cache-blocked GEMM built for reproducible throughput."
  },
  {
    index: "[02] SCIENTIFIC & STATISTICAL INQUIRY",
    title: "Ancestral Reconstruction & Bounds",
    body:
      "Exact tree reconstruction solvers, sharp pointwise posterior error floors, safeguarded JC69 maximum-likelihood calibration, and finite-sample selective risk guarantees."
  }
];

export const EMPIRICAL_RIGOR = [
  { value: "207/207", label: "DREX VS LLAMA.CPP (i7 + Xe)" },
  { value: "45/45", label: "DREX VS VLLM 0.19 (A100)" },
  { value: "0.744 pp", label: "JC69 DEEP-DRIFT ECE" },
  { value: "2.921%", label: "SHARP DEPTH-6 TREE FLOOR" }
];

export const FLAGSHIP_DOSSIERS = [
  {
    id: "drex-ai",
    code: "[F-01] FLAGSHIP SYSTEMS · C++23",
    title: "dreX_AI — Profile-Guided Heterogeneous Inference Engine",
    subtitle:
      "Zero-dependency C++23 runtime executing LLMs, VLMs, and flow-matching diffusion across CPU + GPU + NPU simultaneously.",
    summary:
      "Measures the target silicon first via drex_probe (real GFLOP/s, DRAM/VRAM bandwidth, launch latency, bus contention) and compiles winning tile geometry and roofline policies directly into the binary. Per-model auto-tuning runs inside a 10 s budget with paired token-identical verification; a capacity-tiered planner cascades layers GPU -> NPU -> CPU and re-balances online under thermal throttling.",
    pipeline:
      "profiler (drex_probe v7) -> tuner (<=10s verified) -> planner (GPU/NPU/CPU splits) -> models (LLM/VLM/DiT) -> kernels -> paged KV / C ABI",
    repoUrl: "https://github.com/DebasisX/dreX_AI",
    secondaryUrl: "https://github.com/DebasisX/dreX_AI/tree/main/benchmarks",
    secondaryLabel: "Benchmark Reports",
    tableHead: ["Campaign (Dec 2026)", "Hardware / Baseline", "Outcome"],
    tableRows: [
      ["i7-1165G7 + Iris Xe (all modes)", "vs llama.cpp b13333 · 1–8 clients", "207 / 207 ahead (up to 2.32x)"],
      ["NVIDIA A100-SXM4-80GB", "vs vLLM 0.19.1 · 3 models", "45 / 45 ahead (1.55–1.70x tg128)"],
      ["i7-13700HX + RTX 5050 Laptop", "vs llama.cpp CUDA · 99 cases", "88 ahead, 11 ties, 0 losses"],
      ["Snapdragon 8s Gen 4 (Android)", "CPU + Adreno 825 + Hexagon NPU", "48 / 59 ahead (6,438 tok/s pp512)"]
    ],
    tags: [
      "C++23",
      "AVX-512 / AMX / VNNI / NEON",
      "CUDA / Vulkan / ROCm / Metal",
      "Hexagon HTP / DirectML",
      "PagedAttention",
      "Qwen 3.8 / DeepSeek MLA / DiT"
    ]
  },
  {
    id: "bio-com-research",
    code: "[F-02] FLAGSHIP RESEARCH · THEORY & C++17",
    title: "bio-com-research — Ancestral Reconstruction from Related Copies",
    subtitle:
      "Exact limits, 8-group compressed phylogenetic inference, JC69 maximum likelihood, and calibrated selective prediction.",
    summary:
      "Investigates how accurately a hidden four-symbol string can be recovered from correlated, imperfect copies when ancestry is unknown and an online estimator retains only eight compressed groups. Combines C++17 exact reconstruction solvers and closed-form complete-tree error lower bounds with safeguarded Newton JC69 distance estimation, martingale-calibrated selective abstention, hybrid-tree root audits, and (3,6) LDPC storage checkpoints.",
    pipeline:
      "V1/V2 Exact Solvers (679,652 checks) -> Pointwise Tree Bound -> 8-Group Sketch + JC69 MLE -> Betting Calibration & Hoeffding Router -> Audit",
    repoUrl: "https://github.com/DebasisX/bio-com-research",
    secondaryUrl: "https://github.com/DebasisX/bio-com-research/blob/main/REPORT.pdf",
    secondaryLabel: "Report PDF",
    tableHead: ["Stage / Study", "Experimental Scope", "Verified Result"],
    tableRows: [
      ["Complete-tree posterior limit", "Binary tree, p = 0.21, depth 6 -> inf", "2.92058% floor (2.92097% limit)"],
      ["8-group compressed streaming", "95/100 founder skew (1,317 sites)", "28.63% miss vs 100% majority vote"],
      ["JC69 MLE distance kernel", "128 paired deep-drift streams", "ECE 6.654 pp -> 0.744 pp"],
      ["Calibrated mixed-stream policy", "4,096 held-out streams (5% target)", "50.9% cov · 1.076% all / 4.948% deep"],
      ["Quota cap & LDPC checkpoints", "980/18 replay · 256 bit-flip cycles", "0.205% overall err · 1.403% vs 36.17%"]
    ],
    tags: [
      "C++17",
      "Python / SciPy",
      "JC69 MLE (Newton)",
      "Selective Inference",
      "Hoeffding / Martingales",
      "LDPC (3,6) Codes"
    ]
  }
];

export const PROJECTS = [
  {
    id: "drex-ai",
    code: "[01] AI RUNTIME · C++23",
    title: "dreX_AI: Heterogeneous CPU + GPU + NPU Engine",
    category: "systems",
    categories: ["systems", "ai"],
    badge: "C++23 · HETERO",
    metric: "207/207 VS LLAMA.CPP · 45/45 VS VLLM",
    summary:
      "Zero-dependency C++23 inference engine for LLMs, VLMs, and flow-matching diffusion that profiles exact silicon first, auto-tunes verified plans per model, and runs CPU, GPU, and NPU concurrently.",
    actionLabel: "Inspect Dossier",
    github: "https://github.com/DebasisX/dreX_AI",
    secondaryLink: "https://github.com/DebasisX/dreX_AI/tree/main/benchmarks",
    secondaryLabel: "Benchmark Reports",
    tech: ["C++23", "AVX-512 / AMX / VNNI", "CUDA / Vulkan / Metal", "Hexagon HTP / OpenVINO", "PagedAttention", "C ABI & Python SDK"],
    architecture: [
      "drex_probe hardware profiler emits schema v7 drex_hw_profile.json (real GFLOP/s, DRAM/VRAM bandwidth, launch latency, bus contention) compiled directly into hot paths via CMake.",
      "Per-model auto-tuner evaluates placement and kernel strategies inside a 10 s budget, promoting plans only after paired token-identical speedups.",
      "Capacity-tiered heterogeneous planner cascades layers GPU -> NPU -> CPU, shards prefill across devices, and re-balances online when a device thermally throttles.",
      "Supports Qwen 2–3.8 (incl. Hybrid Gated DeltaNet & MoE), Qwen2/2.5-VL, Llama 3–4, Gemma 1–3, DeepSeek-V2/V3/R1 (MLA), Phi-3/4, Mistral/Mixtral, and Qwen-Image-2.1 DiT.",
      "Zero-copy mmap GGUF (Q2_K–F32, IQ2–IQ4) & Safetensors (FP8, AWQ, GPTQ, MXFP4), online VNNI weight packing, BF16/INT8/FP8/Q4_0 KV cache, OpenAI-compatible drex_serve, and Android APK."
    ],
    metrics: [
      { label: "i7-1165G7 vs llama.cpp", value: "207 / 207 wins" },
      { label: "A100-80GB vs vLLM", value: "45 / 45 (1.70x)" },
      { label: "RTX 5050 Laptop", value: "88W · 11T · 0L" },
      { label: "Snapdragon Hexagon", value: "6,438 tok/s pp512" }
    ]
  },
  {
    id: "bio-com-research",
    code: "[02] RESEARCH · C++17 & THEORY",
    title: "bio-com-research: Ancestral Reconstruction Bounds",
    category: "research",
    categories: ["research"],
    badge: "RESEARCH · C++17",
    metric: "2.921% FLOOR · ECE 6.65 -> 0.74 PP",
    summary:
      "Formal theoretical and empirical monograph on recovering a hidden 4-symbol string from correlated copies under an 8-group memory cap, establishing sharp pointwise error floors and calibrated selective risk bounds.",
    actionLabel: "View Derivation",
    github: "https://github.com/DebasisX/bio-com-research",
    secondaryLink: "https://github.com/DebasisX/bio-com-research/blob/main/REPORT.pdf",
    secondaryLabel: "Read Report PDF",
    tech: ["C++17", "Python 3.12", "JC69 Maximum Likelihood", "Betting Martingales", "Hoeffding Routing", "LDPC (3,6)"],
    architecture: [
      "Deterministic V1 O(nm) independent-column solver and V2 tree-budget dynamic programming + iterative deepening solver validated across 679,652 exact checks (198,384 enumerated labeled tree patterns).",
      "Proved sharp pointwise posterior error lower bound on complete trees: at depth 6 (p = 0.21), even unanimous leaves suffer >= 2.92058% conditional error (limit 2.92097%), ruling out 1% error at any positive coverage.",
      "Compressed 8-group streaming estimator cut misses on founder-divergent sites from 100% (majority vote, 1,317/1,317) to 28.63% under 95/100 founder skew.",
      "Safeguarded Newton JC69 likelihood distance kernel (max error 4.663e-15 vs Brent) reduced deep-drift Expected Calibration Error from 6.654 pp to 0.744 pp across 128 paired streams.",
      "Independently calibrated betting-martingale quotas with 64-column Hoeffding router (d_p <= 1.33e-9) achieved 50.9% coverage at 1.076% overall and 4.948% deep error; 980/18 cap cut overall error to 0.205%. Regular (3,6) LDPC checkpoints reduced noisy-storage errors from 36.168% to 1.403%."
    ],
    metrics: [
      { label: "Exact Checks", value: "679,652" },
      { label: "Deep-Drift ECE", value: "6.654 -> 0.744 pp" },
      { label: "Depth-6 Error Floor", value: "2.92058%" },
      { label: "Audited Quota Cap", value: "0.205% err @ 49.9%" }
    ]
  },
  {
    id: "kai-inference",
    code: "[03] AI RUNTIME · SIMD / GEMM",
    title: "CPU Inference Engine & 2-Bit Ternary ResNet-50",
    category: "ai",
    categories: ["systems", "ai"],
    badge: "C++ · AVX2 / AMX",
    metric: "2.0x FASTER THAN ONNX · +34 TOK/S",
    summary:
      "CPU-optimized C++ shared inference library with Python bindings, tiled GEMM micro-kernels using AVX2/AMX intrinsics, and a 2-bit ternary quantized ResNet-50 engine outperforming ONNX Runtime by 2x.",
    actionLabel: "Inspect Specs",
    github: "https://github.com/DebasisX/inference_engine",
    secondaryLink: "https://github.com/DebasisX/fastest-ternary-resnet-inference",
    secondaryLabel: "Ternary ResNet Repo",
    tech: ["C++17/20", "AVX2", "Intel AMX", "OpenMP", "Tiled GEMM", "Python CTypes"],
    architecture: [
      "64-byte aligned tensor arenas with explicit software prefetching (_mm_prefetch) and cache-blocked tiling.",
      "Register-blocked micro-kernels utilizing AVX2 FMA and Intel AMX tile instructions (+34 tok/s gain in KAI).",
      "2-bit ternary weight packing slashes DRAM bandwidth bottlenecks, doubling ResNet-50 throughput over ONNX Runtime.",
      "Zero-copy C ABI bridge exposing bare-metal C++ execution directly to Python workloads."
    ],
    metrics: [
      { label: "Ternary ResNet-50", value: "2.0x vs ONNX" },
      { label: "KAI GEMM Gain", value: "+34+ tok/s" },
      { label: "ICX Compiler Lift", value: "4.0x speedup" },
      { label: "Weight Precision", value: "2-bit Ternary" }
    ]
  },
  {
    id: "custom-stl",
    code: "[04] BARE METAL · C & x86 ASM",
    title: "My-C-STL: x86 SIMD Data Structures",
    category: "systems",
    categories: ["systems"],
    badge: "C · x86 ASM",
    metric: "300% > STD::VECTOR · 4x AVX2",
    summary:
      "Header-first C and x86 Assembly container library featuring an AVX2-accelerated dynamic vector outperforming C++ std::vector by 300%, paired with generic DFS, cycle detection, and Dijkstra graph engines.",
    actionLabel: "Inspect Specs",
    github: "https://github.com/DebasisX/My-C-STL",
    tech: ["C", "x86 Assembly", "AVX2 Intrinsics", "64B Alignment", "Graph Algorithms"],
    architecture: [
      "Cache-line aligned geometric allocator minimizing reallocations and TLB misses.",
      "256-bit YMM register bulk copy, fill, and vectorized scan routines implemented directly with x86 intrinsics.",
      "Zero-overhead header-only generic C macros (#include \"vector.h\", \"ll.h\", \"graph.h\").",
      "Benchmarked at 300% throughput gain over standard C++ std::vector with 4x speedup on SIMD vector ops."
    ],
    metrics: [
      { label: "vs std::vector", value: "300% faster" },
      { label: "AVX2 Vector Ops", value: "4.0x boost" },
      { label: "Register Width", value: "256-bit YMM" },
      { label: "Integration", value: "Header-only C" }
    ]
  },
  {
    id: "linux-usb",
    code: "[05] KERNEL · C / DMA / IRQ",
    title: "Multithreaded Linux Kernel USB DMA Driver",
    category: "systems",
    categories: ["systems"],
    badge: "LINUX KERNEL",
    metric: "232.5 MB/S SUSTAINED · +25% CPU EFF.",
    summary:
      "Production-grade Linux kernel USB device driver built around a lock-minimized multithreaded producer-consumer ring, top-half hardware interrupt handling, and zero-copy scatter-gather DMA transfers.",
    actionLabel: "Inspect Specs",
    github: "https://github.com/DebasisX",
    tech: ["C", "Linux Kernel", "Scatter-Gather DMA", "IRQ Handling", "Multithreading"],
    architecture: [
      "Asynchronous URB ring submission decoupling top-half IRQ handlers from bottom-half worker threads.",
      "Zero-copy scatter-gather DMA buffers bypassing redundant user-kernel memory copies.",
      "Contention-minimized producer-consumer synchronization improving CPU utilization by 25% under saturation.",
      "Sustained 232.5 MB/s deterministic bulk throughput in high-load stress benchmarks."
    ],
    metrics: [
      { label: "Bulk Throughput", value: "232.5 MB/s" },
      { label: "CPU Utilization", value: "+25% efficiency" },
      { label: "Transfer Path", value: "Zero-copy DMA" },
      { label: "Execution Ring", value: "Linux Kernel" }
    ]
  },
  {
    id: "hyperspace-ml",
    code: "[06] ML RESEARCH · ALGORITHMS",
    title: "Hyperspace O(n log n) Classification Model",
    category: "research",
    categories: ["research", "ai"],
    badge: "ALGORITHMS · ML",
    metric: "99.4% ACC · 50x FASTER THAN SVM",
    summary:
      "Adaptive hierarchical classifier using O(n log n) dynamic feature-space partitioning—running 10% faster than k-NN at 99.4% accuracy and 50x faster at inference than RBF-SVMs on 50-dimensional datasets.",
    actionLabel: "View Derivation",
    github: "https://github.com/DebasisX/ML-Model-for-Hyperspace-Classification",
    tech: ["Python", "NumPy", "Scikit-learn", "O(n log n) Partitioning", "Vectorization"],
    architecture: [
      "Dynamic hyper-rectangular bounding and hierarchical range trees constructed in O(n log n) time.",
      "Replaces O(n*d) brute-force distance sweeps of classic k-Nearest Neighbors with localized cell lookups.",
      "99.4% accuracy on standard benchmarks (10% faster than k-NN) and 71.6% accuracy on 50D datasets at 50x SVM inference speed.",
      "Pure NumPy vectorized hyperplane evaluation for cache-friendly batch predictions."
    ],
    metrics: [
      { label: "Benchmark Accuracy", value: "99.4%" },
      { label: "vs RBF-SVM (50D)", value: "50x faster" },
      { label: "vs k-NN Speed", value: "+10% faster" },
      { label: "Build Complexity", value: "O(n log n)" }
    ]
  },
  {
    id: "b2s-platform",
    code: "[07] FULL-STACK & ML · FOUNDER",
    title: "B2S — Brands to Stores SaaS Platform",
    category: "fullstack",
    categories: ["fullstack", "ai"],
    badge: "SAAS · 18K LOC",
    metric: "+35% CLIENT SALES · +40% PROFIT",
    summary:
      "End-to-end B2B logistics and commerce platform linking manufacturers and retailers with live inventory sync, Redis-backed Django Channels WebSocket chat, and XGBoost/NLTK demand recommendation analytics.",
    actionLabel: "Inspect Specs",
    github: "https://github.com/DebasisX/b2s",
    live: "https://b2s-six.vercel.app",
    tech: ["Django REST", "React.js", "MongoDB", "Redis", "WebSockets", "XGBoost / NLTK"],
    architecture: [
      "18,000+ lines of modular Django REST + React architecture deployed with Vercel CI/CD.",
      "Django Channels + Redis low-latency pub/sub messaging and hot-query cache tier.",
      "XGBoost demand forecasting and NLTK NLP recommendations lifting client sales by 35% and profits by 40%.",
      "Multi-tenant inventory ledger synchronizing supply nodes in real time."
    ],
    metrics: [
      { label: "Codebase Scale", value: "18,000+ LOC" },
      { label: "Client Sales Lift", value: "+35%" },
      { label: "Client Profit Lift", value: "+40%" },
      { label: "Realtime Bus", value: "Redis + WS" }
    ]
  },
  {
    id: "offlet",
    code: "[08] CRYPTOGRAPHY · PROTOCOL",
    title: "Offlet — Offline Dual-HMAC Digital Wallet",
    category: "fullstack",
    categories: ["fullstack", "systems"],
    badge: "CRYPTO · P2P",
    metric: "DUAL-HMAC OFFLINE QR LEDGER",
    summary:
      "Offline-first transaction protocol converting balances into tamper-evident dual-signature HMAC tokens exchanged over QR codes with receiver binding, TTL expiry, and deterministic double-spend prevention.",
    actionLabel: "Inspect Specs",
    github: "https://github.com/DebasisX/offlet",
    tech: ["Python", "Flask", "HMAC-SHA256", "QR Protocol", "Encrypted Local Store"],
    architecture: [
      "Dual-signature HMAC token minting binding sender nonce, receiver identity, and expiry window.",
      "Air-gapped peer-to-peer QR payload transfer backed by encrypted on-device storage.",
      "Monotonic counters and atomic online reconciliation ledger preventing replay and double-spend.",
      "Designed for zero-connectivity environments with deterministic synchronization on reconnect."
    ],
    metrics: [
      { label: "Signature Scheme", value: "Dual HMAC-SHA256" },
      { label: "Transport Layer", value: "Air-gapped QR" },
      { label: "Replay Defense", value: "Monotonic Nonce" },
      { label: "Connectivity", value: "Offline-first" }
    ]
  },
  {
    id: "kira-rag",
    code: "[09] GEN-AI · RAG & SECURITY",
    title: "KIRA — KIIT Local RAG Assistant",
    category: "ai",
    categories: ["ai", "fullstack"],
    badge: "MISTRAL-7B · FAISS",
    metric: "LOCAL RAG · -15% DOWNTIME",
    summary:
      "24/7 academic and administrative RAG assistant backed by FAISS dense vector indexing and local Mistral-7B inference via Ollama, hardened with email OTP verification, CSRF middleware, and Docker.",
    actionLabel: "Inspect Specs",
    github: "https://github.com/DebasisX/KIRA-KIIT",
    tech: ["Flask", "Mistral-7B", "Ollama", "FAISS", "MongoDB", "Docker"],
    architecture: [
      "Sub-second semantic chunk retrieval across institutional knowledge corpora via FAISS indexes.",
      "Local quantized Mistral-7B execution through Ollama avoiding external API data leakage.",
      "Hardened session layer with email OTP verification and strict CSRF protection.",
      "Automated edge-case regression suite and Docker containerization reducing service downtime by 15%."
    ],
    metrics: [
      { label: "Downtime Delta", value: "-15%" },
      { label: "Model Backend", value: "Mistral-7B Local" },
      { label: "Vector Index", value: "FAISS Dense" },
      { label: "Deployment", value: "Dockerized" }
    ]
  },
  {
    id: "reslan",
    code: "[10] DEVELOPER TOOL · JSON -> PDF",
    title: "ResLan — JSON-to-ATS Resume Generator",
    category: "fullstack",
    categories: ["fullstack"],
    badge: "PYTHON · REPORTLAB · C",
    metric: "JSON SCHEMA -> ATS-FRIENDLY PDF",
    summary:
      "Declarative JSON-based resume specification and CLI generator that compiles structured resume schemas into clean, ATS-compliant PDFs with automatic pagination, text wrapping, and dynamic hyperlink detection.",
    actionLabel: "Inspect Specs",
    github: "https://github.com/DebasisX/ResLan",
    tech: ["Python", "ReportLab", "JSON Schema", "C CLI Wrapper", "argparse", "textwrap"],
    architecture: [
      "Structured JSON schema supporting contact info, auto-hyperlinked http/https social URLs, summary, skills, work experience, education, projects, achievements, certifications, and languages.",
      "Programmatic ReportLab canvas layout engine with vertical space checking (check_space) for automatic multi-page overflow, centered string-width header alignment, clickable PDF linkURL regions, and textwrap bullet formatting.",
      "Lightweight C CLI wrapper (run.c -> reslan) invoking the Python ReportLab generator via `reslan <input.json> <output_base>` with exit-code propagation."
    ],
    metrics: [
      { label: "Input Format", value: "JSON Schema" },
      { label: "Output Engine", value: "ReportLab PDF" },
      { label: "CLI Entrypoint", value: "C Wrapper (run.c)" },
      { label: "URL Handling", value: "Auto Hyperlinks" }
    ]
  }
];

export const EXPERIENCE = [
  {
    period: "AUG 2025 — PRESENT",
    tag: "AI RUNTIME",
    role: "C++ Developer (AI Runtime Optimization)",
    org: "Ziroh Labs · Kompact AI",
    location: "Bangalore, India",
    points: [
      "Engineered hand-tuned AVX2, AMX, and SIMD GEMM kernels with Intel intrinsics inside the KAI runtime, increasing LLM inference throughput by +34 tokens/sec.",
      "Implemented 15+ AI model architectures from scratch in CPU-optimized C++ (Google Gemma, Apple OpenELM, Qwen3, Microsoft Phi).",
      "Applied 64-byte alignment, software prefetching, loop unrolling, and register blocking for a 4.0x boost under the Intel ICX compiler.",
      "Designed NUMA-aware OpenMP parallelization and co-designed the KAI runtime interface alongside IIT researchers."
    ]
  },
  {
    period: "MAY 2025 — JUL 2026",
    tag: "FOUNDER / SAAS",
    role: "Founder & Full-Stack Developer",
    org: "B2S Platform (Brands to Stores)",
    location: "Kolkata, India",
    points: [
      "Architected an 18,000+ LOC production SaaS linking manufacturers and retailers with live inventory sync and Vercel CI/CD.",
      "Built Redis caching, WebSocket chat, and an XGBoost/NLTK analytics dashboard—lifting client sales by 35% and profits by 40%."
    ]
  },
  {
    period: "MAR 2025 — PRESENT",
    tag: "LEADERSHIP",
    role: "Development Team Lead",
    org: "UiPath Community KIIT",
    location: "Bhubaneswar, India",
    points: [
      "Leading engineering builds, AI automation initiatives, technical workshops, and national hackathon squads across KIIT."
    ]
  },
  {
    period: "MAY 2024 — JUL 2024",
    tag: "OPEN SOURCE",
    role: "Open-Source Contributor (Level 3)",
    org: "GirlScript Summer of Code (GSSoC)",
    location: "Remote",
    points: [
      "Delivered Level-3 backend and systems pull requests and containerized multi-service applications with Docker."
    ]
  },
  {
    period: "APR 2023 — OCT 2023",
    tag: "COMMUNITY",
    role: "Community Manager",
    org: "Code Social",
    location: "Remote",
    points: [
      "Mentored 5,000+ developers and coordinated technical sprints, increasing active community participation by 15%."
    ]
  },
  {
    period: "AUG 2022 — SEP 2026",
    tag: "EDUCATION",
    role: "B.Tech in Computer Science & Engineering",
    org: "Kalinga Institute of Industrial Technology (KIIT)",
    location: "Bhubaneswar, Odisha",
    points: [
      "CGPA: 8.38 / 10.0 · KIITEE AIR 1644 (Top 1.6% among 100,000+ applicants). Focus on OS internals, compilers, algorithms, and ML."
    ]
  }
];

export const CAPABILITIES = [
  {
    group: "LANGUAGES",
    items: "C++ (17 / 20 / 23) · C · x86 Assembly · Python · Java · SQL"
  },
  {
    group: "SILICON & ACCELERATORS",
    items: "AVX2 · AVX-512 · VNNI · Intel AMX · ARM NEON / SVE2 · CUDA (Graphs / TP) · Vulkan · OpenCL · ROCm · Metal · Hexagon HTP"
  },
  {
    group: "AI RUNTIMES & ML",
    items: "dreX_AI · KAI Runtime · PagedAttention · Speculative Decoding · PyTorch · TensorFlow · Scikit-learn · XGBoost · FAISS · RAG"
  },
  {
    group: "THEORY & STATISTICS",
    items: "Ancestral Reconstruction · JC69 MLE · Selective Inference · Martingale Calibration · Hoeffding Bounds · LDPC Coding"
  },
  {
    group: "SYSTEMS & WEB",
    items: "Linux Kernel Drivers · DMA & IRQ · NUMA OpenMP · Intel ICX · CMake · Docker · Django REST · Flask · React · Redis · MongoDB"
  }
];

export const ACHIEVEMENTS = [
  {
    metric: "AIR 650",
    badge: "TOP 0.3%",
    title: "CodeKaze 2024",
    detail: "650th All-India among 200,000+ engineers."
  },
  {
    metric: "3RD PLACE",
    badge: "PODIUM",
    title: "Hack-a-Bot 2024",
    detail: "AI Resume Ranker with precision-recall optimization."
  },
  {
    metric: "#2330",
    badge: "GLOBAL",
    title: "LeetCode Contests",
    detail: "Global #2330 Weekly & #3668 Bi-Weekly (@IncinerateX)."
  },
  {
    metric: "AIR 1644",
    badge: "TOP 1.6%",
    title: "KIITEE Entrance",
    detail: "Top 1.6% nationwide among 100,000+ candidates."
  }
];

export const CERTIFICATIONS = [
  {
    issuer: "HARVARD UNIVERSITY",
    code: "CS50x",
    name: "Introduction to Computer Science",
    score: "100% Score · 20 Projects"
  },
  {
    issuer: "HARVARD UNIVERSITY",
    code: "CS50AI",
    name: "Artificial Intelligence with Python",
    score: "92.5% Score · 10 Projects"
  },
  {
    issuer: "IBM",
    code: "DEVOPS PRO",
    name: "DevOps & Software Engineering Professional Certificate",
    score: "Containers · CI/CD · Microservices · Linux"
  }
];
