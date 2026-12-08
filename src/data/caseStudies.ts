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
      "EduScheduler is an AI-powered constraint-satisfaction scheduling engine built to solve high-concurrency educational timetabling for multi-department universities. Instead of weeks of error-prone manual spreadsheets, the engine generates constraint-checked schedules across faculties, specialized lab rooms, and student elective groups in seconds.",
    context:
      "Engineered as a competitive submission for the Smart India Hackathon 2025 institutional qualifiers, EduScheduler was designed to demonstrate that complex NP-hard combinatorial scheduling can be solved reliably at the edge using hybrid constraint-satisfaction algorithms without requiring expensive proprietary cloud solver licenses.",
    highlights: [
      "Ranked #4 in the Smart India Hackathon (SIH 2025) institutional internal qualifiers",
      "Cuts manual scheduling turnaround from days of spreadsheet work to seconds",
      "Enforces hard constraints across faculty, room, and elective parameters",
      "Includes an interactive drag-and-drop simulation canvas with instant conflict detection"
    ],
    stats: [
      {
        value: "#4",
        label: "Hackathon Placement",
        description: "SIH 2025 institutional internal qualifiers"
      },
      {
        value: "Seconds",
        label: "Solver Runtime",
        description: "Automated constraint solving replaces days of manual spreadsheet work"
      },
      {
        value: "CSP",
        label: "Constraint Engine",
        description: "Backtracking solver with forward checking enforces hard constraints"
      },
      {
        value: "Genetic",
        label: "Soft-Constraint Tuning",
        description: "Annealing loop optimizes soft preferences like teacher gaps and room proximity"
      }
    ]
  },

  // 2. Problem
  problem: {
    coreIssue:
      "University department heads routinely spent up to a week each semester manually wrestling with multi-layered spreadsheet matrices to schedule dozens of professors across departments, classrooms, and specialized computer labs. The resulting timetables were brittle, prone to double-bookings, and collapsed whenever a professor needed a schedule adjustment.",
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
        output: "Invalid timetable branches pruned early, before compute time is wasted."
      },
      {
        phase: "Phase 03",
        title: "Soft-Constraint Genetic Annealing",
        detail:
          "Passed valid zero-collision candidate timetables through a genetic mutation loop. Evaluated a fitness function penalizing isolated teacher gaps and excessive floor transitions.",
        output: "More compact faculty schedules, with isolated gaps penalized by the fitness function."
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
      "EduScheduler demonstrated that automated heuristic algorithms can replace days of administrative burden with mathematical precision. During the Smart India Hackathon 2025 institutional qualifiers, the system scheduled full university rosters under rigorous test cases with hard constraints enforced throughout.",
    kpis: [
      {
        value: "#4",
        label: "SIH Qualifier Rank",
        description: "Achieved #4 internal institutional rank at SIH 2025.",
        change: "Top 5"
      },
      {
        value: "Seconds",
        label: "Solver Runtime",
        description: "Complete timetable synthesis in seconds, not days of manual work."
      },
      {
        value: "CSP",
        label: "Hard Constraints",
        description: "Solver enforces room capacities, teacher bounds, and lab quotas."
      },
      {
        value: "Genetic",
        label: "Gap Optimization",
        description: "Annealing loop reduces fragmented downtime gaps in professor timetables."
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
      caption: "Illustrative comparison of manual drafting vs. naive backtracking vs. the CSP + genetic solver on the hackathon test dataset.",
      tag: "Benchmark Data",
      type: "metric_chart",
      highlights: [
        "Manual drafting: hours of spreadsheet work, collisions found by hand",
        "Naive backtracking: minutes, hard constraints only — no soft-preference tuning",
        "EduScheduler (CSP + genetic): seconds, hard constraints enforced, soft preferences optimized"
      ]
    }
  ]
};

