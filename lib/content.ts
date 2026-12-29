// Everything the site says lives here, so updating the portfolio means editing this one file.
// Only real, checkable facts: an interviewer may ask about any line.

export const profile = {
  name: "Vishwajeet Shewale",
  shortName: "Vishwajeet",
  initials: "VS",
  role: "AI & Data Analytics",
  location: "India",
  headline: "Turning documents and data into answers you can trust.",
  intro:
    "Computer Science postgraduate from VIT Chennai. I like finding the real question behind a messy problem, then answering it clearly with data and AI, in a way anyone can follow.",
  // Add your photo as public/me.jpg, then change this to "/me.jpg".
  photo: null as string | null,
  email: "jeetshewale7@gmail.com",
  github: "https://github.com/Jeetshewale",
  linkedin: "https://www.linkedin.com/in/jeetshewale",
  instagram: "https://www.instagram.com/jeet7_/",
  // Put your latest resume in public/resume.pdf
  resume: "/resume.pdf",
  liveDemo: { label: "Try DocAssist live", href: "https://doc-assistant-delta.vercel.app" },
};

export const focusAreas = [
  {
    title: "Answers from documents you can check",
    body: "RAG applications that search your own files and cite the exact page for every fact. If the documents don't say it, the app says so instead of guessing.",
  },
  {
    title: "AI agents that work as a team",
    body: "Multi-agent systems where each agent has one job, such as analysing a report, writing a plan or checking the result, built with CrewAI, n8n or plain Python.",
  },
  {
    title: "Data that turns into decisions",
    body: "Cleaning and analysing data with Python and SQL, then building Power BI dashboards that show the few numbers a team actually needs.",
  },
];

export const skillGroups = [
  {
    title: "Generative AI",
    blurb: "Apps and agents built on large language models, tested like real software.",
    items: ["LLMs", "RAG", "AI Agents", "Multi-Agent Systems", "CrewAI", "n8n", "Embeddings", "Vector Search", "LLM Evaluation", "Prompt Engineering"],
  },
  {
    title: "Data Analytics & ML",
    blurb: "From raw data to dashboards and models that answer a business question.",
    items: ["Python", "SQL", "R", "Pandas", "Power BI", "Tableau", "Excel", "scikit-learn", "TensorFlow", "Statistics"],
  },
  {
    title: "Backend & Deployment",
    blurb: "APIs, databases and pipelines that keep an AI app running in production.",
    items: ["FastAPI", "PostgreSQL", "pgvector", "SQLAlchemy", "Next.js", "React", "Docker", "GitHub Actions", "pytest", "Google Cloud"],
  },
];

export const principles = [
  { title: "Measure, don't guess", body: "Every AI feature gets an eval set. My DocAssist evals even caught a bug in the evals themselves." },
  { title: "Security in code, not prompts", body: "Access rules live in the database query, so a clever question can't talk its way past them." },
  { title: "Tested and shipped", body: "Automated tests and CI on every push, and real deployments people can use." },
  { title: "Explain every decision", body: "I write down why, not just what, in READMEs and code comments, so others can build on it." },
];

export type Project = {
  slug: string;
  title: string;
  category: "Generative AI" | "Multi-Agent AI" | "AI Automation" | "Data Analytics" | "Machine Learning";
  summary: string;
  tags: string[];
  github: string;
  live?: string;
  // Optional screenshot in public/projects/, e.g. "/projects/docassist.png"
  image?: string;
  overview: string;
  built: string[];
  results?: string[];
};

