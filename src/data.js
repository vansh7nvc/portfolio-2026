export const profile = {
  name: "Vansh Sharma",
  title: "AI/ML Researcher & Autonomous Systems Engineer",
  subtitle: "Springer Nature Published Author · Open Source Dev @ LLM4S · B.Tech IIoT (CGPA: 8.67/10)",
  location: "Delhi, India",
  email: "sharmavansh1409@gmail.com",
  phone: "+91-8447294365",
  socials: {
    linkedin: "https://www.linkedin.com/in/vansh-sharma-007392325",
    github: "https://github.com/vansh7nvc",
    springer: "https://doi.org/10.1007/s11277-026-12236-5"
  }
};

export const research = {
  featuredPaper: {
    title: "TinyRLAM: A Resource-Efficient Reinforcement Learning Agent for Adaptive Energy Management in Energy-Harvesting Wireless Sensor Networks",
    authors: "Seema Malik, Kirti Gupta, Yashita Gupta, Vansh Sharma, Nishtha Kansal",
    venue: "Wireless Personal Communications · Springer Nature",
    year: "2026",
    status: "Published",
    doi: "10.1007/s11277-026-12236-5",
    url: "https://doi.org/10.1007/s11277-026-12236-5",
    highlights: [
      "Micro-power on-device RL agent operating under sporadic energy harvesting without external battery dependency.",
      "Zero-overhead adaptive duty cycling with minimal compute footprint for continuous sensor telemetry.",
      "Validated across solar and thermal harvesting profiles, outperforming heuristic baselines in longevity and throughput."
    ],
    tags: ["Edge AI", "Reinforcement Learning", "EH-WSNs", "Green Computing"]
  },
  patents: [
    {
      type: "Published Patent Application",
      title: "Optically Controlled Acoustic Phase Matrix System",
      id: "App. No. 202611081861 A",
      jurisdiction: "Indian Patent Office · 2026",
      desc: "Architecture enabling precise acoustic wave modulation and phase-matrix beamforming via optical control mechanisms for contactless manipulation and sensor telemetry.",
      domain: "Acoustics & Optics"
    },
    {
      type: "Registered Hardware Design",
      title: "Portable AI Diagnostic Device",
      id: "Reg. No. 501819-001",
      jurisdiction: "Indian Patent Office · 2026",
      desc: "Ergonomic, field-deployable embedded diagnostic device engineered for rural healthcare workers, integrating multi-sensor TinyML inference on edge hardware.",
      domain: "Edge Medical AI"
    }
  ],
  activeResearch: [
    {
      title: "Arogya AI (Smart-Asha)",
      venue: "Targeting IEEE Sensors Journal",
      status: "Manuscript in Preparation",
      desc: "Six-sensor wearable health triage system (ESP32-S3, FreeRTOS, Edge Impulse) for real-time offline vitals, respiratory, and stress assessment.",
      url: "https://github.com/vansh7nvc/Smart-Asha",
      tags: ["TinyML", "ESP32-S3", "FreeRTOS"]
    },
    {
      title: "OrganoidEnv (v1.2.3)",
      venue: "Zenodo Open Research Release",
      status: "Published Artifact",
      desc: "Ablatable Spiking Neural Network (SNN) & D3QN reinforcement learning testbed achieving 95%+ CNN parity at >10x lower energy.",
      url: "https://doi.org/10.5281/zenodo.24922148",
      tags: ["Brian2", "PyTorch", "Bio-Inspired RL"]
    }
  ]
};

export const skills = [
  "Python", "TypeScript", "Scala", "C++", "C", "SQL", "JavaScript",
  "PyTorch", "TensorFlow", "Scikit-Learn", "LangChain", "TinyML",
  "React", "Next.js", "FastAPI", "Node.js", "Docker", "FreeRTOS", "Git"
];

export const skillCategories = [
  {
    name: "POWER UNIT (LANGUAGES)",
    items: ["Python", "TypeScript", "Scala", "C++", "C", "SQL", "JavaScript"],
    level: 95
  },
  {
    name: "AERODYNAMICS (AI / ML & TINYML)",
    items: ["PyTorch", "TensorFlow", "Scikit-Learn", "LangChain", "TinyML", "RL (PPO / D3QN)", "GANs"],
    level: 92
  },
  {
    name: "CHASSIS (WEB, EMBEDDED & DEVOPS)",
    items: ["FastAPI", "React", "Next.js", "Node.js", "Docker", "FreeRTOS", "Edge Impulse"],
    level: 89
  }
];

