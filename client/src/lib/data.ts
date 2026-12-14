// All source-of-truth content for the portfolio.
// Project images live in /me/images/projects/<id>.svg (generated locally,
// checked into the repo — no dependency on random web imagery).

export const IMG_BASE = `${import.meta.env.BASE_URL}images`;
export const projectImg = (id: string) => `${IMG_BASE}/projects/${id}.svg`;

// ---- Tech stack tiles ------------------------------------------------------

export const languages = [
  { name: 'Python', iconType: 'FaPython' },
  { name: 'TypeScript', iconType: 'SiTypescript' },
  { name: 'JavaScript', iconType: 'FaJsSquare' },
  { name: 'Java', iconType: 'FaJava' },
  { name: 'C++', iconType: 'SiCplusplus' },
];

export const frameworks = [
  { name: 'React.js', iconType: 'FaReact' },
  { name: 'Next.js', iconType: 'SiNextdotjs' },
  { name: 'Node.js', iconType: 'SiNodedotjs' },
  { name: 'Express.js', iconType: 'SiExpress' },
  { name: 'FastAPI', iconType: 'SiFastapi' },
  { name: 'Flask', iconType: 'SiFlask' },
  { name: 'Tailwind CSS', iconType: 'SiTailwindcss' },
  { name: 'Pandas', iconType: 'SiPandas' },
  { name: 'NumPy', iconType: 'SiNumpy' },
];

export const devTools = [
  { name: 'Git', iconType: 'FaGitAlt' },
  { name: 'GitHub', iconType: 'FaGithub' },
  { name: 'Docker', iconType: 'FaDocker' },
  { name: 'Kubernetes', iconType: 'SiKubernetes' },
  { name: 'Linux', iconType: 'FaLinux' },
  { name: 'Postman', iconType: 'SiPostman' },
  { name: 'OpenAI SDK', iconType: 'SiOpenai' },
  { name: 'Anthropic SDK', iconType: 'SiAnthropic' },
  { name: 'Gemini SDK', iconType: 'SiGoogle' },
  { name: 'n8n', iconType: 'SiN8N' },
  { name: 'CI/CD', iconType: 'FaTools' },
  { name: 'make.io', iconType: 'SiMake' },
];

export const cloudAndDb = [
  { name: 'AWS', iconType: 'FaAws' },
  { name: 'PostgreSQL', iconType: 'SiPostgresql' },
  { name: 'Supabase', iconType: 'SiSupabase' },
  { name: 'NeonDB', iconType: 'FaDatabase' },
  { name: 'MongoDB', iconType: 'SiMongodb' },
  { name: 'ChromaDB', iconType: 'FaDatabase' },
  { name: 'OpenSearch', iconType: 'FaSearch' },
  { name: 'Firebase', iconType: 'SiFirebase' },
  { name: 'Redis', iconType: 'SiRedis' },
];

// ---- Experience ------------------------------------------------------------

export const experiences = [
  {
    position: 'Forward Deployed Engineer (FDE)',
    company: 'Lyzr AI',
    location: 'Bangalore',
    period: 'Oct 2026 – Present',
    responsibilities: [
      'Took <span class="font-semibold">AI agents from development to production</span> for 3 enterprise clients, owning each deployment end to end',
      'Proactively built <span class="font-semibold">internal automation workflows</span> and an employee onboarding hub — a directory-style site for navigating the organization\'s tools and features',
      'Supported the <span class="font-semibold">FDE Collective</span>, Lyzr\'s sister community for forward deployed engineers'
    ],
    skills: ['AI Agents', 'Agentic Systems', 'Enterprise Deployment', 'Automation', 'Lyzr Agent Studio']
  },
  {
    position: 'Forward Deployed Engineer (FDE)',
    company: 'Plivo',
    location: 'Bangalore',
    period: 'Feb 2026 – Oct 2026',
    responsibilities: [
      'Developed <span class="font-semibold">AI-driven communication systems</span> — an IVR platform and an agentic query-resolution chatbot for enterprise workflows',
      'Built an internal <span class="font-semibold">RAG-based knowledge system</span> with ingestion pipelines and n8n automations — improving internal EDA efficiency by 25%',
      'Independently benchmarked <span class="font-semibold">8 voice AI vendors</span> (Deepgram, AssemblyAI, Speechmatics, Cartesia, Fish Audio, Inworld, Gnani, Vapi) against real Plivo PSTN calls — verifying vendor-published WER, latency and cost claims under production conditions'
    ],
    skills: ['Voice AI', 'RAG', 'n8n', 'IVR', 'Agentic Systems', 'PSTN Benchmarking']
  },
  {
    position: 'Product Dev & Engineering Intern',
    company: 'Kroolo AI',
    location: 'Bangalore',
    period: 'Jul 2025 – Nov 2025',
    responsibilities: [
      'Built a <span class="font-semibold">policy analyzer & generator</span> from scratch — processing 40+ policies at 90%+ accuracy and cutting manual review time by 40%',
      'Contributed features to <span class="font-semibold">Enterprise Search</span> on the Kroolo Platform, improving search response times by 30%'
    ],
    skills: ['Product Engineering', 'Full Stack', 'Enterprise Search', 'AI Integration']
  },
  {
    position: 'Prompt Engineering Intern',
    company: 'GetCreatr AI',
    location: 'Bangalore',
    period: 'May 2025 – Jul 2025',
    responsibilities: [
      'Developed and deployed <span class="font-semibold">5 end-to-end AI full-stack applications</span> using advanced prompting techniques — generating $3,000+ in client revenue',
      'Built <span class="font-semibold">portfolio projects on the Creatr platform</span> and assisted client engagements to improve app outreach'
    ],
    skills: ['Prompt Engineering', 'Full Stack', 'AI Applications', 'Client Delivery']
  },
  {
    position: 'Campus Ambassador',
    company: 'Coding Ninjas & GeeksforGeeks',
    period: '2023 – 2024',
    responsibilities: [
      'Drove <span class="font-semibold">lead-gen and community growth</span> on campus, running technical events end-to-end',
      'Organized <span class="font-semibold">coding workshops and mentor sessions</span> for peers',
    ],
    skills: ['Event Management', 'DevRel', 'Leadership']
  },
  {
    position: 'Tech Intern',
    company: 'Spawn Labs',
    location: 'Bangalore',
    period: 'May 2023 – Jun 2023',
    responsibilities: [
      'Built a <span class="font-semibold">full-stack application</span> alongside the founding team',
      'Set up <span class="font-semibold">hosting and version-control workflows</span>',
    ],
    skills: ['Full Stack', 'DevOps', 'Version Control']
  },
  {
    position: 'Member',
    company: 'PointBlank',
    period: '2022 – 2023',
    responsibilities: [
      'Helped organize <span class="font-semibold">technical workshops and hack nights</span> for the university',
      'Contributed to <span class="font-semibold">community outreach and student-education initiatives</span>',
    ],
    skills: ['Event Org', 'Community', 'Tech Education']
  }
];