export const projects: Project[] = [
  {
    slug: "docassist",
    title: "DocAssist",
    category: "Generative AI",
    summary: "Ask your PDF and Word files questions and get short answers where every fact cites its page.",
    tags: ["RAG", "FastAPI", "Gemini", "pgvector", "Next.js"],
    github: "https://github.com/Jeetshewale/DocAssistant",
    live: "https://doc-assistant-delta.vercel.app",
    overview:
      "A document assistant for policies and handbooks. You upload files, ask in plain language, and every answer points to the exact page it came from, so you can check it.",
    built: [
      "An AI agent loop and tool registry written from scratch, with no agent framework",
      "Retrieval with Gemini embeddings and cosine search in PostgreSQL + pgvector",
      "Sign-up and login with JWT, roles, and per-document access enforced in SQL",
      "Guardrails: prompt-injection checks, PII masking, citation verification and a tool budget",
      "Tracing of every agent step, user feedback, and an evaluation suite",
      "A Next.js front end on Vercel, the API on Render and the database on Neon",
    ],
    results: [
      "100% correct and cited on an 11-case eval suite",
      "187 automated tests running in GitHub Actions on every push",
      "Live, with real users who found real bugs that I fixed",
    ],
  },
  {
    slug: "crisisiq",
    title: "CrisisIQ",
    category: "Multi-Agent AI",
    summary: "Citizens report incidents; a multi-agent CrewAI crew turns each report into an action plan for responders.",
    tags: ["CrewAI", "FastAPI", "React", "WebSockets", "RAG"],
    github: "https://github.com/Jeetshewale/CrisisIQ",
    overview:
      "A crisis response platform. A citizen submits a report, a multi-agent crew analyses it and writes an action plan, and responders follow every incident on a live map.",
    built: [
      "A FastAPI backend that starts the CrewAI crew and tracks its progress",
      "A RAG Policy Agent whose protocol steps cite their sources",
      "JWT login with admin and public roles; public users only see their own reports",
      "Live status updates over WebSockets and an OpenStreetMap incident map",
      "P1–P4 prioritization by admins, broadcast to everyone watching",
      "Automated tests for authentication and secure image uploads",
    ],
  },
  {
    slug: "compintel",
    title: "CompIntel",
    category: "Generative AI",
    summary: "A competitor marketing intelligence dashboard with AI analysis and secure sign-in.",
    tags: ["Next.js", "Groq AI", "Supabase", "Node.js"],
    github: "https://github.com/Jeetshewale/compintel",
    overview: "A dashboard that gathers competitor marketing information and uses Groq-hosted language models to analyse it.",
    built: [
      "A Next.js dashboard for competitor marketing intelligence",
      "AI analysis powered by Groq",
      "Authentication and data storage with Supabase",
    ],
  },
  {
    slug: "job-search-automation",
    title: "AI Job-Search Automation",
    category: "AI Automation",
    summary: "A self-hosted n8n workflow that finds job postings and uses AI to sort them.",
    tags: ["n8n", "Apify", "OpenAI API", "Node.js"],
    github: "https://github.com/Jeetshewale",
    overview: "A self-hosted workflow that automates the job search: it collects postings and lets an AI model classify which ones fit.",
    built: [
      "A self-hosted n8n workflow",
      "Job-posting collection with Apify scraping",
      "Classification of postings with the OpenAI API",
    ],
  },
  {
    slug: "customer-behavior",
    title: "Customer Behavior Analysis",
    category: "Data Analytics",
    summary: "Analysis of 3,900 customer transactions, ending in an interactive Power BI dashboard.",
    tags: ["Python", "Pandas", "SQL", "Power BI"],
    github: "https://github.com/Jeetshewale/Customer-Behavior-Analysis",
    overview:
      "A retail analysis that finds revenue trends, how well discounts work and which customer segments are worth the most.",
    built: [
      "Data cleaning and exploration of 3,900 transactions in Python (Pandas)",
      "SQL queries for revenue, discount and segment analysis",
      "An interactive Power BI dashboard of the key KPIs",
    ],
  },
  {
    slug: "mobile-price-prediction",
    title: "Mobile Price Prediction",
    category: "Machine Learning",
    summary: "A machine learning pipeline on about 3,000 phones, comparing models and tuning them with Particle Swarm Optimization.",
    tags: ["scikit-learn", "Pandas", "Matplotlib"],
    github: "https://github.com/Jeetshewale/Mobile-Price-Prediction",
    overview: "Predicts a phone's price range from its specifications.",
    built: [
      "A pipeline on about 3,000 phone records",
      "A comparison of Random Forest and Gradient Boosting",
      "Hyperparameter tuning with Particle Swarm Optimization",
    ],
  },
  {
    slug: "skin-cancer-classification",
    title: "Skin Cancer Classification",
    category: "Machine Learning",
    summary: "A convolutional neural network that classifies skin lesion images to support diagnosis.",
    tags: ["Python", "Deep Learning", "Computer Vision"],
    github: "https://github.com/Jeetshewale/Skin-Cancer-Classification",
    overview: "A deep learning image classifier for skin lesions, built as a diagnosis-support experiment, not a medical device.",
    built: ["A CNN-based image classifier", "Image preprocessing for training and evaluation"],
  },
];

export const experience = [
  {
    role: "Software Developer & Instructor, Generative AI",
    org: "NxtWave",
    period: "May 2026 – Aug 2026",
    points: [
      "Mentored and trained 30+ trainees in LLMs, prompt engineering, AI tools, agentic workflows and automation.",
      "Designed and guided problem-statement-driven GenAI projects using LLMs, AI agents and automation pipelines.",
    ],
  },
  {
    role: "Advisory Board Member",
    org: "Swarajya – Marathi Literacy Association, VIT Chennai",
    period: "2023 – 2024",
    points: ["Led a 5–7 member team running cultural events; a new marketing strategy raised attendance by 20%."],
  },
  {
    role: "Member",
    org: "Enactus, VIT Chennai",
    period: "2023 – 2024",
    points: ["Worked with 8+ members on social impact projects, proposals and stakeholder presentations."],
  },
];

export const education = [
  { school: "Vellore Institute of Technology, Chennai", detail: "Integrated M.Tech, Computer Science (Business Analytics) · CGPA 7.38", period: "2021 – 2026" },
  { school: "Vidyamandir Highschool and Junior College", detail: "Class 12 · 89.5%", period: "2020 – 2021" },
  { school: "Vidyaniketan English Medium School", detail: "Class 10 · 82.4%", period: "2018 – 2019" },
];

export const certifications = [
  "Microsoft: Preparing Data for Analysis with Microsoft Excel",
  "Deloitte Australia: Data Analytics Job Simulation",
  "Electronic Arts: Product Management Job Simulation",
];

// Real quotes only, from people who agreed to be quoted (a NxtWave learner or colleague, a professor).
// The section stays hidden while this list is empty.
export const testimonials: { quote: string; name: string; role: string }[] = [];