export const education = [
  {
    institution: "Vivekananda Institute of Professional Studies – TC (VIPS-TC)",
    degree: "B.Tech in Industrial IoT",
    specialization: "Data Science & Machine Learning (CGPA: 8.67 / 10)",
    duration: "Aug 2024 – Jul 2028",
    location: "Delhi, India"
  }
];

export const projectCategories = [
  "All",
  "Research & TinyML",
  "AI & Agents",
  "Full-Stack & Systems"
];

export const projects = [
  {
    title: "TinyRLAM (Springer Nature)",
    tech: "Edge AI, Reinforcement Learning, EH-WSN, IoT",
    category: "Published Research",
    filterGroup: "Research & TinyML",
    date: "2026",
    desc: "Published in Springer Nature Wireless Personal Communications. Resource-efficient on-device RL agent for adaptive energy management in energy-harvesting wireless sensor networks.",
    demo: "https://doi.org/10.1007/s11277-026-12236-5"
  },
  {
    title: "Arogya AI (Smart-Asha)",
    tech: "ESP32-S3, FreeRTOS, Edge Impulse, TinyML, C",
    category: "Hardware & TinyML",
    filterGroup: "Research & TinyML",
    date: "Nov 2026",
    desc: "Six-sensor wearable healthcare triage system for rural health workers enabling real-time, offline vital sign assessment (targeting IEEE Sensors Journal).",
    github: "https://github.com/vansh7nvc/Smart-Asha"
  },
  {
    title: "OrganoidEnv",
    tech: "Python, Brian2, Gymnasium, PyTorch, Docker",
    category: "SNN & Bio-Computing",
    filterGroup: "Research & TinyML",
    date: "Aug 2026",
    desc: "Gymnasium-compatible SNN and D3QN RL testbed with interactive 3D neural workbench, achieving 95%+ CNN accuracy parity at >10x lower energy.",
    github: "https://github.com/vansh7nvc/Organoid-Intelligence-gym-",
    demo: "https://doi.org/10.5281/zenodo.24922148"
  },
  {
    title: "NeuroGAN",
    tech: "PyTorch, TensorFlow, DCGAN, ResNet-18",
    category: "Deep Generative AI",
    filterGroup: "Research & TinyML",
    date: "Apr 2026",
    desc: "Synthetic MRI augmentation for Alzheimer’s classification coupling DCGANs with ResNet-18, achieving 95.26% accuracy and 95.28% macro F1-score.",
    github: "https://github.com/vansh7nvc/NeuroGAN"
  },
  {
    title: "AbstractiFy",
    tech: "TypeScript, React, Netlify Serverless, Gemini AI",
    category: "AI Synthesis",
    filterGroup: "AI & Agents",
    date: "Dec 2026",
    desc: "Open-source academic search and synthesis platform transforming scientific literature into interactive citation networks with hybrid semantic search.",
    github: "https://github.com/vansh7nvc/Abstractify",
    demo: "https://abstractify1.netlify.app"
  },
  {
    title: "Healthcare Agent",
    tech: "Python, Multi-Agent LLM, Streamlit, SQLite",
    category: "Multi-Agent Systems",
    filterGroup: "AI & Agents",
    date: "2026",
    desc: "Autonomous multi-agent pipeline for healthcare provider verification, NPI registry validation, data enrichment, and audit-ready anomaly detection.",
    github: "https://github.com/vansh7nvc/Healthcare_agent"
  },
  {
    title: "EcoRoute (Green-AI)",
    tech: "Python, PyTorch, Streamlit",
    category: "Green AI",
    filterGroup: "AI & Agents",
    date: "Jul 2026",
    desc: "Carbon-aware LLM proxy router built for 1M1B Foundation that dynamically routes queries to the smallest capable model, cutting emissions by up to 80%.",
    github: "https://github.com/vansh7nvc/Green-AI"
  },
  {
    title: "SmartSlate",
    tech: "Next.js, Node.js, Express, MongoDB, Gemini 2.5",
    category: "AI / SaaS",
    filterGroup: "AI & Agents",
    date: "Oct 2026",
    desc: "AI-driven meeting intelligence platform converting raw audio and documents into structured transcripts, summaries, and actionable insights.",
    github: "https://github.com/vansh7nvc/SmartSlate"
  },
  {
    title: "Meshtrix",
    tech: "Python, Pydantic v2, Hexagonal Architecture",
    category: "Engineering / FEA",
    filterGroup: "Full-Stack & Systems",
    date: "Nov 2026",
    desc: "Autonomous Finite Element Analysis (FEA) automation harness for SpaceClaim to ANSYS Mechanical with deterministic verification and fault diagnostics.",
    github: "https://github.com/vansh7nvc/Meshtrix"
  },
  {
    title: "VibeSync",
    tech: "TypeScript, React 19, Tailwind CSS, Spotify API",
    category: "Full Stack / AI",
    filterGroup: "Full-Stack & Systems",
    date: "Oct 2026",
    desc: "AI-powered music curator that analyzes your mood using Gemini AI and builds custom Spotify playlists in a dynamic mood-adaptive interface.",
    github: "https://github.com/vansh7nvc/VibeSync"
  },
  {
    title: "Rockfall AI / Rocksure API",
    tech: "FastAPI, Scikit-Learn, Python",
    category: "Geotechnical AI",
    filterGroup: "Full-Stack & Systems",
    date: "Jan 2026",
    desc: "Scalable ML backend delivering real-time geological hazard assessment and predictive terrain risk scoring via FastAPI microservices.",
    github: "https://github.com/vansh7nvc/rockfall_api"
  },
  {
    title: "Drawly",
    tech: "JavaScript, HTML5 Canvas, CSS",
    category: "Design Tool",
    filterGroup: "Full-Stack & Systems",
    date: "Mar 2026",
    desc: "Browser-based diagramming and sketching web app with precision controls, responsive canvas rendering, and local export.",
    github: "https://github.com/vansh7nvc/Drawly"
  }
];

