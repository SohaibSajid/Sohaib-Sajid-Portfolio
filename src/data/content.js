export const projects = [
  {
    id: 'avela',
    name: 'Avela',
    tagline: 'Voice-first AI companion for lonely and elderly users',
    stack: ['Flutter', 'FastAPI', 'PostgreSQL + pgvector', 'Redis', 'Docker', 'Groq (GPT-OSS, Whisper)'],
    depth: [
      'Holds natural voice conversations in English, Urdu and Roman Urdu. A streaming LLM pipeline (NDJSON over HTTP and WebSockets) shows the first words in under a second, while a second, faster model runs mood, risk, memory and reminder analysis in the background without delaying replies.',
      'Long-term memory through pgvector semantic search over facts extracted from conversations, plus call summaries that carry context into later calls.',
      'Hands-free voice calls: an adaptive voice-activity detector that tracks the noise floor, tuned through simulation for soft voices and noisy rooms, with Whisper transcription and sentence-by-sentence text-to-speech.',
      'Safety built in: keyword and LLM emergency detection, one-tap calls to family or rescue services, and caregiver alerts by push and SMS. JWT auth, encryption at rest, rate limiting, a background job worker and 27 automated tests.',
    ],
    link: 'https://github.com/SohaibSajid/Avela',
    linkLabel: 'GitHub',
  },
  {
    id: 'tollgate',
    name: 'Tollgate',
    tagline: 'Prepaid AI API gateway and credit manager (final year project)',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Caddy', 'OpenAPI 3.1'],
    depth: [
      'OpenAI-compatible gateway that gives each client its own API key and routes requests to OpenAI, Anthropic and Google Gemini, so client apps never hold the real provider keys.',
      'Prepaid billing: every request reserves its worst-case cost before calling the provider, and a separate worker charges the exact token usage once. Money is stored as integer micro-dollars in a ledger the app\'s database role can\'t modify.',
      'Idempotent retries, rate and concurrency limits, spend caps, key revocation, and SSE streaming that bills correctly even when a stream fails midway.',
      'Multi-node deployment behind a load balancer, verified through failover and database outages with zero failed requests and no double charges. 122 automated tests, and contract tests that keep the OpenAPI spec in sync with the server.',
    ],
    link: 'https://github.com/SohaibSajid/tollgate',
    linkLabel: 'GitHub',
  },
  {
    id: 'joblens',
    name: 'JobLens',
    tagline: 'CV-to-job matching with live voice mock interviews',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'JWT', 'HuggingFace', 'MediaPipe'],
    depth: [
      'Skill-gap analysis pipeline matching unstructured resume text against structured job requirements.',
      'Real-time voice mock interviews with behavioral confidence detection, evaluated under live conditions rather than static test sets.',
      'Migrated the LLM backend twice — Llama-3, then Mistral-7B, then Groq — after diagnosing access and quota limits, not just model quality.',
    ],
    link: 'https://joblens-1-09ul.onrender.com',
    linkLabel: 'Live demo',
  },
  {
    id: 'memory-chatbot',
    name: 'LLM Memory Chatbot',
    tagline: 'A chatbot with a hand-built memory layer, not a vector DB off the shelf',
    stack: ['Groq API', 'C++', 'B-Trees', 'Hashing'],
    depth: [
      'Custom C++ B-Tree and hash-based cache underneath the chat memory, built to reason directly about retrieval performance instead of trusting a library.',
      'Deployed with a public, live API — not a notebook demo.',
    ],
    link: 'https://llm-by-sohaib.onrender.com',
    linkLabel: 'Live demo',
  },
  {
    id: 'cartsy',
    name: 'Cartsy',
    tagline: 'Full-stack e-commerce app, start to checkout',
    stack: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
    depth: [
      'Firebase Auth with session persistence, real-time Firestore product catalog, cart, order management, and a working payment flow.',
      'Feature-first architecture separating UI, business logic, and data layers.',
    ],
    link: 'https://github.com/SohaibSajid56/Cartsy',
    linkLabel: 'GitHub',
  },
  {
    id: 'drowsiness',
    name: 'Driver Drowsiness Detection',
    tagline: 'An SVM built from raw NumPy — no ML libraries',
    stack: ['NumPy', 'SMO', 'Haar Cascade', 'OpenCV'],
    depth: [
      'A custom SMO-based Support Vector Machine implemented in pure NumPy, forcing direct reasoning about the optimization and decision boundary instead of calling .fit().',
      'Feature pipeline built from scratch: Haar-cascade face detection, EAR/MAR aspect-ratio features, and a 15-frame state machine to separate real signal from single-frame noise before triggering an alert.',
    ],
    link: null,
    linkLabel: null,
  },
]

export const experience = [
  {
    role: 'Data Annotation & AI Support Intern',
    org: 'Pakistan Tobacco Company (PTC)',
    time: 'Summer 2024',
    points: [
      'Supported a computer-vision anomaly-detection system mounted above a production conveyor belt, built to flag foreign objects in tobacco in real time.',
      'Sat between the technical build and floor operations — translating detection requirements into annotation guidelines the labeling team could apply consistently.',
      'Ran validation checks and consistency reviews on the training data, and iterated on data quality directly from observed model failure cases.',
    ],
  },
  {
    role: 'Full-Stack AI & Mobile Developer',
    org: 'Freelance',
    time: 'Jun 2024 — Present',
    points: [
      'Build and deploy full-stack AI products: LLM integrations, FastAPI backends, Flutter and React frontends, and Docker deployments.',
      'Evaluate frameworks, APIs, and third-party services against real client constraints — cost, latency, data access — then implement and ship.',
      'Own client communication end-to-end: requirements, progress updates, and translating technical trade-offs into plain terms.',
    ],
  },
]

export const skillGroups = [
  {
    label: 'AI & LLM Systems',
    items: ['Groq, OpenAI, Anthropic, Gemini APIs', 'Whisper', 'Streaming (SSE, NDJSON, WebSockets)', 'pgvector semantic search', 'LLM gateways & billing'],
  },
  {
    label: 'Machine Learning',
    items: ['Linear & logistic regression', 'SVMs', 'Decision trees', 'Ensemble methods', 'Neural networks', 'PyTorch', 'NumPy'],
  },
  {
    label: 'Systems & Data',
    items: ['FastAPI', 'PostgreSQL', 'Redis', 'MongoDB', 'Docker & Docker Compose', 'Caddy', 'Alembic', 'OpenAPI 3.1', 'B-Trees & hashing'],
  },
  {
    label: 'Mobile & Frontend',
    items: ['Flutter', 'Dart', 'React', 'Firebase', 'JavaScript'],
  },
  {
    label: 'Low-Level',
    items: ['16-bit x86 Assembly (NASM)', 'Interrupt handling', 'Direct video memory manipulation', 'TSR programs'],
  },
]

export const otherHighlights = [
  'GUI Chess Game (C++)',
  'Metal Slug Clone (C++, OOP)',
  'Professional Text Editor',
  'HugeInteger & HugeFraction Libraries',
]

export const links = {
  github: 'https://github.com/SohaibSajid56',
  linkedin: 'https://linkedin.com/in/sohaib-sajid-8b5965332',
  email: 'sajidsohaib56@gmail.com',
  resume: '/resume/Sohaib-Sajid-Resume.pdf',
}
