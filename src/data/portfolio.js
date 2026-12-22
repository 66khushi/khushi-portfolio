/**
 * Central configuration file for Khushi Chaturvedi's personal website.
 *
 * EASY REPLACEMENTS:
 * 1. Profile photo: place your image at `public/images/profile.jpg` and update `photo` below.
 * 2. Resume PDF: replace `public/resume/Khushi_Chaturvedi_Resume.pdf` with your latest resume.
 * 3. Social URLs: replace the empty strings in `socials.linkedin` and `socials.github`.
 * 4. Project assets: add screenshots/videos to `public/images/projects/` and set each project's
 *    `screenshot`, `demoUrl`, or `githubUrl`.
 */

export const PROFILE = {
  name: 'Khushi Chaturvedi',
  shortName: 'Khushi',
  role: 'AI Engineer | Generative AI | Prompt Engineering | Conversational AI',
  location: 'Gurugram, India',
  availability: 'Based in Gurugram, India · Open to AI opportunities',
  email: 'chaturvedikhushi634@gmail.com',
  phone: '+91 8305770965',
  phoneHref: 'tel:+918305770965',

  // Real profile portrait saved in public/images/profile.jpg
  photo: '/images/profile.jpg',
  photoAlt: 'Portrait of Khushi Chaturvedi, AI Engineer',

  // Starter resume PDF included in public/resume/ — replace with your final PDF anytime
  resumeUrl: '/resume/Khushi_Chaturvedi_Resume.pdf',
  resumeFileName: 'Khushi_Chaturvedi_Resume.pdf',

  // Social profile links
  socials: {
    linkedin: 'https://www.linkedin.com/in/khushi-chaturvedi-a88a17249/',
    github: 'https://github.com/66khushi',
  },

  hero: {
    eyebrow: "HELLO, I'M KHUSHI",
    headline: 'Building things with AI, curiosity, and a little bit of creativity.',
    summary:
      "I'm an AI Engineer based in Gurugram, working at the intersection of Generative AI, LLM applications, prompt engineering, and conversational systems. I enjoy turning ideas into practical applications, experimenting with new technologies, and solving problems through code.",
    handwrittenNote: "Currently exploring what's possible with AI.",
  },
};

export const ABOUT = {
  heading: 'More than just the code.',
  paragraphs: [
    "Hi, I'm Khushi.",
    "I'm someone who enjoys figuring out how technology works and finding ways to make it useful.",
    "Over the last two years, I've worked across different areas of AI — from preparing training data for computer-use AI systems to building conversational assistants, RAG-based applications, and real-time AI voice agents.",
    "One thing I particularly enjoy is taking an idea and understanding what it takes to turn it into a working application. Sometimes that means designing prompts, sometimes integrating multiple APIs, and sometimes spending hours figuring out why something isn't behaving as expected.",
    "I believe the most interesting part of AI isn't just the model itself. It's everything around it that makes the model useful in the real world.",
  ],
  highlights: [
    {
      label: '2+ Years',
      detail: 'Of Professional Experience',
    },
    {
      label: 'Voice AI',
      detail: 'Real-Time Voice AI Development',
    },
    {
      label: 'RAG Systems',
      detail: 'RAG Application Development',
    },
    {
      label: 'Automation',
      detail: 'AI Training Data & Automation',
    },
  ],
  personalNote: 'Always learning. Always building. Always curious.',
};