export const certifications = [
  {
    name: "McKinsey Forward Program",
    issuer: "McKinsey & Company",
    date: "Dec 2025",
    desc: "Global leadership program focused on business strategy and structured problem solving."
  },
  {
    name: "Gemini & Imagen / Google Cloud Skills",
    issuer: "Google Cloud",
    date: "Jul 2025",
    desc: "Build Real World AI Applications with Gemini, Prompt Design in Vertex AI, Multimodal RAG."
  },
  {
    name: "ServiceNow Virtual Internship",
    issuer: "AICTE / ServiceNow",
    date: "2025",
    desc: "Enterprise workflow automation and platform administration."
  },
  {
    name: "Generative AI Mastermind",
    issuer: "Outskill",
    date: "Nov 2025",
    desc: "Comprehensive training in Generative AI technologies and applications."
  },
  {
    name: "AI Fundamentals",
    issuer: "IBM",
    date: "Jul 2025",
    desc: "Foundational concepts of Artificial Intelligence and its business applications."
  },
  {
    name: "Mastering DSA using C++",
    issuer: "Coding Blocks",
    date: "Jun 2025",
    desc: "In-depth course on Data Structures, Algorithms and System Design."
  }
];

export const achievements = [
  {
    title: "Published Springer Nature Paper (TinyRLAM)",
    org: "Wireless Personal Communications",
    date: "2026",
    desc: "Co-authored resource-efficient RL paper for energy-harvesting WSNs (DOI: 10.1007/s11277-026-12236-5)."
  },
  {
    title: "Published Patent & Registered Hardware Design",
    org: "Indian Patent Office",
    date: "2026",
    desc: "Published patent app. 202611081861 A (Optically Controlled Acoustic Phase Matrix) & registered design 501819-001 (Portable AI Diagnostic Device)."
  },
  {
    title: "Open Source Developer (10+ Merged PRs)",
    org: "LLM4S Foundation",
    date: "Jun 2026 – Present",
    desc: "Contributing production LLM tooling and CI/CD infrastructure across TypeScript and Scala."
  },
  {
    title: "Applied AI Intern (EcoRoute)",
    org: "1M1B Foundation",
    date: "Jun – Aug 2026",
    desc: "Engineered EcoRoute, a carbon-aware LLM model router reducing compute emissions by up to 80%."
  },
  {
    title: "Deep Learning Intern",
    org: "Coding Blocks",
    date: "Jun – Jul 2026",
    desc: "Built end-to-end NLP pipelines for classification, summarization, and neural retrieval (ROUGE, BLEU, F1)."
  }
];
