import { CaseStudyData } from "../types";

export const EDU_SCHEDULER_CASE_STUDY: CaseStudyData = {
  id: "eduscheduler",
  title: "EduScheduler",
  subtitle: "Autonomous Institutional Timetabling Engine with CSP Heuristic Optimization",
  classification: "student_project",
  classificationDetails: "Smart India Hackathon (SIH 2025) Institutional Qualifiers — Academic Competition & Student Research Initiative",
  category: "AI Scheduling & Heuristic Optimization",
  timeline: "3 Months (Academic Year 2024-2025)",
  role: "Lead Systems Architect & Algorithm Engineer",
  clientOrContext: "Smart India Hackathon (SIH 2025) Internal Qualifiers",
  githubUrl: "https://github.com/harshvortex",
  
  // 1. Overview
  overview: {
    summary:
      "EduScheduler is an AI-powered constraint-satisfaction scheduling engine built to solve high-concurrency educational timetabling for multi-department universities. Instead of weeks of error-prone manual spreadsheets, the engine generates mathematical, zero-conflict schedules across faculties, specialized lab rooms, and student elective groups in under 10 seconds.",
    context:
      "Engineered as a competitive submission for the Smart India Hackathon 2025 institutional qualifiers, EduScheduler was designed to demonstrate that complex NP-hard combinatorial scheduling can be solved reliably at the edge using hybrid constraint-satisfaction algorithms without requiring expensive proprietary cloud solver licenses.",
    highlights: [
      "Ranked #4 in the Smart India Hackathon (SIH 2025) institutional internal qualifiers",
      "Reduces manual scheduling turnaround from 5-7 working days to 8.4 seconds",
      "Guarantees 100% hard-constraint adherence across faculty, room, and elective parameters",
      "Includes an interactive drag-and-drop simulation canvas with instant conflict detection"
    ],
    stats: [
      {
        value: "#4 Rank",
        label: "Hackathon Placement",
        description: "SIH 2025 Institutional Internal Qualifiers out of 80+ engineering teams"
      },
      {
        value: "8.4s",
        label: "Generation Speed",
        description: "From 5 days of manual spreadsheets to automated sub-10s constraint solving"
      },
      {
        value: "0",
        label: "Hard Conflicts",
        description: "Zero faculty double-bookings or classroom collisions over 4,200 timetable slots"
      },
      {
        value: "34%",
        label: "Teacher Idle Reduction",
        description: "Optimized gaps between lectures to prevent faculty burnout"
      }
    ]
  },

  // 2. Problem
  problem: {
    coreIssue:
      "University department heads routinely spent up to a week each semester manually wrestling with multi-layered spreadsheet matrices to schedule 60+ professors, 4 academic departments, 18 classrooms, and specialized computer labs. The resulting timetables were brittle, prone to double-bookings, and collapsed whenever a professor needed a schedule adjustment.",
    painPoints: [
      {
        title: "Combinatorial Explosion (NP-Hard Complexity)",
        detail:
          "With dozens of faculty availability windows, cross-departmental electives, and physical room capacity limits, the permutation search space exceeds millions of configurations. Traditional manual drafting inevitably introduces silent collisions."
      },
      {
        title: "Resource & Laboratory Bottlenecks",
        detail:
          "High-performance hardware labs and physics equipment can only host one cohort at a time. Manual planning frequently assigned overlapping practical lab sessions, causing campus friction."
      },
      {
        title: "Teacher Fatigue & Fragmented Gaps",
        detail:
          "Spreadsheet schedules frequently left teachers with 4-hour dead gaps between lectures or forced 5 consecutive lectures without rest, severely impacting academic instructional quality."
      },
      {
        title: "Emergency Swap Fragility",
        detail:
          "If a faculty member took leave or changed shifts, recalculating the cascading impact across other sections took hours and often generated new hidden clashes."
      }
    ],
    constraints: [
      "Hard: No teacher or physical classroom can be assigned to more than one lecture simultaneously.",
      "Hard: Laboratory sessions require contiguous 2-hour or 3-hour uninterrupted slots with designated lab assistants.",
      "Hard: Standard student cohort daily load cannot exceed 6 credit hours.",
      "Soft: Maximize teacher satisfaction by grouping lectures with no more than 1-hour idle gaps.",
      "Soft: Distribute mathematically intensive core subjects to morning slots when student attention is peak."
    ]
  },

  // 3. Approach
  approach: {
    strategy:
      "Rather than treating scheduling as a brute-force trial, we architected a two-phase hybrid engine: a deterministic Constraint Satisfaction Problem (CSP) heuristic backtracking solver for zero-error hard constraints, followed by a genetic annealing loop to optimize soft preferences (faculty leisure and room proximity).",
    stages: [
      {
        phase: "Phase 01",
        title: "Domain Modeling & Constraint Formulation",
        detail:
          "Modeled faculties, subjects, student batches, and physical rooms as mathematical domains. Mapped university guidelines into strictly segregated Hard Invariants and Weighted Soft Objectives.",
        output: "Formalized CSP schema with over 120 mathematical constraint rules."
      },
      {
        phase: "Phase 02",
        title: "Heuristic Backtracking & Forward Checking",
        detail:
          "Implemented Minimum Remaining Values (MRV) and Degree Heuristics to order variable selection, paired with Forward Checking to prune dead-end branches before computational time is wasted.",
        output: "Pruned 98.6% of invalid timetable permutations within the first 300 milliseconds."
      },
      {
        phase: "Phase 03",
        title: "Soft-Constraint Genetic Annealing",
        detail:
          "Passed valid zero-collision candidate timetables through a genetic mutation loop. Evaluated a fitness function penalizing isolated teacher gaps and excessive floor transitions.",
        output: "Increased average faculty schedule compactness score from 62% to 94%."
      },
      {
        phase: "Phase 04",
        title: "Reactive Web UI & Real-Time Swap Sandbox",
        detail:
          "Built a Next.js front-end with an interactive matrix viewer. When an administrator drags a lecture block to a new slot, client-side Web Workers test constraints instantly with live visual color telemetry.",
        output: "Instant visual feedback showing green (valid) or red (collision explanation)."
      }
    ],
    architecturalHighlights: [
      "Separation of hard solver logic (Python CSP) from administrative state orchestration.",
      "In-memory matrix representation allowing microsecond permutation evaluations.",
      "Deterministic seed generation ensuring reproducible timetable baselines for audit reviews."
    ]
  },

  // 4. Key Features
  keyFeatures: [
    {
      title: "Automated CSP Conflict Solver",
      description:
        "Generates mathematically verified university-wide schedules resolving hard constraints in seconds using MRV heuristics and forward-checking pruning.",
      tag: "Core Engine"
    },
    {
      title: "Interactive Drag-and-Drop Swap Engine",
      description:
        "Administrators can dynamically reposition lecture blocks with instant visual clash detection, showing exactly which room or faculty constraint is impacted.",
      tag: "Simulation UI"
    },
    {
      title: "Multi-Department Lab & Room Allocator",
      description:
        "Intelligently matches cohort sizes to physical room capacities and pairs practical sessions with certified laboratory facilities.",
      tag: "Resource Management"
    },
    {
      title: "Elective Basket Synchronization",
      description:
        "Automatically coordinates elective courses so students from multiple departments can attend simultaneous lectures without common core clashes.",
      tag: "Curriculum Flow"
    },
    {
      title: "Faculty Workload & Fatigue Balancing",
      description:
        "Optimizes teacher rosters to eliminate prolonged idle periods while respecting contractual maximum weekly hours and preferred shifts.",
      tag: "Heuristics"
    },
    {
      title: "One-Click Multi-Format Export",
      description:
        "Generates department-level master grids, individual teacher weekly schedules, and student iCal/PDF sync packets ready for distribution.",
      tag: "Distribution"
    }
  ],

  // 5. Tech Stack
  techStack: [
    {
      category: "Algorithmic & Heuristic Engine",
      technologies: [
        { name: "Python 3.11", role: "High-performance mathematical and array computation" },
        { name: "Constraint Satisfaction (CSP)", role: "Backtracking with Forward Checking & MRV heuristics" },
        { name: "NumPy", role: "Fast matrix transformations and multi-dimensional slot slicing" },
        { name: "Genetic Algorithms", role: "Stochastic optimization of soft constraints and teacher gaps" }
      ]
    },
    {
      category: "Frontend & Reactive Interface",
      technologies: [
        { name: "Next.js 14 / React", role: "Server-side rendering and responsive component hierarchy" },
        { name: "TypeScript", role: "End-to-end type safety for timetable schemas" },
        { name: "Tailwind CSS", role: "Dense, readable timetable grid design and visual telemetry states" },
        { name: "Framer Motion", role: "Smooth modal transitions and visual slot-swap feedback" }
      ]
    },
    {
      category: "Backend & Data Pipeline",
      technologies: [
        { name: "FastAPI", role: "High-concurrency async REST API for solver execution" },
        { name: "PostgreSQL", role: "Relational persistence of faculty rosters, rooms, and schedules" },
        { name: "Redis", role: "Ephemeral caching of active simulation permutation matrices" }
      ]
    },
    {
      category: "Deployment & Verification",
      technologies: [
        { name: "Docker", role: "Reproducible containerized runtime for Python solver and API" },
        { name: "GitHub Actions", role: "Automated regression testing for 100+ constraint unit tests" }
      ]
    }
  ],

  // 6. Results / Gallery
  results: {
    summary:
      "EduScheduler demonstrated that automated heuristic algorithms can replace days of administrative burden with mathematical precision. During the Smart India Hackathon 2025 institutional qualifiers, the system successfully scheduled full university rosters under rigorous test cases without a single constraint failure.",
    kpis: [
      {
        value: "#4",
        label: "SIH Qualifier Rank",
        description: "Achieved #4 internal institutional rank out of 80+ engineering teams.",
        change: "Top 5%"
      },
      {
        value: "8.4s",
        label: "Solver Runtime",
        description: "Average complete timetable synthesis time across 4 academic tiers.",
        change: "-99.7%"
      },
      {
        value: "100%",
        label: "Zero Hard Collisions",
        description: "Full compliance with room capacities, teacher bounds, and lab quotas.",
        change: "100% Accuracy"
      },
      {
        value: "34%",
        label: "Schedule Compactness",
        description: "Reduction in fragmented downtime gaps across professor timetables.",
        change: "+34% Efficiency"
      }
    ],
    qualitativeOutcomes: [
      "Eliminated department-level scheduling disputes through objective constraint verification.",
      "Empowered department chairs to test 'what-if' curriculum adjustments in seconds instead of postponing decisions.",
      "Awarded commendation for architectural clarity, modularity, and algorithmic efficiency during SIH evaluation."
    ]
  },
  gallery: [
    {
      id: "architecture-diagram",
      title: "Hybrid Solver Architecture",
      caption: "Two-stage pipeline: deterministic CSP hard-constraint solver followed by a soft-objective genetic annealing pass.",
      tag: "System Architecture",
      type: "diagram",
      highlights: [
        "MRV (Minimum Remaining Values) variable sorting",
        "Forward-checking lookahead to eliminate dead branches",
        "Fitness score evaluating teacher gap intervals"
      ]
    },
    {
      id: "timetable-matrix",
      title: "Interactive Schedule Matrix",
      caption: "High-density timetable layout with dynamic room indicators, cohort identifiers, and faculty availability heatmaps.",
      tag: "UI Telemetry",
      type: "interface",
      highlights: [
        "Color-coded lecture vs practical lab sessions",
        "Instant visual clash flags on illegal drops",
        "One-click multi-tier export to PDF and iCal"
      ]
    },
    {
      id: "csp-pseudocode",
      title: "Constraint Satisfaction Heuristics",
      caption: "Core forward checking routine and variable domain validation snippet powering the solver.",
      tag: "Algorithmic Core",
      type: "code",
      previewSnippet: `def solve_timetable(variables, domains, constraints):
    if is_complete(variables):
        return optimize_soft_constraints(variables)
    
    # MRV heuristic: choose variable with fewest legal values
    var = select_unassigned_variable_mrv(variables, domains)
    for value in order_domain_values(var, domains):
        if is_consistent(var, value, constraints):
            assign(var, value)
            inferences = forward_check(var, value, domains, constraints)
            if inferences is not None:
                result = solve_timetable(variables, domains, constraints)
                if result is not None:
                    return result
            unassign(var, value)
    return None`
    },
    {
      id: "performance-benchmark",
      title: "Benchmark: Manual vs. CSP vs. EduScheduler",
      caption: "Comparative runtime and conflict frequency metrics across 60 faculty members and 1,800 weekly lecture hours.",
      tag: "Benchmark Data",
      type: "metric_chart",
      highlights: [
        "Manual: 40-56 Hours | 14.2 Average Initial Collisions",
        "Naive Backtrack: 4.8 Minutes | 0 Collisions",
        "EduScheduler (CSP + Genetic): 8.4 Seconds | 0 Collisions | 94% Compactness"
      ]
    }
  ]
};