export const EXPERIENCES = [
  {
    id: 'seekhobecho',
    company: 'SeekhoBecho',
    position: 'AI Engineer / AI Prompt Engineer',
    duration: 'March 2026 – October 2026',
    location: 'Gurugram, India',
    summary:
      'Worked on Generative AI applications, conversational AI systems, prompt engineering, and AI-powered business automation.',
    contributions: [
      'Developed and optimized a real-time AI-powered outbound sales voice agent.',
      'Integrated Plivo, Deepgram, Mistral, and ElevenLabs into a conversational voice pipeline.',
      'Designed system prompts, intent-handling logic, stage-based dialogue flows, and objection-handling strategies.',
      'Improved English and Hinglish conversational behavior.',
      'Worked on streaming responses, latency optimization, transcript evaluation, and post-call analysis.',
      'Contributed to an interactive AI mascot and conversational chatbot.',
      'Worked on CRM functionality and Facebook Meta Lead Ads integration.',
    ],
    tags: ['Voice AI', 'Prompt Engineering', 'LLMs', 'Deepgram', 'Mistral', 'ElevenLabs', 'Plivo'],
  },
  {
    id: 'softage',
    company: 'SoftAge Information Technology',
    position: 'AI Training Data & Automation',
    duration: 'November 2024 – March 2026',
    location: 'Gurugram, India',
    summary:
      'Contributed to AI training-data preparation for ACE (Realtime Computer Autopilot), focusing on scenario-based prompts and realistic computer-use workflows.',
    contributions: [
      'Created high-precision, scenario-based prompts for Google Sheets, Google Maps, GitHub, and VS Code.',
      'Recorded and validated computer-use workflows.',
      'Ensured task accuracy and minimized irrelevant clicks, scrolling, and unnecessary actions.',
      'Developed Python automation scripts using Selenium and Playwright.',
      'Worked on MySQL credential rotation, metadata extraction, automated downloads, and Amazon S3 uploads.',
    ],
    tags: ['Prompt Design', 'Training Data', 'Python', 'Selenium', 'Playwright', 'MySQL', 'Amazon S3'],
  },
];

