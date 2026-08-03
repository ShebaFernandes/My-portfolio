// Featured projects — sourced from Sheba's resume. `flow` renders the animated
// architecture diagram; `link` + `linkLabel` power the buttons.
export const PROJECTS = [
  {
    id: 'prd-generator',
    index: '01',
    title: 'Agentic PRD Generator',
    tech: ['Claude API', 'OpenRouter', 'React', 'Node.js', 'SQL'],
    blurb:
      'A 3-stage agentic workflow that turns UAV software specs into engineering-impact analysis and automated PRDs — cutting turnaround from hours to under five minutes.',
    detail:
      'Designed a 3-stage agentic workflow for requirement extraction, impact analysis, and automated PRD generation, with structured JSON outputs enforced via tool constraints. Built as a production full-stack platform with real-time LLM streaming, document versioning, and Jira Cloud integration.',
    flow: ['Spec', 'Extract', 'Impact', 'Generate', 'PRD'],
    link: 'https://prd-cyan-kappa.vercel.app/',
    linkLabel: 'Live Demo',
  },
  {
    id: 'medical-rag',
    index: '02',
    title: 'Medical RAG Chatbot',
    tech: ['LangChain', 'Pinecone', 'Hugging Face', 'FastAPI'],
    blurb:
      'A document-grounded medical chatbot with a RAG pipeline over 500+ textbook pages, deployed as a sub-2s FastAPI streaming service.',
    detail:
      'Developed an end-to-end RAG pipeline over 500+ medical textbook pages using recursive chunking and Hugging Face embeddings indexed in Pinecone. Reduced hallucination by grounding responses in retrieved context; deployed as a FastAPI streaming service with sub-2-second response latency.',
    flow: ['Docs', 'Embeddings', 'Pinecone', 'Retrieve', 'LLM'],
    link: 'https://github.com/ShebaFernandes/Medical-Chatbot',
    linkLabel: 'GitHub',
  },
  {
    id: 'ekatra',
    index: '03',
    title: 'Ekatra AI Microlearning Platform',
    tech: ['Vertex AI (Gemini)', 'GCP', 'Firebase', 'Cloud Run'],
    blurb:
      'A Gemini-powered engine generating personalized lesson plans, quizzes, and summaries from teacher inputs, with real-time student dashboards.',
    detail:
      'Built a Gemini-powered content engine generating personalized lesson plans, quizzes, and summaries from teacher curriculum inputs, with real-time student dashboards on Firebase. Deployed on Cloud Run with auto-scaling and event-driven Cloud Functions.',
    flow: ['Curriculum', 'Gemini', 'Cloud Run', 'Firebase', 'Dashboard'],
    link: 'https://drive.google.com/file/d/1zb5KFF1NZHklSRyTpxt6eQ9R7nlQjyO1/view',
    linkLabel: 'Demo Video',
  },
  {
    id: 'mcp-calculator',
    index: '04',
    title: 'MCP Calculator — Offline AI Agent',
    tech: ['Python', 'Local LLM', 'Tool Calling', 'MCP'],
    blurb:
      'An offline AI agent built on MCP with a typed tool registry — it interprets natural language, chains multi-step tool calls, and runs fully air-gapped.',
    detail:
      'Engineered an offline AI agent using MCP architecture with a modular typed tool registry. The agent interprets natural language, chains multi-step tool calls, validates intermediate results, and operates entirely offline for secure air-gapped deployments.',
    flow: ['Query', 'LLM', 'MCP', 'Tool', 'Result'],
    link: 'https://github.com/ShebaFernandes/MCP-Calculator',
    linkLabel: 'GitHub',
  },
];