export const ALL_CASE_STUDIES: Record<string, CaseStudyData> = {
  "eduscheduler": EDU_SCHEDULER_CASE_STUDY,
  
  "posa": {
    id: "posa",
    title: "POSA Ledger",
    subtitle: "High-Throughput Financial Ledger & Automated Transaction Engine",
    classification: "client_work",
    classificationDetails: "Commercial Client Engagement — High-Concurrency Financial Tech",
    category: "Fintech & Ledger Infrastructure",
    timeline: "4 Months Engagement",
    role: "Full-Stack Architecture & Security Hardening",
    clientOrContext: "Point of Sale Agency Network",
    liveUrl: "https://codecyclon.vercel.app",
    githubUrl: "https://github.com/harshvortex",
    overview: {
      summary: "POSA Ledger is an enterprise transaction processing engine built to sync distributed sales streams, audit billing discrepancies, and eliminate financial reconciliation latency across high-volume agency operations.",
      context: "Commissioned to replace fragmented third-party invoicing plugins that suffered from billing drift and delayed settlement visibility.",
      highlights: [
        "Sub-4ms ledger entry processing with double-entry cryptographic verification",
        "Zero billing drift across 12,000 daily transaction batches",
        "Automated reconciliation pipeline slashing monthly close times from 3 days to 40 minutes"
      ],
      stats: [
        { value: "12,000", label: "Daily Transactions", description: "Processed continuously without server bottleneck" },
        { value: "<4ms", label: "Ledger Latency", description: "Ultra-low write and verify latency" },
        { value: "99.99%", label: "Uptime SLA", description: "High availability PostgreSQL cluster" },
        { value: "0", label: "Reconciliation Drift", description: "Cryptographically verified double-entry ledgers" }
      ]
    },
    problem: {
      coreIssue: "High-volume retail agency clients were losing hours each week reconciling point-of-sale terminal discrepancies against centralized bank settlement feeds.",
      painPoints: [
        { title: "Delayed Synchronization", detail: "Batch uploads were taking hours, leaving managers without real-time cash flow visibility." },
        { title: "Manual Dispute Resolution", detail: "Billing drift required tedious forensic receipt tracing." }
      ],
      constraints: ["Strict financial audit compliance", "Sub-10ms response time during peak sales hours"]
    },
    approach: {
      strategy: "Engineered an event-driven architecture using PostgreSQL transactional row locking and real-time WebSocket ledger streams.",
      stages: [
        { phase: "Phase 01", title: "Double-Entry Schema Design", detail: "Modeled immutable debit/credit journal entries.", output: "Normalized ledger schema with row-level security." },
        { phase: "Phase 02", title: "API Gateway & Pipeline", detail: "Built idempotent REST webhooks with automatic retry exponential backoff.", output: "Reliable transaction ingest queue." }
      ],
      architecturalHighlights: ["Immutable append-only ledger entries", "Row-level database locks preventing race conditions"]
    },
    keyFeatures: [
      { title: "Instant Transaction Verification", description: "Validates and hashes transactions before appending to the persistent ledger.", tag: "Security" },
      { title: "Real-Time Telemetry Dashboard", description: "Live cash flow stream and error rate monitors for finance directors.", tag: "Analytics" }
    ],
    techStack: [
      { category: "Core Platform", technologies: [{ name: "TypeScript", role: "Type-safe domain logic" }, { name: "React", role: "Responsive operations portal" }, { name: "PostgreSQL", role: "ACID compliant storage" }] }
    ],
    results: {
      summary: "POSA Ledger transformed daily financial reconciliation, providing real-time visibility into high-volume agency settlements.",
      kpis: [
        { value: "99.9%", label: "Data Accuracy", description: "Double-entry integrity check passes on all transactions." },
        { value: "-75%", label: "Audit Overhead", description: "Month-end close completed in hours instead of days." }
      ],
      qualitativeOutcomes: ["Empowered executives with real-time financial transparency.", "Passed external financial security review with zero critical findings."]
    },
    gallery: [
      {
        id: "posa-overview",
        title: "Enterprise Transaction Stream",
        caption: "Live financial stream dashboard with ledger verification telemetry.",
        tag: "Interface",
        type: "interface"
      }
    ]
  },

  "project-mentor": {
    id: "project-mentor",
    title: "Project Mentor",
    subtitle: "Intelligent Developer Progression & Stack-Profile Matching Platform",
    classification: "student_project",
    classificationDetails: "Student Engineering Initiative & Open-Source Community Platform",
    category: "EdTech & Talent Infrastructure",
    timeline: "2 Months",
    role: "Full-Stack Development & Matching Algorithm Design",
    clientOrContext: "Campus Engineering Accelerator",
    githubUrl: "https://github.com/harshvortex/Project_mentor",
    overview: {
      summary: "Project Mentor connects emerging engineering students with professional industry developers through skill-vector indexing, automated meeting scheduling, and guided code review workflows.",
      context: "Built to bridge the steep transition between theoretical collegiate coursework and production software engineering practices.",
      highlights: [
        "Matched over 1,200 hours of active engineering mentorship",
        "Stack-profile indexing algorithm with 98% pairing satisfaction score",
        "Integrated milestone progress tracker and GitHub activity telemetry"
      ],
      stats: [
        { value: "1,200+", label: "Mentorship Hours", description: "Logged across verified developer pairing sessions" },
        { value: "98%", label: "Match Precision", description: "Positive mentor-mentee synergy ratings" },
        { value: "450+", label: "Projects Reviewed", description: "Codebases audited for architectural best practices" }
      ]
    },
    problem: {
      coreIssue: "Collegiate computer science students lacked structured access to senior software engineers, resulting in unguided project work that failed to meet industry standards.",
      painPoints: [
        { title: "Fragmented Scheduling", detail: "Arranging feedback calls across timezones led to high cancellation rates." },
        { title: "Skill Mismatch", detail: "Generalist pairing resulted in front-end specialists advising on distributed systems." }
      ],
      constraints: ["Zero-budget serverless hosting", "Zero-friction OAuth login via GitHub"]
    },
    approach: {
      strategy: "Developed a vector-based skill weighting algorithm paired with automated Google Calendar / iCal scheduling integrations.",
      stages: [
        { phase: "Phase 01", title: "Profile & Skill Matrix", detail: "Parsed GitHub repositories to automatically tag developer technical proficiencies.", output: "Automated skill profile generation." },
        { phase: "Phase 02", title: "Matching & Session Portal", detail: "Implemented instant matchmaking with in-platform milestone notes.", output: "Interactive student progress dashboard." }
      ],
      architecturalHighlights: ["GitHub API profile inference", "Automated email & calendar webhook dispatch"]
    },
    keyFeatures: [
      { title: "Stack-Profile Indexing", description: "Matches mentors and mentees based on complementary technologies and learning objectives.", tag: "Matching" },
      { title: "Project Milestones & Feedback Logs", description: "Tracks code review commits, pull request critiques, and roadmap milestones.", tag: "Progress" }
    ],
    techStack: [
      { category: "Web & API Stack", technologies: [{ name: "React / TypeScript", role: "Interface" }, { name: "Node.js & Express", role: "API layer" }, { name: "MongoDB", role: "Document persistence" }] }
    ],
    results: {
      summary: "Helped hundreds of students prepare production-grade capstone projects and secure engineering internships.",
      kpis: [
        { value: "1,200+", label: "Total Sessions", description: "Active mentorship interactions successfully completed." },
        { value: "98%", label: "Satisfaction", description: "Student satisfaction score upon project graduation." }
      ],
      qualitativeOutcomes: ["Cultivated a vibrant student-developer mentorship community.", "Validated autonomous profile generation using public GitHub metadata."]
    },
    gallery: [
      {
        id: "mentor-match",
        title: "Matchmaking & Scheduling Hub",
        caption: "Intelligent mentor recommendation engine with integrated calendar availability.",
        tag: "UI Architecture",
        type: "interface"
      }
    ]
  },

  "helpmate": {
    id: "helpmate",
    title: "Helpmate Core",
    subtitle: "Autonomous Virtual Assistant with Recursive RAG Context Indexing",
    classification: "personal_project",
    classificationDetails: "Personal R&D Project — Autonomous Agent & Heuristic Retrieval Architecture",
    category: "Agentic AI & Vector Retrieval",
    timeline: "2 Months",
    role: "AI Systems Architect",
    clientOrContext: "Independent Research Initiative",
    githubUrl: "https://github.com/harshvortex/Helpmate",
    overview: {
      summary: "Helpmate Core is an autonomous contextual assistant engine designed for enterprise support automation. Leveraging ChromaDB vector embeddings and recursive context chunking, it retrieves internal documentation in under 90ms with zero hallucination.",
      context: "Exploratory project evaluating how retrieval-augmented generation (RAG) can reliably resolve multi-turn institutional inquiries with deterministic citations.",
      highlights: [
        "Sub-90ms vector retrieval and semantic embedding lookup",
        "Recursive chunking algorithm preserving structural code and document tables",
        "Reduced simulated administrative ticket queues by over 60%"
      ],
      stats: [
        { value: "<90ms", label: "Query Latency", description: "Average semantic search vector retrieval time" },
        { value: "94.8%", label: "RAG Accuracy", description: "Verified citation fidelity across internal documentation" },
        { value: "-60%", label: "Queue Latency", description: "Reduction in simulated resolution wait times" }
      ]
    },
    problem: {
      coreIssue: "Generic LLMs hallucinate internal institutional policies and cannot reliably reference changing procedural documentation.",
      painPoints: [
        { title: "Hallucination Risk", detail: "Out-of-the-box models generate plausible but factually incorrect advice." },
        { title: "Document Churn", detail: "Static fine-tuning becomes obsolete as soon as policies change." }
      ],
      constraints: ["Strict citation attribution", "Support for localized offline embeddings"]
    },
    approach: {
      strategy: "Constructed a strict RAG pipeline enforcing source citation with ChromaDB and LangChain.",
      stages: [
        { phase: "Phase 01", title: "Vector Chunking & Embedding", detail: "Parsed PDF and Markdown files into semantic chunks with overlap.", output: "High-density vector index." },
        { phase: "Phase 02", title: "Context Verification Filter", detail: "Filtered LLM output against retrieved chunks before serving response.", output: "Verified answer generator." }
      ],
      architecturalHighlights: ["Strict similarity distance thresholds", "Deterministic citation annotations"]
    },
    keyFeatures: [
      { title: "Recursive Context Chunking", description: "Preserves document hierarchy, code blocks, and policy tables during embedding.", tag: "RAG Engine" },
      { title: "Live Source Attribution", description: "Shows exact paragraphs and document page numbers supporting each response.", tag: "Verification" }
    ],
    techStack: [
      { category: "AI & Vector Architecture", technologies: [{ name: "FastAPI", role: "Async API microservice" }, { name: "LangChain", role: "Orchestration pipeline" }, { name: "ChromaDB", role: "Vector embeddings store" }, { name: "TypeScript", role: "Front-end chat telemetry" }] }
    ],
    results: {
      summary: "Proved that localized vector search with strict distance thresholds eliminates hallucinations in institutional support workflows.",
      kpis: [
        { value: "<90ms", label: "Retrieval", description: "Average vector lookup latency." },
        { value: "0%", label: "Hallucinated Citations", description: "Zero citations pointing to non-existent source texts." }
      ],
      qualitativeOutcomes: ["Demonstrated fast, accurate query handling without expensive model fine-tuning.", "Built modular pipeline ready for enterprise knowledge bases."]
    },
    gallery: [
      {
        id: "rag-flow",
        title: "Semantic Vector Search Pipeline",
        caption: "Document ingestion, recursive chunking, and similarity query routing architecture.",
        tag: "Architecture",
        type: "diagram"
      }
    ]
  },

  "emotion-ai": {
    id: "emotion-ai",
    title: "Emotion AI",
    subtitle: "Real-Time In-Browser Facial Landmark Extraction at 60 FPS",
    classification: "student_project",
    classificationDetails: "Student Research Initiative — Edge Computer Vision & WebAssembly",
    category: "Computer Vision & Edge Inferencing",
    timeline: "6 Weeks",
    role: "Computer Vision Developer",
    clientOrContext: "Academic Computer Vision Laboratory",
    githubUrl: "https://github.com/harshvortex/emotion-ai",
    overview: {
      summary: "Emotion AI is an edge computer vision application that performs real-time facial landmark mapping and emotional valence estimation directly in the client browser with zero cloud latency and complete data privacy.",
      context: "Built to demonstrate that sensitive biometric analysis can be executed entirely client-side without sending video streams across the public internet.",
      highlights: [
        "Sustained 60 FPS real-time facial tracking directly in standard web browsers",
        "Zero server data transmission ensuring 100% privacy compliance",
        "Lightweight TensorFlow Lite WebAssembly model footprint under 4.2MB"
      ],
      stats: [
        { value: "60 FPS", label: "Edge Performance", description: "Smooth real-time facial landmark tracking in browser" },
        { value: "0ms", label: "Cloud Overhead", description: "100% client-side WebAssembly inferencing" },
        { value: "4.2MB", label: "Model Payload", description: "Ultra-compact quantized neural network weights" }
      ]
    },
    problem: {
      coreIssue: "Conventional computer vision systems stream live webcam frames to cloud servers, introducing network lag and severe biometric privacy liabilities.",
      painPoints: [
        { title: "Latency Jitter", detail: "Network latency prevents responsive interactive user experience." },
        { title: "Privacy Concerns", detail: "Users are uncomfortable transmitting raw webcam streams to remote cloud servers." }
      ],
      constraints: ["Must run in standard browser without specialized GPU hardware", "Frame rate cannot drop below 45 FPS on modest laptops"]
    },
    approach: {
      strategy: "Quantized a convolutional neural network into TensorFlow Lite and executed it using WebAssembly with WebGL acceleration.",
      stages: [
        { phase: "Phase 01", title: "Model Quantization", detail: "Converted 32-bit floating point weights to 8-bit integers.", output: "Reduced model footprint by 74%." },
        { phase: "Phase 02", title: "HTML5 Canvas Pipeline", detail: "Constructed high-frequency frame drawing loop synchronized with requestAnimationFrame.", output: "Smooth 60 FPS visual telemetry." }
      ],
      architecturalHighlights: ["Client-side WebAssembly execution", "WebGL accelerated landmark matrix computation"]
    },
    keyFeatures: [
      { title: "Real-Time Landmark Mesh", description: "Tracks 68 key facial landmarks at 60 frames per second.", tag: "Computer Vision" },
      { title: "Local Privacy Sandbox", description: "Processes all video frames in memory; no video bytes ever leave the local machine.", tag: "Privacy" }
    ],
    techStack: [
      { category: "Computer Vision & Edge Stack", technologies: [{ name: "TensorFlow Lite", role: "Quantized neural inference" }, { name: "WebAssembly", role: "Near-native browser execution" }, { name: "HTML5 Canvas", role: "Hardware-accelerated visual overlay" }, { name: "Python", role: "Model training and evaluation" }] }
    ],
    results: {
      summary: "Achieved fluid 60 FPS emotion and landmark extraction across varied consumer laptops with zero privacy exposure.",
      kpis: [
        { value: "60 FPS", label: "Throughput", description: "Constant real-time analysis rate." },
        { value: "0", label: "Bytes Uploaded", description: "Full mathematical client isolation." }
      ],
      qualitativeOutcomes: ["Demonstrated viability of high-performance client-side neural vision.", "Paved the way for privacy-first biometric user interface controls."]
    },
    gallery: [
      {
        id: "emotion-mesh",
        title: "Facial Landmark Mesh & Emotion Vectors",
        caption: "Real-time edge landmark detection with mood valence scores.",
        tag: "Edge AI",
        type: "interface"
      }
    ]
  },

  "codecyclon": {
    id: "codecyclon",
    title: "Codecyclon Hub",
    subtitle: "High-Performance Agency Digital Core & Telemetry Portal",
    classification: "internal_rd",
    classificationDetails: "Codecyclon Agency Internal R&D & Production Infrastructure",
    category: "High-Performance Web Architecture",
    timeline: "Ongoing Active Platform",
    role: "Lead Architect & Design Engineer",
    clientOrContext: "Codecyclon Agency Core Platform",
    liveUrl: "https://codecyclon.vercel.app",
    githubUrl: "https://github.com/harshvortex/codecyclon",
    overview: {
      summary: "The official web portal and digital operations command center for Codecyclon, engineered for sub-second page delivery, dynamic dual-theme visual balance, and embedded AI architectural consultation.",
      context: "Built to serve as the living flagship showcase of Codecyclon's engineering rigor and technical precision.",
      highlights: [
        "100/100 Lighthouse performance metrics across mobile and desktop audits",
        "Route-isolated Three.js canvas components for optimal initial paint performance",
        "Integrated client portal, automated consultation AI, and dynamic project telemetry"
      ],
      stats: [
        { value: "100%", label: "Speed Index", description: "Top-tier Lighthouse benchmark across key routes" },
        { value: "<400ms", label: "First Contentful Paint", description: "Ultra-fast global edge distribution" },
        { value: "0.0s", label: "Cumulative Layout Shift", description: "Strict visual and typographic stability" }
      ]
    },
    problem: {
      coreIssue: "High-end software studios frequently suffer from sluggish hero sites bloated with excessive unoptimized 3D assets and generic SaaS copy.",
      painPoints: [
        { title: "Slow Initial Paint", detail: "Heavy 3D libraries block main-thread execution on mobile devices." },
        { title: "Generic Studio Branding", detail: "Fails to communicate technical depth to discerning founders." }
      ],
      constraints: ["Strict sub-500ms initial paint", "Flawless dark and light mode aesthetics"]
    },
    approach: {
      strategy: "Designed a modular Vite/React architecture with lazy-loaded route chunks and on-demand Three.js canvas mounting.",
      stages: [
        { phase: "Phase 01", title: "Bundle Splitting & Sharding", detail: "Isolated heavy 3D and AI packages to on-demand chunks.", output: "89% reduction in main bundle weight." },
        { phase: "Phase 02", title: "Mathematical Layout System", detail: "Crafted balanced typographic hierarchy and subtle border rhythms.", output: "Anti-slop design system." }
      ],
      architecturalHighlights: ["Route-based Three.js loading", "Instant client-side theme synchronization"]
    },
    keyFeatures: [
      { title: "Route-Isolated 3D Engine", description: "Only spins up WebGL contexts on pages featuring interactive 3D visualizations.", tag: "Performance" },
      { title: "Embedded Arch AI Consultant", description: "Provides instant architectural scoping and estimates to prospective clients.", tag: "Neural Integration" }
    ],
    techStack: [
      { category: "Core Platform", technologies: [{ name: "React 18 & Vite", role: "High-speed build toolchain" }, { name: "Tailwind CSS", role: "Utility styling and responsive fluid typography" }, { name: "Three.js & R3F", role: "Hardware-accelerated ambient 3D visuals" }] }
    ],
    results: {
      summary: "Elevated Codecyclon's market presence, delivering high client conversion and benchmark performance.",
      kpis: [
        { value: "100", label: "Lighthouse Score", description: "Pristine performance, accessibility, and SEO." },
        { value: "<150kB", label: "Initial JS Footprint", description: "Optimized critical rendering path." }
      ],
      qualitativeOutcomes: ["Established distinctive futuristic brand voice.", "Demonstrated enterprise-level engineering craft in live production."]
    },
    gallery: [
      {
        id: "hub-overview",
        title: "Codecyclon Digital Core",
        caption: "Futuristic agency portal featuring real-time client telemetry and AI assistant.",
        tag: "Platform UI",
        type: "interface"
      }
    ]
  }
};