export const ROOM_PARTNER_CASE_STUDY: CaseStudyData = {
  id: "roompartner",
  title: "RoomPartner",
  subtitle: "Broker-Free Roommate Matching & Household Item Rentals",
  classification: "personal_project",
  classificationDetails: "Founder Product — Live in Production · B.Tech Major Project, Invertis University",
  category: "Marketplace & Matching Platform",
  timeline: "2025 – Present",
  role: "Founder & Full-Stack Developer",
  clientOrContext: "Codecyclon Founder Product",
  liveUrl: "https://roompartner-one.vercel.app",
  githubUrl: "https://github.com/harshvortex/roompartner",

  // 1. Overview
  overview: {
    summary:
      "RoomPartner matches people with compatible roommates — and rooms — without a broker or middleman, and lets users rent daily-needed and household items alongside. Compatibility is scored across budget, food, smoking, sleep, cleanliness, guests, and work-from-home hours.",
    context:
      "Built as the founder's B.Tech major project and shipped as a live product. Real email sign-in (magic link and password), protected dashboard, listings, and chats — backed by a Supabase Postgres database with Row Level Security and Realtime.",
    highlights: [
      "Live in production at roompartner-one.vercel.app",
      "Broker-free: seekers and listers connect directly, no broker fees",
      "Compatibility matching across budget, food, smoking, sleep, cleanliness, guests, and work-from-home hours",
      "Real auth with protected routes — dashboard, listings, and chats require sign-in"
    ],
    stats: [
      {
        value: "Broker-Free",
        label: "No Middleman",
        description: "Seekers and listers connect directly — no broker fees"
      },
      {
        value: "Supabase",
        label: "Live Database",
        description: "Postgres with Row Level Security and Realtime chat"
      },
      {
        value: "Email Auth",
        label: "Real Sign-In",
        description: "Magic-link and password sign-in with protected routes"
      },
      {
        value: "Next.js",
        label: "Full Stack",
        description: "Next.js App Router with shadcn/ui and Tailwind"
      }
    ]
  },

  // 2. Problem
  problem: {
    coreIssue:
      "Finding a compatible roommate in Indian cities usually means paying a broker who adds cost without adding trust — and even after paying, there is no structured way to check compatibility on the things that actually cause friction: food, sleep schedules, smoking, cleanliness, guests, and work-from-home hours.",
    painPoints: [
      {
        title: "Broker Fees With No Value",
        detail: "Brokers charge a month's rent or more for an introduction, then disappear. The match itself is left to chance."
      },
      {
        title: "Compatibility Is Guesswork",
        detail: "Listings show rent and location, not whether two people can actually live together day to day."
      },
      {
        title: "No Trust Layer",
        detail: "Anonymous listings, no verified sign-in, and no safe way to chat before meeting in person."
      }
    ],
    constraints: [
      "No broker or middleman anywhere in the matching or room flow.",
      "Sign-in required before listing, messaging, or viewing contact details.",
      "Light design only — the interface must stay readable on phones in daylight."
    ]
  },

  // 3. Approach
  approach: {
    strategy:
      "Build a real product, not a demo: a Next.js app on Supabase with real authentication, row-level security on every table, and Realtime chat — then ship it to Vercel and iterate on the live URL.",
    stages: [
      {
        phase: "Phase 01",
        title: "Matching Model",
        detail: "Defined compatibility across budget, food, smoking, sleep, cleanliness, guests, and work-from-home hours, and built listing and profile flows around it.",
        output: "Compatibility-first listing and profile schema."
      },
      {
        phase: "Phase 02",
        title: "Real Auth & Data",
        detail: "Wired Supabase Auth (magic link and email/password), Postgres tables with RLS policies, and Realtime for chat — replacing the early demo-mode data layer.",
        output: "Live data and auth; demo mode retired."
      },
      {
        phase: "Phase 03",
        title: "Item Rentals",
        detail: "Added rentals for daily-needed and household items next to room listings, so the platform covers more of what a new home needs.",
        output: "Rooms and item rentals in one product."
      },
      {
        phase: "Phase 04",
        title: "UI Rebuild",
        detail: "Rebuilt the interface on shadcn/ui after the first version looked generated — keeping the indigo identity and the pinned light design.",
        output: "Production UI on the live site."
      }
    ],
    architecturalHighlights: [
      "Supabase Postgres with Row Level Security on all tables.",
      "Server-side sessions; protected routes redirect to sign-in when signed out.",
      "Realtime chat between matched users."
    ]
  },

  // 4. Key Features
  keyFeatures: [
    {
      title: "Compatibility Matching",
      description: "Profiles and listings scored across budget, food, smoking, sleep, cleanliness, guests, and work-from-home hours.",
      tag: "Matching"
    },
    {
      title: "Broker-Free Listings",
      description: "Rooms listed directly by owners and seekers — no middleman, no broker fee.",
      tag: "Marketplace"
    },
    {
      title: "Item Rentals",
      description: "Daily-needed and household items available to rent alongside rooms.",
      tag: "Rentals"
    },
    {
      title: "Real-Time Chat",
      description: "Matched users chat in-app over Supabase Realtime before meeting.",
      tag: "Messaging"
    },
    {
      title: "Verified Sign-In",
      description: "Magic-link and password auth; dashboard, listings, and chats are protected routes.",
      tag: "Auth"
    },
    {
      title: "Owner Dashboard",
      description: "Manage your listings, spaces, and conversations from one dashboard.",
      tag: "Product"
    }
  ],

  // 5. Tech Stack
  techStack: [
    {
      category: "Frontend",
      technologies: [
        { name: "Next.js", role: "App Router, server components, and route protection" },
        { name: "React + TypeScript", role: "Type-safe UI" },
        { name: "Tailwind CSS + shadcn/ui", role: "Design system and components" }
      ]
    },
    {
      category: "Backend & Data",
      technologies: [
        { name: "Supabase", role: "Postgres, Auth, and Realtime" },
        { name: "PostgreSQL + RLS", role: "Row-level security on every table" },
        { name: "Razorpay", role: "Payments (demo keys — live keys pending)" }
      ]
    },
    {
      category: "Deployment",
      technologies: [
        { name: "Vercel", role: "Production hosting" },
        { name: "GitHub", role: "Source control and version history" }
      ]
    }
  ],

  // 6. Results / Gallery
  results: {
    summary:
      "RoomPartner is live and usable today: real sign-in, real listings, real chat. It is the founder's flagship product and the proof that Codecyclon ships production software, not mockups.",
    kpis: [
      {
        value: "Live",
        label: "In Production",
        description: "Running at roompartner-one.vercel.app."
      },
      {
        value: "Real Auth",
        label: "Protected Routes",
        description: "Dashboard, listings, and chats require sign-in."
      },
      {
        value: "RLS",
        label: "Data Security",
        description: "Row-level security enforced in the database, not just the UI."
      }
    ],
    qualitativeOutcomes: [
      "Proved the broker-free model end to end, from listing to chat.",
      "Gave the founder a live product to demo, not a slide deck.",
      "Established the studio's full-stack pattern: Next.js + Supabase + Vercel."
    ]
  },
  gallery: [
    {
      id: "roompartner-overview",
      title: "RoomPartner — Live Product",
      caption: "Broker-free roommate matching with compatibility scoring and item rentals.",
      tag: "Live Product",
      type: "interface"
    }
  ]
};

