export const SKILL_GROUPS = [
  {
    label: 'Programming',
    items: ['Python', 'Java', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    label: 'AI / ML',
    items: [
      'LLMs',
      'Generative AI',
      'RAG',
      'AI Agents',
      'Prompt Engineering',
      'Fine-Tuning',
      'Multimodal AI',
      'Computer Vision',
    ],
  },
  {
    label: 'Frameworks & Libraries',
    items: [
      'LangChain',
      'LangGraph',
      'FastAPI',
      'React.js',
      'Transformers',
      'Sentence Transformers',
    ],
  },
  {
    label: 'Vector Databases',
    items: ['Pinecone', 'FAISS', 'ChromaDB'],
  },
  {
    label: 'Cloud & Deployment',
    items: [
      'Google Cloud Platform',
      'Vertex AI',
      'Cloud Run',
      'Firebase',
      'AWS basics',
      'Vercel',
    ],
  },
  {
    label: 'Developer Tools',
    items: ['Git', 'GitHub', 'Ollama'],
  },
];

// Nodes for the floating technology constellation.
export const CONSTELLATION = [
  'Python', 'LangChain', 'LangGraph', 'Llama', 'Gemini', 'RAG', 'AI Agents',
  'FastAPI', 'React', 'Pinecone', 'FAISS', 'ChromaDB', 'YOLO', 'SAM',
  'DINO', 'Vertex AI', 'Cloud Run', 'Firebase', 'Git', 'GitHub',
];

// AI Lab interactive modules.
export const LAB_MODULES = [
  { key: 'RAG', desc: 'Retrieval systems — grounding LLMs in external knowledge.' },
  { key: 'AGENTS', desc: 'Tool-using intelligence that reasons and acts.' },
  { key: 'MULTIMODAL', desc: 'Vision + language understanding together.' },
  { key: 'LLMs', desc: 'Language intelligence at the core.' },
  { key: 'COMPUTER VISION', desc: 'Visual understanding — detect, segment, describe.' },
  { key: 'MCP', desc: 'Tool connectivity between models and systems.' },
];

// AI Systems architecture stack (top → bottom) with hover copy.
export const ARCHITECTURE = [
  { key: 'USER', desc: 'The person with a problem worth solving.' },
  { key: 'AI APPLICATION', desc: 'The product surface — chat, API, or UI — orchestrating the system.' },
  { key: 'RAG / AGENT', desc: 'Retrieval-Augmented Generation & agents — grounding responses and choosing tools.' },
  { key: 'LLM', desc: 'The reasoning engine that generates language and decisions.' },
  { key: 'TOOLS', desc: 'External functions the model can call to act in the world.' },
  { key: 'VECTOR DATABASE', desc: 'Embeddings store enabling semantic retrieval at scale.' },
  { key: 'CLOUD', desc: 'Scalable, production-ready deployment infrastructure.' },
];
