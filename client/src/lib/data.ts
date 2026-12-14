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
    description: 'CodeCity renders the project an AI agent is working on as a living city in your browser — every file is a building, every agent action (write, edit, read, tool call) is a visible physical event happening to that building. Click any building to see its import roads and blast radius; changed files turn amber as your review queue, and rule-based heuristics flag risky churn.',
    challenges: 'Rendering has to be deterministic — if an LLM draws every frame, tokens burn and the picture hallucinates. Solved by keeping the renderer as deterministic hand-written Canvas 2D fed by a hook-driven event stream, with risk flagged by rules rather than a model — no LLM in the draw loop.',
    features: [
      'Live city view of the project the agent is editing',
      'Real-time streaming of PostToolUse hook events over SSE',
      'Click a building to light its import roads and list its blast radius in both directions',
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
    description: 'A free, open-source, community-powered global aggregator of founder opportunities — every incubator, accelerator, grant and fellowship, no paywalls, no gatekeeping. An autonomous pipeline scrapes 4 public sources (Hacker News, Reddit, F6S, Devpost) every 72 hours, classifies each entry via an LLM agent, and validates community submissions with a legitimacy-scoring agent.',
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
    description: 'A declarative failure-topology framework for distributed systems. You author a `degradation.yaml` alongside your `deployment.yaml`, compile it into a validated `.dg` bundle, and the runtime enforces it continuously — automatically adjusting replicas, feature flags and write queues as signals cross thresholds. A human gate blocks dangerous transitions until an operator approves.',
    challenges: 'Service degradation is reactive by default — engineers discover what their system does under load at 3 AM, mid-incident. Runbooks go stale, on-call responders make inconsistent calls, features get disabled in different orders every time. IDDC moves the contract to design time and lets the compiler catch gaps, contradictions and dependency cycles in CI instead of production.',
    features: [
      'Declarative degradation.yaml DSL — tiers, signals, human gates',
      'Compiler validates intent + catches contradictions in CI',
      'Runtime engine enforces continuously across replicas / flags / queues',
      'Human-gate transitions with configurable timeout + fallback policy',
      'Emits a gob-encoded .dg bundle carrying a SHA-256 checksum of the source policy',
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
    shortDescription: 'AI PR-review agent — 5-provider chain, git-committed audit log',
    description: 'A senior engineer embedded in your git workflow. GitClaw reviews every pull request for security, quality and compliance — narrates the diff in plain English, scores 4 quality dimensions, cites OWASP/CVE/NIST/ESLint on every HIGH finding, and posts a structured GitHub comment. Everything lives in git.',
    challenges: 'Making an agentic reviewer you can actually inspect after the fact: every run appends an audit entry, an OTel-compatible trace span and structured NDJSON logs, then commits them back to the repo. A health check computes p50/p95/p99 latency, cost and escalation rate from recent spans, drift detection compares the last 10 reviews against a baseline built from the first 10, and a 5-provider chain picks the first LLM whose API key is configured.',
    features: [
      'Reviews for security (secrets, SQLi, broken auth, unsafe deps)',
      'Scores complexity / test-gap / duplication / maintainability (0–100)',
      'Append-only JSONL audit log with a 0–100 risk score, committed to the repo',
      'OTel-compatible trace spans + daily NDJSON logs at DEBUG/INFO/WARN/ERROR',
      'Self-health monitor every 5 reviews, drift detection every 10',
      '5-provider chain by API key: Anthropic → OpenAI → Groq → NVIDIA NIM → Gemini',
      'Human-in-the-loop escalation for auth / payments / DB migrations',
    ],
    techStack: ['Node.js', 'gitclaw SDK', 'OTel-compatible traces', 'GitHub Actions', 'GitHub REST API'],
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
    shortDescription: 'Quantum-NLP topic tagging for science headlines',
    description: 'A Quantum NLP prototype that scrapes science headlines from ScienceDaily with BeautifulSoup and sorts them into 13 topic labels. A small Streamlit app runs a lambeq sentence-to-circuit pipeline and exports the results as CSV, while a companion notebook builds a classical TF-IDF + SVM baseline.',
    longDescription: 'The Streamlit script cleans each headline with NLTK, parses it into a string diagram with lambeq\'s Bobcat parser, and maps it to a parameterised circuit through an IQP ansatz, with a pytket model set up on the Qiskit Aer simulator. The notebook builds the TF-IDF + linear SVM baseline and experiments with Cirq circuits that encode features as Ry rotations and X gates — it is an exploratory prototype: the quantum model is not trained, and placeholder labels stand in for a hand-labelled dataset.',
    challenges: 'Getting free-form news headlines into a form a quantum circuit can consume. Titles are stripped of stop-words and parsed into string diagrams with lambeq before being turned into IQP circuits, and a classical TF-IDF + SVM classifier was built alongside in the notebook as a baseline to compare the quantum encoding against.',
    features: [
      'ScienceDaily headline scraping with BeautifulSoup',
      'lambeq QNLP pipeline — Bobcat parser + IQP ansatz',
      'pytket model on the Qiskit Aer simulator backend',
      'Classical TF-IDF + linear SVM baseline in a notebook',
      'Cirq experiments encoding features as Ry rotations and X gates',
      'Streamlit UI with CSV export of categorised titles',
    ],
    techStack: ['Python', 'lambeq', 'Cirq', 'pytket · Qiskit Aer', 'scikit-learn', 'Streamlit'],
    image: projectImg('news-pod'),
    accent: ['#8b5cf6', '#22d3ee'],
    categories: ['ai', 'quantum'],
    githubLink: 'https://github.com/SAQLAINAP/NewsPod',
    metrics: [{ label: 'Topic labels', value: '13' }],
  },
  {
    id: 'densa-app',
    title: 'DENSA',
    year: '2024',
    shortDescription: 'Dockerized BBC headlines email subscription app',
    description: 'A small Flask app that scrapes up to 30 headlines from BBC News and emails them to everyone on its subscriber list on an APScheduler schedule. Visitors subscribe through a simple landing page, addresses are stored in SQLite, and the whole thing runs from a Dockerfile and docker-compose setup.',
    challenges: 'The scrape-and-send job had to run on a timer inside the same process as the web app without blocking the subscribe page. An APScheduler BackgroundScheduler runs the job inside the Flask app context so it can read subscribers from SQLite, scrape BBC News once and mail each address through Flask-Mail. A failed scrape falls back to a placeholder message and a failed send is logged per recipient, so one bad address does not stop the rest.',
    features: [
      'BBC News headline scraping (top 30) with BeautifulSoup',
      'APScheduler-based email delivery via Flask-Mail',
      'SQLite subscriber store via Flask-SQLAlchemy',
      'Subscribe landing page with duplicate-email check',
      'HTML email with the headlines attached as a text file',
      'Dockerfile + docker-compose setup',
    ],
    techStack: ['Flask', 'BeautifulSoup', 'APScheduler', 'Flask-Mail', 'SQLite', 'Docker'],
    image: projectImg('densa-app'),
    accent: ['#22d3ee', '#3b82f6'],
    categories: ['web', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/DENSA',
    metrics: [{ label: 'Headlines per email', value: 'up to 30' }],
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
    shortDescription: 'Garment and discount-voucher NFTs on Aptos',
    description: 'A Move smart contract on Aptos that mints Garment NFTs and Discount-voucher NFTs for sustainable fashion, paired with a minimal React dApp. You connect a Petra wallet on Testnet, create a collection once per account, mint by garment ID or discount percentage, and see your mint counts read back from on-chain view functions.',
    challenges: 'There is no backend, so the contract has to be the only source of truth. It rejects a second collection for the same account, garment IDs of zero and discount percentages outside 1–100, keeps per-account mint counters in a resource, and emits an event for every collection and mint. The frontend waits for each transaction to confirm before re-reading stats through the view functions, so the counts shown come from chain state.',
    features: [
      'Garment NFT minting by numeric ID — Aptos token objects',
      'Discount-voucher NFTs (1–100%) validated on-chain',
      'Petra wallet connect on Aptos Testnet via window.aptos',
      'Per-account mint stats from on-chain view functions',
      'Events for collection creation and each mint',
      '4 Move unit tests — collection, both mints, invalid discount',
    ],
    techStack: ['Move', 'Aptos', 'React', 'Aptos TS SDK', 'Petra Wallet'],
    image: projectImg('refashion-nft'),
    accent: ['#10b981', '#14b8a6'],
    categories: ['blockchain'],
    githubLink: 'https://github.com/SAQLAINAP/Refashion_NFT/tree/master',
  },
  {
    id: 'sentiment-analysis',
    title: 'Sentiment Analysis App',
    year: '2024',
    shortDescription: 'Tweet sentiment classifier — Flask API + Streamlit UI',
    description: 'A small end-to-end sentiment app: a Flask API trains a TF-IDF text classifier on a labelled tweet CSV and serves predictions to a Streamlit frontend. The training routine fits logistic regression (SGD) and Multinomial Naive Bayes side by side and saves whichever is more accurate on a 20% test split. A Dockerfile and Kubernetes deployment + service manifests are included for the Streamlit side.',
    challenges: 'Getting a usable classifier out of a plain labelled tweet file with classical models only. The backend cleans each tweet (URL and punctuation stripping, English stopword removal, Snowball stemming), triples the data with a WordNet synonym-replacement copy and a random word-swap copy, then trains both models in mini-batches with partial_fit and saves the more accurate one as a single joblib pipeline.',
    features: [
      'Text cleaning — URL/punctuation strip, stopword removal, Snowball stemming',
      'WordNet synonym-replacement + random-swap augmentation',
      'Logistic regression (SGD) vs Naive Bayes — best one is saved',
      'Flask API: /api/predict, /api/train (retrain), /api/data',
      'Streamlit page for typing text and getting a Positive / Negative verdict',
      'Dockerfile + Kubernetes deployment and service manifests',
    ],
    techStack: ['Python', 'Scikit-learn', 'NLTK', 'Flask', 'Streamlit', 'Docker'],
    image: projectImg('sentiment-analysis'),
    accent: ['#f43f5e', '#f97316'],
    categories: ['ai'],
    githubLink: 'https://github.com/SAQLAINAP/Sentiment_Analysis/tree/master',
  },
  {
    id: 'poligap',
    title: 'PoliGap',
    year: '2025',
    shortDescription: 'AI compliance & contract review workspace',
    description: 'An AI compliance and contract review app built on a Kroolo enterprise-search frontend (team fork). Upload a policy, pick from 40 frameworks — HIPAA, GDPR, SOC 2, DPDP Act, EU AI Act and more — and get a per-standard score with gaps, critical issues and suggested fixes. A contract-review screen walks template → upload → highlighted gaps → inline diff; that screen still runs on sample data, with a Gemini clause-check route built alongside it.',
    challenges: 'LLM output on policy documents is unreliable in two places: text scraped from a PDF can be garbage, and the reply is not always the JSON you asked for. The analysis route tries OpenAI on extracted text first, runs a readability heuristic on that text, and falls back to sending the raw file to Gemini when extraction looks garbled; the JSON object is regex-extracted from the reply, with a keyword-based fallback that rebuilds the same score / gaps / suggestions shape from prose. A custom RuleBase is then layered on top, adding the company\'s own rules as extra gaps and suggestions and docking the score by up to 10 points.',
    features: [
      'Compliance check against 40 selectable frameworks with per-standard scores',
      'OpenAI-first analysis with Gemini direct-file fallback',
      'Custom RuleBase applied on demand on top of the framework analysis',
      'Contract-review screen — template clauses, severity-tagged gaps and inline diff (sample data; Gemini clause-check API route alongside)',
      'Policy generator, plus tasks with priority and status stored in MongoDB',
      'Email + password sign-in — bcrypt, JWT cookie and cookie-gated routes in middleware',
    ],
    techStack: ['Next.js 15', 'TypeScript', 'MongoDB', 'Gemini', 'OpenAI', 'Tailwind CSS'],
    image: projectImg('poligap'),
    accent: ['#3b82f6', '#8b5cf6'],
    categories: ['ai', 'web'],
    githubLink: 'https://github.com/SAQLAINAP/poligap-kroolo',
    demoLink: 'https://poligap-kroolo-gamma.vercel.app',
    metrics: [{ label: 'Compliance frameworks', value: '40' }],
  },
  {
    id: 'safeclick',
    title: 'SafeClick',
    year: '2025',
    shortDescription: 'Chrome extension flagging AI-written content and misinformation',
    description: 'A Chrome extension that flags AI-generated content, misinformation and scam patterns on the page you are reading. Click Scan Page and it sends the page\'s visible text to Google Gemini, then shows an AI-content score, a fake-news score, an overall risk level and specific findings. Scores come from a model and are meant as a signal, not a verdict.',
    challenges: 'Page text is untrusted input going into an LLM, and the popup needs a predictable result to render. The page is read only when Scan Page is clicked (activeTab + an injected, read-only extractor that never modifies the page), capped at 15,000 characters and wrapped in markers the prompt tells Gemini to treat as data, never instructions. A response schema constrains Gemini to the exact JSON shape the popup renders, with scores clamped to 0–100, and the API key is user-supplied and kept in extension storage rather than hardcoded.',
    features: [
      'One-click Scan Page analysis of the visible page text',
      'AI-content score, fake-news score and overall risk level',
      'Prompts Gemini for up to 5 findings, each with a confidence value',
      'Runs only on click (activeTab) — never modifies the scanned page',
      'Bring-your-own Gemini API key, stored in extension storage',
      'Light and dark popup with pages-scanned and threats-detected counters',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Google Gemini API', 'Chrome Extension (MV3)'],
    image: projectImg('safeclick'),
    accent: ['#eab308', '#f97316'],
    categories: ['ai', 'web'],
    githubLink: 'https://github.com/SAQLAINAP/SafeClick',
  },
  {
    id: 'devguardian',
    title: 'DevGuardian',
    year: '2024',
    shortDescription: 'GitHub Actions prototype — GPT-4 PR review + Gitleaks',
    description: 'A small GitHub Actions prototype for pull requests to main. A Python script sends the files changed in a PR to GPT-4 and posts the combined review as one PR comment, while a second job runs Gitleaks to catch leaked secrets. The repo also carries a custom Gitleaks rule file for common key and token formats.',
    challenges: 'The goal was review and secret scanning with nothing for a developer to install locally. Both live in one workflow triggered on pull requests: the AI review and the Gitleaks scan are separate jobs, and the review step is marked continue-on-error so a failed OpenAI call does not fail the job.',
    features: [
      'Runs automatically on pull requests to main via GitHub Actions',
      'GPT-4 review prompt per changed file — best practices, bugs, security flaws',
      'Reviews joined into a single PR comment through PyGithub',
      'Gitleaks secret scan as a separate job',
      'Custom Gitleaks rule file with 8 regex rules — AWS, GitHub, Slack, Stripe, Google, Heroku, private keys, generic API keys',
    ],
    techStack: ['Python', 'GitHub Actions', 'OpenAI GPT-4', 'PyGithub', 'Gitleaks'],
    image: projectImg('devguardian'),
    accent: ['#64748b', '#0ea5e9'],
    categories: ['ai', 'misc', 'opensource'],
    githubLink: 'https://github.com/SAQLAINAP/DevGuardian',
    metrics: [{ label: 'Custom Gitleaks rules', value: '8' }],
  },
  {
    id: 'fuel-cal',
    title: 'Fuel Calculator',
    year: '2023',
    shortDescription: 'Road-trip fuel and cost estimator',
    description: 'A small React + TypeScript app (a.k.a. RoadCost) that estimates litres of fuel and total cost for a road trip. Pick a car and a city-to-city route from the bundled datasets and it looks up the mileage and distance, pre-fills an editable fuel price, and shows the result in ₹.',
    challenges: 'Keeping the UI to three picks — car, from, to — by bundling car-mileage and route-distance JSON, so the only maths left is distance ÷ mileage × fuel price. Shipping a client-routed Vite app under a GitHub Pages sub-path needed a matching Vite base path and router basename, and the lucide-react icon imports were swapped for local inline SVGs after adblockers blocked some icon files.',
    features: [
      'Fuel-required and trip-cost maths from distance, mileage and price',
      'Vehicle picker showing mileage, fuel type, transmission and engine',
      'Built-in route distances between 33 Indian cities, matched in either direction',
      'Fuel price pre-filled per fuel type and editable',
      'Landing page + calculator route, deployed to GitHub Pages',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Docker'],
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
    shortDescription: 'Bail-eligibility calculator for undertrials under Indian criminal law',
    description: 'A legal-tech web app, built as a team project for Smart India Hackathon (SIH), that helps undertrial prisoners, legal-aid providers and judges assess bail eligibility. It scores a case from the charged IPC sections and a handful of risk factors, and adds a Gemini-backed chat assistant plus multilingual FAQ and help pages for Indian audiences.',
    challenges: 'Turning the bailable / non-bailable status of hundreds of IPC offences plus case-specific risk factors into one eligibility score a non-lawyer can follow. Solved with a static dataset of 505 IPC offence records and a single client-side scoring function that weighs each section, the offence category, sentence length, flight risk, witness-influence risk and community ties — then shows the score and exports the summary as a PDF. BNS and BSS are selectable but only stubbed; the scoring covers the IPC.',
    features: [
      'Bail-eligibility scoring over 505 IPC offence records plus risk factors',
      'Gemini-backed chat assistant (LegalMitraAI) for bail questions',
      'Judge and prisoner login / registration pages on Firebase Auth',
      'FAQ switchable across 8 languages · help pages in English, Hindi and Kannada',
      'Chart.js bail statistics by High Court — accepted, rejected, pending (static data)',
      'FIR form and bail-eligibility summary with PDF export',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase Auth', 'Gemini API'],
    image: projectImg('bail-reckoner'),
    accent: ['#f97316', '#facc15'],
    categories: ['ai', 'web'],
    metrics: [{ label: 'IPC offence records', value: '505' }],
  },
  {
    id: 'speech-spam',
    title: 'Speech Spam Detector',
    year: '2025',
    shortDescription: 'Real-time voice-spam classifier',
    description: 'A Flask app that records microphone audio in the browser, uploads it in 5-second chunks, transcribes each chunk with local Whisper (or Deepgram when a key is set), and flags scam speech in near real-time. Classification runs through GPT-4o first, then falls back to embedding similarity, hotword matching and rule-based patterns.',
    challenges: 'Keeping live monitoring responsive on modest hardware while still working without any API key. Whisper-tiny handles the live chunks and Whisper-base the single-file analysis, with an optional Deepgram path for faster transcription — and the detector is a cascade, so when GPT-4o or embeddings are unavailable the local hotword and rule-based detectors still return a verdict.',
    features: [
      'Live mic monitoring via chunked browser recording (MediaRecorder)',
      'Local Whisper transcription — tiny for live chunks, base for files',
      'GPT-4o scam detection with embedding, hotword and rule-based fallbacks',
      'Risk category and 0–10 severity score for each result',
      'Audio file upload plus built-in sample scam transcripts',
      'Optional Plivo phone-call integration with SMS alerts',
    ],
    techStack: ['Python', 'Flask', 'Whisper', 'PyTorch', 'OpenAI API', 'JavaScript'],
    image: projectImg('speech-spam'),
    accent: ['#a855f7', '#ec4899'],
    categories: ['ai'],
    githubLink: 'https://github.com/SAQLAINAP/Real-Time-Speech-Spam-Detection-System',
  },
  {
    id: 'bangalore-atlas',
    title: 'Bangalore Atlas',
    year: '2026',
    shortDescription: '3D liveability map of 478 Bengaluru localities',
    description: 'A 3D map of 478 Bengaluru localities and sub-areas showing median asking rents, ready-to-move and government ₹/sqft rates, and six liveability ranks computed from OpenStreetMap. Sliders and presets re-score every locality against your priorities, and a sources dialog documents where each figure comes from.',
    challenges: 'Bengaluru has no clean locality-level dataset, so a Python pipeline joins Square Yards price and rental listings to OpenStreetMap coordinates and feature counts, then percentile-ranks each metric within the city. Nothing is invented — a figure the sources did not supply ships as null and renders as "no data", and rent and price figures carry a confidence level based on sample size.',
    features: [
      '478 localities as extruded Voronoi cells clipped to the city outline',
      'Colour the map by match score, rent, ₹/sqft or any of six liveability metrics',
      'Priority sliders, five presets and a rent ceiling that re-rank localities',
      'Python data pipeline over OpenStreetMap + Square Yards listings',
      'Sources and methodology dialog · confidence labels on rent and price',
      'Light / dark theme with a landmark layer',
    ],
    techStack: ['Next.js', 'Deck.gl', 'MapLibre', 'TypeScript', 'Zustand', 'Python'],
    image: projectImg('bangalore-atlas'),
    accent: ['#0ea5e9', '#22c55e'],
    categories: ['web', 'misc'],
    githubLink: 'https://github.com/SAQLAINAP/bangalore-atlas',
    metrics: [{ label: 'Localities mapped', value: '478' }, { label: 'Liveability metrics', value: '6' }],
  },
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