// ---- Projects --------------------------------------------------------------

export type ProjectFilter = 'all' | 'ai' | 'web' | 'quantum' | 'opensource' | 'blockchain' | 'misc';

export interface Project {
  id: string;
  title: string;
  year: string;
  shortDescription: string;
  description: string;
  longDescription?: string;
  challenges: string;
  features: string[];
  techStack: string[];
  image: string;
  accent: [string, string];   // gradient stops for hero card in /arena
  categories: ProjectFilter[];
  githubLink?: string;
  demoLink?: string;
  metrics?: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    id: 'namma-events',
    title: 'Namma Events',
    year: '2026',
    shortDescription: 'Every Bengaluru tech event, in one place',
    description: 'A single-page directory of upcoming Bengaluru tech events, organised by domain and labelled by the platform you register on (Luma, Meetup, Konfhub, HasGeek, Unstop, Devfolio and more). It ships as a GitHub Pages site and as a Capacitor app (Android APK releases, plus an iOS project) with saved events, local-notification reminders, day plans and an Android home-screen widget, all on-device with no account. A second mode switches the whole app to Bengaluru running and fitness events.',
    challenges: 'The same event shows up on several platforms and listing sites, often with a stale date or a link to yet another directory. A dependency-free Python merge step cleans URLs, dedupes on URL and on normalised title plus date, applies per-crawl corrections, and drops any entry that still points at a listing site instead of the real registration page; events are marked Verified only when date and venue were confirmed on that page. Each source carries a daily, weekly or fortnightly cadence so a refresh only re-crawls what is due.',
    features: [
      'Filter by date, domain, registration platform and perks (swag, food, free entry)',
      'Verified / To confirm label on every listing, with direct registration links',
      'Find an event: paste a poster caption or invite to match it against the library',
      'Capacitor app: saved events, reminders, weekly digest, clash warnings and day plans',
      'In-app bring-your-own AI key fetch with primary, backup and last-resort slots',
      'Tech / Fitness mode toggle plus self-updating .ics calendar feeds',
    ],
    techStack: ['HTML/CSS/JavaScript', 'Python', 'Capacitor', 'GitHub Pages', 'GitHub Actions'],
    image: projectImg('namma-events'),
    accent: ['#9eef80', '#22d3ee'],
    categories: ['web', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/namma-events',
    demoLink: 'https://saqlainap.github.io/namma-events/',
  },
  {
    id: 'pishani',
    title: 'Pishani',
    year: '2026',
    shortDescription: 'Offline forehead guessing game with desi decks',
    description: 'Pishani (Persian for "forehead") is a Heads Up-style party game with desi and global decks: hold the phone to your forehead, nod down for correct, look up to pass. It runs fully offline as a PWA and an Android APK from one codebase, with no backend, no accounts and no telemetry. A quiz mode turns the phone into an autonomous quizmaster with a draining timer, and the whole thing is dressed in a zero-border-radius "Montgomery brutalist" UI.',
    challenges: 'A phone standing upright on a forehead sits exactly where device-orientation Euler angles hit gimbal lock, so tilt is read from the gravity vector instead. Early versions compared the raw z component, which made a look-up from a leaned-back forehead register far weaker than a nod down; converting gravity to screen pitch in degrees, measured from each player\'s calibrated resting angle, fixed that. A short hold, re-arm hysteresis and a rebound lock stop one wobbly nod from counting twice or firing a false pass, and the detector is pure logic unit-tested with synthetic sample streams.',
    features: [
      'Tilt or swipe play, with keyboard and on-screen buttons when there is no motion sensor',
      '17 decks from Indian movies and Bangalore to countries, most around 500 cards',
      'Quizmaster mode: A B C D or Reveal, solo KBC-style scoring, 5-second Blitz timer',
      'Shuffle bag so no word repeats until the deck is exhausted, even across rounds',
      'Fully offline PWA + Android APK with no backend, analytics or telemetry',
      'Brutalist design system in hand-written CSS, inline SVG deck art, synthesised Web Audio sound',
    ],
    techStack: ['React 19', 'TypeScript', 'Vite', 'Capacitor', 'PWA', 'Vitest'],
    image: projectImg('pishani'),
    accent: ['#fbd535', '#ec4899'],
    categories: ['web', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/pishani',
    demoLink: 'https://saqlainap.github.io/pishani/',
  },
  {
    id: 'resume-forge',
    title: 'Resume-Forge',
    year: '2026',
    shortDescription: 'Offline, ATS-safe résumé builder — 32 formats',
    description: 'An offline-first, ATS-safe résumé builder that ships 32 résumé formats, 3 cover-letter layouts, and a beta academic-CV template family — with no backend, no account, and no network call anywhere.',
    challenges: 'Most web résumé builders emit PDFs that are secretly images and Word files that are secretly HTML tables — both shred when an ATS parses them. Resume-Forge treats parseability as the primary constraint: PDFs go through the browser print pipeline so glyphs stay real, and Word files are constructed from the data model with native headings and bullets.',
    features: [
      '32 résumé formats + 3 cover-letter + 3 academic-CV templates',
      'Export as PDF / Word / PNG / LaTeX / Markdown / HTML',
      'Runs offline as a PWA + Android APK via Capacitor',
      'On-device job-description keyword matcher + one-page fit meter',
      'Server-less share links — profile compressed into URL hash',
      'JSON-Resume schema import in one click',
    ],
    techStack: ['React', 'TypeScript', 'Capacitor', 'PWA', 'IndexedDB'],
    image: projectImg('resume-forge'),
    accent: ['#d1e030', '#9eef80'],
    categories: ['web', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/resume-forge',
    demoLink: 'https://saqlainap.github.io/resume-forge/',
  },
  {
    id: 'codecity',
    title: 'CodeCity',
    year: '2026',
    shortDescription: 'A visual trust layer for AI coding agents',
    description: 'CodeCity renders the project an AI agent is working on as a living city in your browser — every file is a building, every agent action (write, edit, refactor, tool call) is a visible physical event happening to that building. Click any building for a plain-language explanation of what just happened and why.',
    challenges: 'Rendering has to be deterministic — if an LLM draws every frame, tokens burn and the picture hallucinates. Solved by separating the rendering (free, local, instant) from the explaining (LLM, on-demand, cheap) via a hook-driven event stream.',
    features: [
      'Live city view of the project the agent is editing',
      'Real-time streaming of PreToolUse / PostToolUse / Stop events',
      'Click-a-building → plain-language explanation of recent edits',
      'Dependency roads between buildings show blast radius at a glance',
      'One init command + localhost, no cloud',
    ],
    techStack: ['JavaScript', 'Canvas', 'Claude Code hooks', 'Node.js'],
    image: projectImg('codecity'),
    accent: ['#22d3ee', '#8b5cf6'],
    categories: ['ai', 'web', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/CodeCity',
  },
  {
    id: 'foundermap',
    title: 'FounderMap',
    year: '2026',
    shortDescription: 'Global aggregator of founder opportunities',
    description: 'A free, open-source, community-powered global aggregator of founder opportunities — every incubator, accelerator, grant and fellowship, no paywalls, no gatekeeping. An autonomous pipeline scrapes 5+ public sources every 72 hours, classifies each entry via an LLM agent, and validates community submissions with a legitimacy-scoring agent.',
    challenges: 'The big aggregators (YC, Techstars, ~50 well-known programs) capture 95% of applications, while thousands of regional and domain-specific programs go undiscovered. Existing indexes (GrantWatch, ProFellow, F6S) are paywalled or US-centric. FounderMap ships a globally-scoped, real-time source of truth on zero infra cost.',
    features: [
      'Autonomous 72-hour scrape → classify → validate pipeline',
      'Groq (Llama 3.3 70B) LLM classifier extracts type / stage / geo / equity',
      'Legitimacy-scoring agent gates community submissions (≥70 auto-approve)',
      'Filterable Next.js frontend backed by public Google Sheets JSON API',
      'GitHub Actions is the entire backend — zero infra cost',
    ],
    techStack: ['Next.js', 'Python', 'Groq', 'GitHub Actions', 'Google Sheets'],
    image: projectImg('foundermap'),
    accent: ['#fbd535', '#f97316'],
    categories: ['ai', 'web', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/FounderMap',
    demoLink: 'https://founder-map-six.vercel.app',
  },
  {
    id: 'iddc',
    title: 'IDDC',
    year: '2026',
    shortDescription: 'Intent-Driven Degradation Contracts for distributed systems',
    description: 'A declarative failure-topology framework for distributed systems. You author a `degradation.yaml` alongside your `deployment.yaml`, compile it into a verified binary, and the runtime enforces it continuously — automatically adjusting replicas, feature flags and write queues as signals cross thresholds. A human gate blocks dangerous transitions until an operator approves.',
    challenges: 'Service degradation is reactive by default — engineers discover what their system does under load at 3 AM, mid-incident. Runbooks go stale, on-call responders make inconsistent calls, features get disabled in different orders every time. IDDC moves the contract to design time and lets the compiler catch gaps, contradictions and dependency cycles in CI instead of production.',
    features: [
      'Declarative degradation.yaml DSL — tiers, signals, human gates',
      'Compiler validates intent + catches contradictions in CI',
      'Runtime engine enforces continuously across replicas / flags / queues',
      'Human-gate transitions with configurable timeout + fallback policy',
      'Emits a signed .dg binary the runtime can verify',
    ],
    techStack: ['Go', 'YAML DSL', 'Kubernetes', 'Prometheus'],
    image: projectImg('iddc'),
    accent: ['#0ea5e9', '#22c55e'],
    categories: ['opensource', 'misc'],
    githubLink: 'https://github.com/SAQLAINAP/Intent-Driven-Degradation-Contract',
  },
  {
    id: 'gitclaw-agent',
    title: 'GitClaw',
    year: '2026',
    shortDescription: 'AI PR-review agent — 5-provider fallback, signed audit log',
    description: 'A senior engineer embedded in your git workflow. GitClaw reviews every pull request for security, quality and compliance — narrates the diff in plain English, scores 4 quality dimensions, cites OWASP/CVE/NIST/ESLint on every HIGH finding, and posts a structured GitHub comment. Everything lives in git.',
    challenges: 'Making an agentic reviewer that is actually operable in prod: full observability (OTel traces, structured NDJSON logs, p50/p95/p99 latency), drift detection (rolling reviews vs baseline), Ed25519-signed tamper-evident audit entries, and a 5-provider LLM fallback chain so a single vendor outage never blocks the release train.',
    features: [
      'Reviews for security (secrets, SQLi, broken auth, unsafe deps)',
      'Scores complexity / test-gap / duplication / maintainability (0–100)',
      'Ed25519-signed audit log — tamper-evident compliance artifact',
      'OTel trace spans + daily NDJSON logs at DEBUG/INFO/WARN/ERROR',
      'Drift detection + self-health monitor every 5 reviews',
      '5-provider fallback: Anthropic → OpenAI → Groq → NVIDIA NIM → Gemini',
      'Human-in-the-loop escalation for auth / payments / DB migrations',
    ],
    techStack: ['Node.js', 'Anthropic SDK', 'OpenTelemetry', 'GitHub Actions', 'Ed25519'],
    image: projectImg('gitclaw-agent'),
    accent: ['#a855f7', '#ec4899'],
    categories: ['ai', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/GitClaw-Agent',
  },
  {
    id: 'trackback',
    title: 'TrackBack',
    year: '2026',
    shortDescription: 'Local-first course tracker — PWA + Android APK',
    description: 'A calm, local-first tracker for the YouTube courses you are actually working through — lesson-by-lesson progress, markdown notes, image and voice attachments, flair tags and study streaks, all stored on-device with no account required. It ships as an installable PWA and a Capacitor Android APK, with optional email/password sign-in and background cross-device sync through Supabase.',
    challenges: 'The app had to work offline yet still sync across devices without ever blocking the UI on the network. IndexedDB (via Dexie) is the source of truth: every write marks its row dirty, and a debounced background job pushes dirty rows then pulls remote ones, resolving conflicts Last-Write-Wins on updatedAt, while media blobs go to Supabase Storage and are lazy-downloaded elsewhere. The Android APK is built entirely in GitHub Actions, so no local Android toolchain is needed.',
    features: [
      'Bundled course tracks — DSA, System Design, DevOps, Deep Learning and more',
      'Embedded YouTube player that auto-completes a lesson on video end',
      'Per-lesson markdown notes, image gallery and voice memos',
      'Flair tags feeding a cross-course revision queue',
      'Streak heatmap, completion ring and projected finish date',
      'Optional Supabase sync + full JSON and media backup export/import',
    ],
    techStack: ['React', 'TypeScript', 'Dexie (IndexedDB)', 'Supabase', 'Capacitor', 'PWA'],
    image: projectImg('trackback'),
    accent: ['#22d3ee', '#8b5cf6'],
    categories: ['web', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/TrackBack',
  },
  {
    id: 'bobcall',
    title: 'BobCall',
    year: '2026',
    shortDescription: 'Approve your coding agent\'s tool calls from your phone',
    description: 'BobCall turns Bob IDE\'s tool-approval prompts into notification cards on a mobile PWA, so an agent session can keep running while you are away from the desk. A PreToolUse hook posts each tool call to a small local relay, which fans it out to every connected phone over SSE and holds the request open until you tap Approve Once, Approve for Task, or Reject.',
    challenges: 'A hook is a short-lived process that has to block the agent until a human on another device answers, without ever leaving the session stuck. Solved with a long-poll relay: each request is a promise held in memory with a 2-minute timer that defaults to reject, the hook\'s own fetch timeout sits slightly above that, and the hook fails open if the relay is unreachable so a network hiccup cannot freeze the session. Freshly connected clients get all still-pending requests replayed, so opening the app late does not miss a prompt.',
    features: [
      'PreToolUse hook blocks each tool call until a decision arrives',
      'Express relay streams pending / resolved / expired events over SSE',
      'Approve Once, Approve for Task (per-tool, per-session auto-approve), Reject',
      '2-minute timeout defaults to reject; hook fails open if relay is down',
      'Multi-device fan-out — first phone to respond wins',
      'Vite PWA plus Capacitor Android APK built by GitHub Actions on tag',
    ],
    techStack: ['JavaScript', 'Node.js', 'Express', 'Server-Sent Events', 'Vite PWA', 'Capacitor'],
    image: projectImg('bobcall'),
    accent: ['#f97316', '#fbd535'],
    categories: ['ai', 'web'],
    githubLink: 'https://github.com/SAQLAINAP/BobCall',
  },
  {
    id: 'news-pod',
    title: 'News-Pod',
    year: '2024',
    shortDescription: 'Quantum-ML powered news aggregator',
    description: 'A Quantum Machine Learning enabled journal-data aggregator/analyzer for curated digital content. Uses hybrid classical-quantum pipelines to personalize feeds while keeping user data local.',
    longDescription: 'News-Pod ingests journalistic content from multiple feeds, embeds articles using classical transformer encoders, and re-ranks results with a small variational quantum circuit trained on user-feedback signals. The quantum layer is simulated with Cirq during training and runs on IBM Quantum sandboxes for the final re-rank step.',
    challenges: 'Making quantum circuits behave predictably in a production pipeline. We built a fallback path that gracefully degrades to a pure-classical re-ranker whenever the quantum backend is queued or unavailable.',
    features: [
      'Hybrid classical + variational-quantum re-ranking',
      'Personalized daily briefings, on-device preference store',
      'Analytics dashboard with topic-drift visualisation',
      'Responsive PWA build, works offline',
      'Zero third-party trackers'
    ],
    techStack: ['TensorFlow', 'Cirq', 'Qiskit', 'LAMBEQ', 'Python', 'FastAPI'],
    image: projectImg('news-pod'),
    accent: ['#8b5cf6', '#22d3ee'],
    categories: ['ai', 'quantum'],
    githubLink: 'https://github.com/SAQLAINAP/NewsPod',
    metrics: [
      { label: 'Re-rank uplift', value: '+18% CTR' },
      { label: 'Latency', value: '<220ms p95' },
    ]
  },
  {
    id: 'spam-detection',
    title: 'DistilBERT Spam Detector',
    year: '2024',
    shortDescription: 'Transformer-based spam classifier',
    description: 'A fine-tuned DistilBERT model that classifies SMS / chat messages as spam or ham with 94% accuracy — served through a lightweight Flask + FastAPI shim.',
    longDescription: 'The training pipeline handles class imbalance with focal loss and dynamic re-sampling. Inference is exposed through a REST endpoint that also supports CSV batch mode for offline dataset scoring.',
    challenges: 'Class imbalance in the training data and keeping real-time latency under 100ms on CPU. Solved with focal loss + ONNX-runtime quantization.',
    features: [
      'Fine-tuned DistilBERT, 94% F1',
      'Real-time single-message classification',
      'Batch CSV scoring for datasets',
      'ONNX-quantized inference on CPU',
      'Drop-in Flask / FastAPI integration'
    ],
    techStack: ['PyTorch', 'Transformers', 'HuggingFace', 'ONNX', 'NLP'],
    image: projectImg('spam-detection'),
    accent: ['#f472b6', '#a855f7'],
    categories: ['ai'],
    metrics: [
      { label: 'F1', value: '0.94' },
      { label: 'CPU inference', value: '<95ms' },
    ]
  },
  {
    id: 'densa-app',
    title: 'DENSA',
    year: '2024',
    shortDescription: 'Scalable Dockerized news aggregator',
    description: 'A scalable, containerised news aggregation system that scrapes 30+ BBC daily headlines and automates email delivery to subscribers with 90%+ reliability.',
    challenges: 'Building a scraper resilient to layout changes across sources while keeping delivery latency low. Solved with a small "layout-fingerprint" cache and APScheduler backoff.',
    features: [
      'Multi-source scraping, 30+ feeds',
      'APScheduler-based email delivery',
      'SQLite / PostgreSQL storage layer',
      'Dockerized, one-command deploy',
      '90%+ delivery reliability'
    ],
    techStack: ['Flask', 'BeautifulSoup', 'APScheduler', 'Docker', 'PostgreSQL'],
    image: projectImg('densa-app'),
    accent: ['#22d3ee', '#3b82f6'],
    categories: ['web', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/DENSA',
    metrics: [
      { label: 'Reliability', value: '90%+' },
      { label: 'Query time', value: '-30%' },
    ]
  },
  {
    id: 'architectural-ai-gemini',
    title: 'Architectural AI Agent',
    year: '2025',
    shortDescription: 'Floor plans + material estimation + NBC/BBMP/Vastu checks',
    description: 'An architecture-focused AI agent that generates automated floor plans, material estimations and cost breakdowns — and validates every design against NBC, BBMP and Vastu compliance rules before handoff.',
    challenges: 'Reconciling three different rule systems (statutory NBC, municipal BBMP, cultural Vastu) into a single validation pass without producing contradictory verdicts. Solved with a rule-priority ladder + explicit conflict-surfacing UI.',
    features: [
      'Automated floor-plan generation from a brief',
      'Material estimation + cost breakdown per plan',
      'NBC / BBMP / Vastu compliance validator',
      'Supabase-persisted project versioning',
    ],
    techStack: ['React', 'TypeScript', 'Gemini AI', 'Supabase'],
    image: projectImg('architectural-ai-gemini'),
    accent: ['#f59e0b', '#ef4444'],
    categories: ['ai', 'web'],
    githubLink: 'https://github.com/SAQLAINAP/Architectural-AI-Gemini',
    demoLink: 'https://architectural-ai-gemini.vercel.app',
  },
  {
    id: 'refashion-nft',
    title: 'Refashion NFT',
    year: '2024',
    shortDescription: 'Sustainable-fashion NFT marketplace',
    description: 'An on-chain marketplace for tokenised sustainable-fashion pieces. Creators mint pieces; buyers get provenance tracking baked into the smart contract.',
    challenges: 'Keeping gas fees sane for non-crypto natives. Batched minting + optimistic UX solved most of the friction.',
    features: [
      'ERC-721 minting & trading',
      'Wallet connect (MetaMask / WalletConnect)',
      'IPFS-pinned assets',
      'Provenance history per piece'
    ],
    techStack: ['Solidity', 'Ethereum', 'React', 'Web3.js', 'IPFS'],
    image: projectImg('refashion-nft'),
    accent: ['#10b981', '#14b8a6'],
    categories: ['blockchain'],
    githubLink: 'https://github.com/SAQLAINAP/Refashion_NFT'
  },
  {
    id: 'sentiment-analysis',
    title: 'Sentiment Analysis Suite',
    year: '2024',
    shortDescription: 'Comparative NLP sentiment classifier',
    description: 'A benchmarking harness that trains and compares classical ML (NB, SVM, LR) against fine-tuned transformers on the same sentiment corpora.',
    challenges: 'Handling sarcasm, mixed-language input and domain shift. Best results came from a distilRoBERTa base with domain-adaptive continued pre-training.',
    features: [
      'Unified preprocessing pipeline',
      'Six comparable models, one CLI',
      'Confusion-matrix + calibration plots',
      'Reproducible seeds & configs'
    ],
    techStack: ['Python', 'NLTK', 'Scikit-learn', 'Transformers', 'Matplotlib'],
    image: projectImg('sentiment-analysis'),
    accent: ['#f43f5e', '#f97316'],
    categories: ['ai'],
    githubLink: 'https://github.com/SAQLAINAP/Sentiment_Analysis/tree/master'
  },
  {
    id: 'poligap',
    title: 'PoliGap',
    year: '2025',
    shortDescription: 'AI compliance & contract analysis system',
    description: 'An AI-powered compliance and contract analysis system that detects risks, policy gaps and deviations in minutes — with automated redlining workflows built for legal + policy teams.',
    challenges: 'Getting deterministic, defensible outputs from an LLM on high-stakes legal text. Solved with a Portkey-gated model layer, structured Pydantic contracts on every extraction, and per-clause citations back into the source document.',
    features: [
      'Risk, policy-gap and deviation detection in minutes',
      'Automated redlining workflow with reviewer sign-off',
      'Portkey-gated model layer for reliability + cost control',
      'OAuth-protected multi-tenant workspaces',
    ],
    techStack: ['FastAPI', 'Next.js', 'GraphQL', 'Portkey', 'Supabase', 'OAuth'],
    image: projectImg('poligap'),
    accent: ['#3b82f6', '#8b5cf6'],
    categories: ['ai', 'web'],
    githubLink: 'https://github.com/SAQLAINAP/Poligap',
  },
  {
    id: 'safeclick',
    title: 'SafeClick',
    year: '2025',
    shortDescription: 'Real-time phishing detection engine (<10s)',
    description: 'A real-time phishing detection engine that classifies a target URL in under 10 seconds using NVIDIA Meta Maverick — Docker-deployed for scalable cross-browser performance.',
    challenges: 'Keeping latency under 10 seconds end-to-end while still doing full page-content + SERP-context analysis, not just URL heuristics. Solved with parallel fetch + Maverick inference and a SERPAPI-backed reputation cross-check.',
    features: [
      'Sub-10s classify pipeline (fetch → analyse → verdict)',
      'NVIDIA Meta Maverick as the primary classifier',
      'SERPAPI reputation cross-check',
      'Dockerised — cross-browser deploy in one command',
    ],
    techStack: ['Python', 'Flask', 'NVIDIA Maverick', 'SERPAPI', 'Docker'],
    image: projectImg('safeclick'),
    accent: ['#eab308', '#f97316'],
    categories: ['ai', 'web'],
    githubLink: 'https://github.com/SAQLAINAP/SafeClick'
  },
  {
    id: 'devguardian',
    title: 'DevGuardian',
    year: '2024',
    shortDescription: 'Secrets & dependency scanner for devs',
    description: 'CLI + Git-hooks tool for scanning secrets, insecure dependencies, and drift in developer-machine configuration.',
    challenges: 'Zero-friction integration into existing dev workflows. Solved by shipping opt-in git-hooks + a pre-commit config so it becomes invisible after setup.',
    features: [
      'Regex + entropy secret scanning',
      'Dependency CVE lookup',
      'Configurable rule packs',
      'CLI + pre-commit hook'
    ],
    techStack: ['Python', 'Bash', 'Git Hooks'],
    image: projectImg('devguardian'),
    accent: ['#64748b', '#0ea5e9'],
    categories: ['misc', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/DevGuardian'
  },
  {
    id: 'fuel-cal',
    title: 'Fuel Calculator',
    year: '2023',
    shortDescription: 'Fuel cost + emissions estimator',
    description: 'A minimalist web app that estimates fuel spend, mileage and CO₂ footprint for planned trips — with vehicle-model presets and regional pricing.',
    challenges: 'Keeping the math accurate across fuel types + regions while keeping the UI stupid-simple.',
    features: [
      'Fuel consumption & cost math',
      'CO₂ emission estimates',
      'Multi-vehicle side-by-side compare',
      'Trip-planning presets'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    image: projectImg('fuel-cal'),
    accent: ['#84cc16', '#22c55e'],
    categories: ['web'],
    githubLink: 'https://github.com/SAQLAINAP/Fuel-Cal',
    demoLink: 'https://saqlainap.github.io/Fuel-Cal/',
  },
  {
    id: 'bail-reckoner',
    title: 'Bail Reckoner',
    year: '2024',
    shortDescription: 'Auto-estimate bail via IPC / BNS / BSS — 85% faster review',
    description: 'A legal-tech platform that auto-estimates bail using the IPC, BNS and BSS — cutting legal review by 85%. Includes an AI legal assistant and multilingual support for Indian audiences.',
    challenges: 'Encoding three overlapping legal provisions (IPC, BNS, BSS + amendments) into a rules engine that stays maintainable as laws evolve. Solved with a versioned rule pack + a diff-viewer for amendments.',
    features: [
      'Rules engine over IPC / BNS / BSS with versioned amendments',
      'AI legal assistant for bail-related queries',
      'Legal-database integration',
      'Multilingual support for Indian users',
    ],
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    image: projectImg('bail-reckoner'),
    accent: ['#f97316', '#facc15'],
    categories: ['ai', 'web'],
  },
  {
    id: 'speech-spam',
    title: 'Speech Spam Detector',
    year: '2025',
    shortDescription: 'Real-time voice-spam classifier',
    description: 'Streams audio over WebRTC, transcribes with a local Whisper variant, and classifies whether the utterance is spam / scam speech in near real-time.',
    challenges: 'Running transcription + classification with sub-second latency on modest hardware — Whisper-small + INT8 quantization was the sweet spot.',
    features: [
      'WebRTC audio streaming',
      'Whisper-small local transcription',
      'NLP spam classifier head',
      '85%+ detection accuracy',
      'Dockerized for one-command deploy'
    ],
    techStack: ['Python', 'TensorFlow', 'Whisper', 'Flask', 'WebRTC', 'Docker'],
    image: projectImg('speech-spam'),
    accent: ['#a855f7', '#ec4899'],
    categories: ['ai'],
    githubLink: 'https://github.com/SAQLAINAP/Real-Time-Speech-Spam-Detection-System'
  },
  {
    id: 'bangalore-atlas',
    title: 'Bangalore Atlas',
    year: '2026',
    shortDescription: 'A living map of Bangalore, coded from love',
    description: 'A hobby data-viz project mapping the neighborhoods, transit corridors and everyday textures of Bangalore — the city I built my career in.',
    challenges: 'Geospatial rendering that stays performant on a laptop while remaining pretty enough to explore.',
    features: [
      'Vector tilesets of Bangalore',
      'Layered lens: transit / food / green cover',
      'Deck.gl + MapLibre pipeline',
      'Story-scroll narration mode'
    ],
    techStack: ['MapLibre', 'Deck.gl', 'React', 'TypeScript'],
    image: projectImg('bangalore-atlas'),
    accent: ['#0ea5e9', '#22c55e'],
    categories: ['web', 'misc'],
    githubLink: 'https://github.com/SAQLAINAP/bangalore-atlas'
  }
];

// ---- Education ------------------------------------------------------------

export const education = [
  {
    institution: 'Dayananda Sagar College of Engineering, Bangalore',
    degree: 'Bachelor of Engineering — Artificial Intelligence & Machine Learning',
    period: '2022 – 2026',
    gpa: '9.25 / 10.0'
  }
];

// ---- Certifications -------------------------------------------------------

export const certifications = [
  {
    title: 'Cloud Native Training Foundation',
    description: 'Deep training in cloud-native technologies — Kubernetes, Docker, ArgoCD, OpenTelemetry, container-orchestration patterns and CI/CD design.',
    period: 'Feb 2024 – Present',
    achievement: 'LiFT Scholar',
    issuer: 'Linux Foundation'
  },
  {
    title: 'Kubernetes and Cloud Native Associate (KCNA)',
    description: 'Foundational Kubernetes + cloud-native ecosystem competency: architecture, orchestration, observability, application delivery.',
    period: 'Aug 2025',
    achievement: 'Certified Associate',
    issuer: 'Cloud Native Computing Foundation (CNCF)'
  },
  {
    title: 'Quantum Computing Fundamentals',
    description: 'Quantum algorithms, cryptography and quantum-AI applications, hands-on with Cirq, Qiskit, QNLP and Quantum ML.',
    period: 'Jan 2024 – Present',
    achievement: 'Google-IBM Scholar',
    issuer: 'QubitxQubit — The Coding School'
  },
  {
    title: 'Computer Science Fundamentals (CS50)',
    description: 'Data structures, algorithms, systems thinking and computational-thinking primitives — Harvard\'s flagship CS course.',
    period: 'Feb 2023',
    achievement: 'CS50 Graduate',
    issuer: 'Harvard University'
  }
];

// ---- Achievements ---------------------------------------------------------

export const scholarships = [
  {
    title: 'Shubhra Kar Linux Foundation Scholar — 2026',
    description: 'Awarded the CNCF × Linux Foundation Shubhra Kar scholarship again in 2026 for continued open-source and cloud-native contributions.',
    icon: 'medal',
    date: '2026'
  },
  {
    title: 'Shubhra Kar Linux Foundation Scholar — 2023',
    description: 'First award of the Shubhra Kar / Linux Foundation scholarship for open-source and Linux-systems work.',
    icon: 'medal',
    date: '2023'
  },
  {
    title: 'Google-IBM-QubitxQubit Quantum Computing Scholar',
    description: 'Selected for the Google/IBM quantum-computing scholar cohort for research and applied QML projects.',
    icon: 'atom',
    date: '2023'
  },
  {
    title: 'AI-ML Campus Scholarship',
    description: 'Awarded for sustained academic performance in AI/ML coursework at DSCE.',
    icon: 'robot',
    date: '2023'
  }
];

export const technicalAchievements = [
  {
    title: 'Future of Work × Kroolo Hackathon',
    status: 'Winner',
    date: 'Jun 2025',
    description: 'Built an AI solution for future-of-work automation — winner across all-India teams.',
    tags: ['AI', 'FutureOfWork']
  },
  {
    title: 'Kaspersky × MAHE Hackathon',
    status: 'Winner',
    date: 'Nov 2025',
    description: 'Pan-India cybersecurity + tech hackathon hosted at Manipal by Kaspersky.',
    tags: ['Cybersecurity', 'National']
  },
  {
    title: 'GetCreatr Vibe-Coding Showdown',
    status: 'Winner',
    date: 'Mar 2025',
    description: 'Rapid-prototyping "vibe coding" sprint — shipped fastest cleanest build.',
    tags: ['Coding', 'Prototyping']
  },
  {
    title: 'Inter-continental AI Agents Hackathon × August AI',
    status: 'Winner',
    date: 'Nov 2024',
    description: 'Global AI-agents hackathon with August AI — end-to-end agentic workflow.',
    tags: ['AI', 'Agents']
  },
  {
    title: 'CodeRush — Genesis (DSCE)',
    status: 'Winner',
    date: 'Sep 2025',
    description: 'Winner at the flagship coding sprint of DSCE Genesis.',
    tags: ['Coding', 'Campus']
  },
  {
    title: 'AI Agents Quiz — BTW',
    status: 'Winner',
    date: 'Aug 2026',
    description: 'Top score in the BTW community AI-agents theory + practice quiz.',
    tags: ['AI', 'Agents']
  },
  {
    title: 'Case-Study Contest — WeSrijan (Welingkar)',
    status: 'Winner',
    date: 'Apr 2025',
    description: 'Winning entry at the WeSrijan case-study contest, Welingkar Institute.',
    tags: ['Business', 'CaseStudy']
  },
  {
    title: 'Nano Hackathon w/ GitHub Copilot',
    status: 'Winner',
    date: 'Dec 2025',
    description: 'Copilot-powered nano-hackathon at the GitHub Universe \'25 recap.',
    tags: ['GitHub', 'Copilot']
  },
];

export const entrepreneurialAchievements = [
  { title: 'WeSrijan by Welingkar WeSchool', status: 'Winner', date: '2024', description: 'Awarded for a standout entrepreneurial concept + business plan.' },
  { title: 'Algorand India Accelerator', status: 'Finalist', description: 'Selected for the Algorand India accelerator cohort.' },
  { title: 'Conquest (BITS Pilani)', status: 'Finalist', description: 'Finalist at one of India\'s largest campus startup conclaves.' },
  { title: 'Xartup Fellowship', status: 'Finalist', date: '2023', description: 'Recognized for early startup potential in the Xartup fellowship.' }
];

// ---- Contact --------------------------------------------------------------

export const contact = {
  email: 'saqlainahmed302@gmail.com',
  github: 'https://github.com/SAQLAINAP',
  githubHandle: 'github.com/SAQLAINAP',
  linkedin: 'https://www.linkedin.com/in/saqlain-ahmed-p-sap/',
  linkedinHandle: 'linkedin.com/in/saqlain-ahmed-p-sap',
  linktree: 'https://linktr.ee/saqlainap',
};