export const PROJECTS = [
  {
    id: 'vivan-voice-agent',
    featured: true,
    number: '01',
    name: 'Vivan – Real-Time AI Sales Voice Agent',
    category: 'Voice AI / Conversational AI',
    summary:
      'An AI-powered outbound calling agent designed to engage customers through natural voice conversations, understand their requirements, handle objections, and automate lead follow-ups.',
    roleDetails:
      'I worked on the AI conversational layer and backend integrations, including prompt engineering, conversation flow design, intent handling, objection management, real-time response generation, performance optimization, and post-call analysis.',
    architectureTitle: 'Voice Pipeline Architecture',
    architecture: [
      { label: 'CRM / Lead Trigger', sub: 'Signup, KYC, cart, payment' },
      { label: 'Plivo', sub: 'Telephony & media stream' },
      { label: 'WebSocket', sub: 'Bi-directional audio' },
      { label: 'Deepgram STT', sub: 'Speech-to-text' },
      { label: 'Mistral LLM', sub: 'Intent & response gen' },
      { label: 'ElevenLabs TTS', sub: 'Natural voice synthesis' },
      { label: 'Customer', sub: 'Live conversation' },
    ],
    highlights: [
      'Real-time speech-to-text and text-to-speech integration.',
      'LLM-powered response generation with streaming behavior.',
      'Stage-based conversation flow and intent recognition.',
      'English and Hinglish conversational prompts.',
      'Customer objection handling across sales stages.',
      'Trigger-based calls for signup, failed payments, abandoned carts, and pending KYC.',
      'Post-call transcript analysis, sentiment detection, and lead categorization.',
      'LLM provider evaluation and latency optimization.',
    ],
    facts: [
      {
        label: 'Daily Call Volume',
        value: '~20–30 outbound calls/day',
      },
      {
        label: 'Model Switch',
        value: 'Groq Llama 3.3 70B → Mistral Small',
        note: 'Following performance evaluation',
      },
      {
        label: 'Tracked Outcomes',
        value: 'Interested, Not Interested, DNP, Warm Lead, Call Representative, Representative Call',
      },
    ],
    tags: [
      'Python',
      'FastAPI',
      'Plivo',
      'Deepgram',
      'Mistral',
      'ElevenLabs',
      'WebSockets',
      'PostgreSQL',
      'React',
      'LangSmith',
    ],
    screenshot: null,
    screenshotNote: 'Voice agent dashboard & call transcript preview placeholder',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'ace-computer-autopilot',
    featured: false,
    number: '02',
    name: 'ACE – Realtime Computer Autopilot',
    category: 'AI Training Data / Prompt Engineering / Automation',
    summary:
      'Contributed to AI training-data preparation for a computer-use AI system by designing scenario-based instructions and validating realistic computer workflows.',
    roleDetails:
      'My role focused specifically on training-data preparation, prompt creation, workflow recording, action validation, and supporting Python automation scripts—not training or fine-tuning the underlying ACE model.',
    roleNote:
      'Role scope: training-data preparation, prompt creation, workflow recording, and validation.',
    architectureTitle: 'Data Preparation Workflow',
    architecture: [
      { label: 'Natural Language Task', sub: 'Scenario-based prompt' },
      { label: 'Application Interaction', sub: 'Sheets, Maps, GitHub, VS Code' },
      { label: 'Recorded Workflow', sub: 'Clean, intentional actions' },
      { label: 'Validation', sub: 'Outcome & precision check' },
      { label: 'Training Dataset', sub: 'Curated & uploaded to S3' },
    ],
    highlights: [
      'Created detailed prompts for Google Sheets, Google Maps, GitHub, and VS Code.',
      'Prepared realistic computer-use task scenarios.',
      'Recorded application interaction workflows.',
      'Validated actions against expected outcomes.',
      'Reduced irrelevant clicks, scrolling, and unnecessary actions.',
      'Developed Selenium and Playwright automation scripts.',
      'Used MySQL for credential rotation.',
      'Automated metadata extraction, file downloads, and Amazon S3 uploads.',
    ],
    tags: ['Prompt Engineering', 'Python', 'Selenium', 'Playwright', 'MySQL', 'Amazon S3'],
    screenshot: null,
    screenshotNote: 'Workflow documentation & validation snapshot placeholder',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'ai-mascot-assistant',
    featured: false,
    number: '03',
    name: 'AI-Powered Mascot Assistant',
    category: 'Conversational AI / LLM Integration',
    summary:
      'An interactive website mascot that allows users to ask questions through text-based chat and voice-based interactions.',
    roleDetails:
      'Integrated LLM responses into an existing chatbot backend and knowledge base while refining conversational quality and helping bring the mascot experience to life with expressions and animations.',
    architectureTitle: null,
    architecture: null,
    highlights: [
      'Integrated LLM responses with an existing chatbot backend and knowledge base.',
      'Refined prompts for intent recognition and contextual understanding.',
      'Developed structured Q&A covering subscriptions, pricing, FAQs, small talk, and online selling.',
      'Improved fallback and follow-up handling.',
      'Enhanced mascot facial expressions, hand gestures, lip-sync, and welcome animations.',
    ],
    tags: ['LLMs', 'Prompt Engineering', 'Conversational AI', 'Voice & Text Chat', 'Knowledge Base'],
    screenshot: null,
    screenshotNote: 'Mascot screenshots or short demo video placeholder',
    hasVideoPlaceholder: true,
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'pdf-chat-rag',
    featured: false,
    number: '04',
    name: 'AI-Powered PDF Chat Application',
    category: 'Generative AI / RAG',
    summary:
      'A full-stack document question-answering application that allows users to upload PDFs and interact with their content using natural language.',
    roleDetails:
      'Built an end-to-end Retrieval-Augmented Generation (RAG) workflow connecting document ingestion, vector search in ChromaDB, Groq LLM inference, and a clean React interface with user authentication.',
    architectureTitle: 'RAG Pipeline Architecture',
    architecture: [
      { label: 'PDF Upload', sub: 'Authenticated user file' },
      { label: 'Text Extraction', sub: 'Document parsing' },
      { label: 'Chunking', sub: 'Structured segments' },
      { label: 'Embeddings', sub: 'Vector representation' },
      { label: 'ChromaDB', sub: 'Vector store' },
      { label: 'Semantic Retrieval', sub: 'Relevant context lookup' },
      { label: 'Groq LLM', sub: 'Inference & synthesis' },
      { label: 'Context-Aware Answer', sub: 'Grounded response' },
    ],
    highlights: [
      'Built FastAPI APIs for PDF uploads and processing.',
      'Implemented text extraction and chunking.',
      'Generated and stored embeddings in ChromaDB.',
      'Implemented semantic retrieval.',
      'Integrated Groq LLM inference.',
      'Built React and Tailwind CSS frontend.',
      'Implemented JWT authentication and user-level document access.',
      'Used SQLite for data management.',
    ],
    tags: ['FastAPI', 'ChromaDB', 'Groq LLM', 'RAG', 'React', 'Tailwind CSS', 'JWT', 'SQLite'],
    screenshot: null,
    screenshotNote: 'Document upload & chat interface screenshot placeholder',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'sales-crm-meta-ads',
    featured: false,
    number: '05',
    name: 'AI-Powered Sales CRM with Meta Lead Ads',
    category: 'Full-Stack Development / API Integration',
    summary:
      'A full-stack CRM application built to manage leads and automate lead acquisition through Facebook Meta Lead Ads.',
    roleDetails:
      'Worked across both React frontend and Node.js backend to streamline lead capture, prevent duplicates, handle bulk operations, and maintain reliable Meta Lead Ads synchronization.',
    architectureTitle: null,
    architecture: null,
    highlights: [
      'Developed React and Node.js lead-management functionality.',
      'Implemented create, update, delete, bulk operations, and pagination.',
      'Integrated Facebook Meta Lead Ads API.',
      'Built on-demand synchronization with 24-hour to 90-day date ranges.',
      'Implemented webhook-based real-time lead synchronization.',
      'Developed duplicate prevention using phone and email checks.',
      'Implemented CSV import with automatic header mapping.',
      'Worked on long-lived Meta Page Access Token management.',
    ],
    tags: ['React', 'Node.js', 'Meta Lead Ads API', 'Webhooks', 'REST APIs', 'CSV Import'],
    screenshot: null,
    screenshotNote: 'CRM lead table & Meta sync view placeholder',
    githubUrl: '',
    demoUrl: '',
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Generative AI',
    description: 'Building practical language-model features and conversational workflows.',
    skills: [
      'LLMs',
      'Generative AI',
      'Prompt Engineering',
      'RAG',
      'Embeddings',
      'Semantic Search',
      'Conversational AI',
      'LLM API Integration',
    ],
  },
  {
    title: 'Voice AI',
    description: 'Connecting speech pipelines for responsive, real-time calling experiences.',
    skills: [
      'Plivo',
      'Deepgram',
      'ElevenLabs',
      'WebSockets',
      'Speech-to-Text',
      'Text-to-Speech',
      'Voice Agent Workflows',
    ],
  },
  {
    title: 'Backend',
    description: 'Designing APIs, integrations, and dependable application logic.',
    skills: ['Python', 'FastAPI', 'Node.js', 'REST APIs', 'SQL'],
  },
  {
    title: 'Frontend',
    description: 'Crafting clean, accessible interfaces for web applications.',
    skills: ['React', 'JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'Databases',
    description: 'Managing relational records and vector embeddings.',
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'ChromaDB', 'Pinecone'],
  },
  {
    title: 'Automation & Tools',
    description: 'Streamlining data pipelines, testing, evaluation, and collaboration.',
    skills: [
      'LangChain',
      'LangSmith',
      'Selenium',
      'Playwright',
      'Git',
      'GitHub',
      'Amazon S3',
      'Power BI',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'MCA – Master of Computer Applications (Data Science)',
    institution: 'ITM University, Gwalior',
    score: 'CGPA: 8.8/10',
  },
  {
    degree: 'B.Sc. – Bachelor of Science',
    institution: 'Jiwaji University, Gwalior',
    score: 'CGPA: 7.68/10',
  },
];

export const EXPLORING = {
  heading: "Curiosity doesn't stop at the job description.",
  description:
    "I'm always interested in understanding what's next in AI. I enjoy exploring new tools, understanding how LLM applications work under the hood, and learning how to make AI systems more reliable and useful.",
  note: 'Areas I am actively learning and experimenting with:',
  topics: [
    'AI Agents and Agentic Workflows',
    'Advanced RAG',
    'Context Engineering',
    'Voice AI',
    'LLM Evaluation',
    'AI Application Development',
  ],
};

export const CONTACT = {
  heading: 'Have something interesting in mind?',
  description:
    "I'm always happy to connect with people building interesting things in AI, discuss ideas, explore opportunities, or simply exchange knowledge.",
  footerNote: 'Designed with curiosity. Built with purpose.',
};