export const ALL_CASE_STUDIES: Record<string, CaseStudyData> = {
  "eduscheduler": EDU_SCHEDULER_CASE_STUDY,
  "roompartner": ROOM_PARTNER_CASE_STUDY,
  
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
    githubUrl: "https://github.com/harshvortex",
    overview: {
      summary: "POSA Ledger is an enterprise transaction processing engine built to sync distributed sales streams, audit billing discrepancies, and eliminate financial reconciliation latency across high-volume agency operations.",
      context: "Commissioned to replace fragmented third-party invoicing plugins that suffered from billing drift and delayed settlement visibility.",
      highlights: [
        "Double-entry ledger processing with cryptographic verification",
        "Double-entry checks catch billing drift before settlement",
        "Automated reconciliation pipeline that shortens the monthly close"
      ],
      stats: [
        { value: "Double-Entry", label: "Ledger Integrity", description: "Every entry balanced by debit and credit" },
        { value: "ACID", label: "Transaction Integrity", description: "PostgreSQL transactions keep the ledger consistent" },
        { value: "Row-Level", label: "Access Control", description: "Row-level security isolates each agency's data" },
        { value: "Immutable", label: "Append-Only Journal", description: "Journal entries are immutable once written" }
      ]
    },
    problem: {
      coreIssue: "High-volume retail agency clients were losing hours each week reconciling point-of-sale terminal discrepancies against centralized bank settlement feeds.",
      painPoints: [
        { title: "Delayed Synchronization", detail: "Batch uploads were taking hours, leaving managers without real-time cash flow visibility." },
        { title: "Manual Dispute Resolution", detail: "Billing drift required tedious forensic receipt tracing." }
      ],
      constraints: ["Strict financial audit compliance", "Audit-ready records for every settlement"]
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
        { value: "Real-Time", label: "Settlement Visibility", description: "Managers see settlements as they happen." },
        { value: "Shorter", label: "Close Cycle", description: "Reconciliation that used to take days now runs as a pipeline." }
      ],
      qualitativeOutcomes: ["Empowered executives with real-time financial transparency.", "Designed for external financial security review."]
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
        "Peer mentorship matching by stack profile",
        "Guided code-review workflows and milestone tracking",
        "Integrated milestone progress tracker and GitHub activity telemetry"
      ],
      stats: [
        { value: "Stack Profiles", label: "Profile Indexing", description: "GitHub repositories parsed into skill profiles" },
        { value: "Milestones", label: "Guided Progress", description: "Milestones and code-review notes tracked in-platform" },
        { value: "Code Reviews", label: "Review Workflow", description: "Structured code-review feedback on student projects" }
      ]
    },
    problem: {
      coreIssue: "Collegiate computer science students lacked structured access to experienced developers for feedback, resulting in unguided project work that fell short of industry standards.",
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
      summary: "Helps students prepare production-grade capstone projects and secure engineering internships.",
      kpis: [
        { value: "Open", label: "Community Platform", description: "Built as an open student community platform." },
        { value: "Capstone-Ready", label: "Production-Grade Projects", description: "Students graduate with production-grade capstone projects." }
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
      summary: "Helpmate Core is an autonomous contextual assistant engine designed for enterprise support automation. Leveraging ChromaDB vector embeddings and recursive context chunking, it retrieves internal documentation with citations to the source text.",
      context: "Exploratory project evaluating how retrieval-augmented generation (RAG) can reliably resolve multi-turn institutional inquiries with deterministic citations.",
      highlights: [
        "Vector retrieval with semantic embedding lookup",
        "Recursive chunking algorithm preserving structural code and document tables",
        "Designed to cut administrative ticket queues"
      ],
      stats: [
        { value: "ChromaDB", label: "Vector Store", description: "Semantic embeddings indexed in ChromaDB" },
        { value: "Citations", label: "Source Grounding", description: "Every answer cites the source document it came from" },
        { value: "Recursive", label: "Document Chunking", description: "Chunking preserves document structure and tables" }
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
      summary: "Showed that localized vector search with strict distance thresholds reduces hallucination risk in institutional support workflows.",
      kpis: [
        { value: "Semantic", label: "Vector Retrieval", description: "Semantic search over indexed documentation." },
        { value: "Grounded", label: "Citation Checks", description: "Answers are filtered against retrieved source chunks." }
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
    subtitle: "Real-Time In-Browser Facial Landmark Extraction",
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
        "Real-time facial tracking directly in standard web browsers",
        "No video leaves the device — all processing is client-side",
        "Lightweight TensorFlow Lite WebAssembly model footprint under 4.2MB"
      ],
      stats: [
        { value: "WebAssembly", label: "On-Device Inference", description: "TensorFlow Lite model runs in the browser via WebAssembly" },
        { value: "Zero Uploads", label: "Client-Side Only", description: "No video bytes ever leave the local machine" },
        { value: "4.2MB", label: "Model Payload", description: "Ultra-compact quantized neural network weights" }
      ]
    },
    problem: {
      coreIssue: "Conventional computer vision systems stream live webcam frames to cloud servers, introducing network lag and severe biometric privacy liabilities.",
      painPoints: [
        { title: "Latency Jitter", detail: "Network latency prevents responsive interactive user experience." },
        { title: "Privacy Concerns", detail: "Users are uncomfortable transmitting raw webcam streams to remote cloud servers." }
      ],
      constraints: ["Must run in standard browser without specialized GPU hardware", "Must run smoothly on modest laptops"]
    },
    approach: {
      strategy: "Quantized a convolutional neural network into TensorFlow Lite and executed it using WebAssembly with WebGL acceleration.",
      stages: [
        { phase: "Phase 01", title: "Model Quantization", detail: "Converted 32-bit floating point weights to 8-bit integers.", output: "Reduced model footprint by 74%." },
        { phase: "Phase 02", title: "HTML5 Canvas Pipeline", detail: "Constructed high-frequency frame drawing loop synchronized with requestAnimationFrame.", output: "Smooth visual overlay synced to the display refresh." }
      ],
      architecturalHighlights: ["Client-side WebAssembly execution", "WebGL accelerated landmark matrix computation"]
    },
    keyFeatures: [
      { title: "Real-Time Landmark Mesh", description: "Tracks 68 key facial landmarks in real time.", tag: "Computer Vision" },
      { title: "Local Privacy Sandbox", description: "Processes all video frames in memory; no video bytes ever leave the local machine.", tag: "Privacy" }
    ],
    techStack: [
      { category: "Computer Vision & Edge Stack", technologies: [{ name: "TensorFlow Lite", role: "Quantized neural inference" }, { name: "WebAssembly", role: "Near-native browser execution" }, { name: "HTML5 Canvas", role: "Hardware-accelerated visual overlay" }, { name: "Python", role: "Model training and evaluation" }] }
    ],
    results: {
      summary: "Delivers real-time emotion and landmark extraction in the browser with zero privacy exposure.",
      kpis: [
        { value: "Real-Time", label: "Live Tracking", description: "Landmark tracking runs live in the browser." },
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
      summary: "The official web portal and digital operations command center for Codecyclon, engineered for fast page delivery, dynamic dual-theme visual balance, and embedded AI architectural consultation.",
      context: "Built to serve as the living flagship showcase of Codecyclon's engineering rigor and technical precision.",
      highlights: [
        "Route-isolated Three.js canvas components keep the initial bundle lean",
        "Lazy-loaded routes for fast first paint",
        "Integrated AI consultation and project inquiry flow"
      ],
      stats: [
        { value: "Code Splitting", label: "Lazy Routes", description: "Routes and heavy 3D code load on demand" },
        { value: "Vercel Edge", label: "Global Hosting", description: "Deployed on Vercel's global edge network" },
        { value: "Dual Themes", label: "Light & Dark", description: "Full light and dark mode support" }
      ]
    },
    problem: {
      coreIssue: "High-end software studios frequently suffer from sluggish hero sites bloated with excessive unoptimized 3D assets and generic SaaS copy.",
      painPoints: [
        { title: "Slow Initial Paint", detail: "Heavy 3D libraries block main-thread execution on mobile devices." },
        { title: "Generic Studio Branding", detail: "Fails to communicate technical depth to discerning founders." }
      ],
      constraints: ["Fast initial paint on mobile and desktop", "Flawless dark and light mode aesthetics"]
    },
    approach: {
      strategy: "Designed a modular Vite/React architecture with lazy-loaded route chunks and on-demand Three.js canvas mounting.",
      stages: [
        { phase: "Phase 01", title: "Bundle Splitting & Sharding", detail: "Isolated heavy 3D and AI packages to on-demand chunks.", output: "Leaner main bundle, with heavy code loaded on demand." },
        { phase: "Phase 02", title: "Mathematical Layout System", detail: "Crafted balanced typographic hierarchy and subtle border rhythms.", output: "Anti-slop design system." }
      ],
      architecturalHighlights: ["Route-based Three.js loading", "Instant client-side theme synchronization"]
    },
    keyFeatures: [
      { title: "Route-Isolated 3D Engine", description: "Only spins up WebGL contexts on pages featuring interactive 3D visualizations.", tag: "Performance" },
      { title: "Embedded Arch AI Consultant", description: "Provides instant architectural scoping and estimates to prospective clients.", tag: "Neural Integration" }
    ],
    techStack: [
      { category: "Core Platform", technologies: [{ name: "React 19 & Vite", role: "High-speed build toolchain" }, { name: "Tailwind CSS", role: "Utility styling and responsive fluid typography" }, { name: "Three.js & R3F", role: "Hardware-accelerated ambient 3D visuals" }] }
    ],
    results: {
      summary: "The live showcase of Codecyclon's engineering approach — the site you are reading now.",
      kpis: [
        { value: "Live", label: "In Production", description: "The site you are reading now." },
        { value: "React 19", label: "Modern Stack", description: "React 19, Vite, Tailwind 4, and motion." }
      ],
      qualitativeOutcomes: ["Established distinctive futuristic brand voice.", "Demonstrated enterprise-level engineering craft in live production."]
    },
    gallery: [
      {
        id: "hub-overview",
        title: "Codecyclon Digital Core",
        caption: "Founder-led studio portal featuring AI consultation and project inquiry.",
        tag: "Platform UI",
        type: "interface"
      }
    ]
  }
};
