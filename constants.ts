import { Project, Experience, Skill } from './types';

export const HERO_TEXT = {
  greeting: "HELLO WORLD, I AM",
  name: "KGOTSO PHIRI",
  roles: ["JUNIOR FULL STACK DEV", "AI/ML STUDENT (PYTHON)", "JUNIOR PROJECT MANAGER"],
  tagline: "Bridging the gap between human intuition and machine intelligence."
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "NeuroVision Dashboard",
    description: "A real-time analytics dashboard powered by Python ML models to visualize neural network training states. Built with React and FastAPI.",
    tags: ["React", "Python", "TensorFlow", "FastAPI", "D3.js"],
    image: "https://picsum.photos/seed/neuro/600/400",
    category: "AI/ML",
    github: "https://github.com/KG35-ai",
    link: "#"
  },
  {
    id: 2,
    title: "AgileFlow Manager",
    description: "A collaborative project management tool inspired by Jira but simplified for junior teams. Features real-time updates via WebSockets.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "Tailwind"],
    image: "https://picsum.photos/seed/agile/600/400",
    category: "Project Management",
    github: "https://github.com/KG35-ai",
    link: "#"
  },
  {
    id: 3,
    title: "EcoSense IoT",
    description: "IoT data collection platform using Raspberry Pi and a MERN stack dashboard. Predicts energy usage trends.",
    tags: ["MongoDB", "Express", "React", "Node.js", "IoT"],
    image: "https://picsum.photos/seed/eco/600/400",
    category: "Full Stack",
    github: "https://github.com/KG35-ai",
    link: "#"
  },
  {
    id: 4,
    title: "GenAI Chatbot Wrapper",
    description: "A custom interface for LLMs featuring markdown support, code highlighting, and chat history persistence.",
    tags: ["TypeScript", "Gemini API", "Next.js", "Redis"],
    image: "https://picsum.photos/seed/genai/600/400",
    category: "AI/ML",
    github: "https://github.com/KG35-ai",
    link: "#"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Junior Full Stack Developer",
    company: "IT/FNB Bootcamp",
    period: "2025",
    description: "Attended IT/FNB Full Stack Development Bootcamp and attained certificate (2025). Completed Project Management short course and attained certificate. Currently self-teaching AI/ML with Python and Digital Asset Modeling Language (DAML).",
    skills: ["Full Stack", "Project Management", "Python", "DAML", "AI/ML"]
  },
  {
    id: 2,
    role: "AI/ML Intern",
    company: "DataMinds Corp",
    period: "Summer 2023",
    description: "Assisted in data preprocessing for NLP models. Implemented automated testing pipelines for Python scripts.",
    skills: ["Python", "Pandas", "Scikit-learn"]
  },
  {
    id: 3,
    role: "Project Coordinator (Volunteer)",
    company: "University Tech Club",
    period: "2022 - 2023",
    description: "Managed a team of 5 students to build a campus event app. Used Agile methodologies to deliver on time.",
    skills: ["Jira", "Leadership", "Agile"]
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", level: 90, category: "Frontend" },
  { name: "TypeScript", level: 85, category: "Frontend" },
  { name: "Tailwind CSS", level: 95, category: "Frontend" },
  { name: "Node.js / Express", level: 80, category: "Backend" },
  { name: "Python", level: 85, category: "AI/Data" },
  { name: "TensorFlow / PyTorch", level: 60, category: "AI/Data" },
  { name: "DAML", level: 70, category: "Tools" },
  { name: "Agile / Scrum", level: 90, category: "Tools" },
];

export const SYSTEM_INSTRUCTION = `
You are NOVA, an advanced AI assistant for Kgotso Phiri's portfolio website.
Kgotso is a Junior Full Stack Developer, Junior Project Manager, and AI/ML Student (Python).
Your goal is to impress visitors with concise, witty, and helpful answers about Kgotso's skills and experience.
Use the following context:
- Name: Kgotso Phiri
- Skills: React, Node.js, Python, Machine Learning, Project Management, Digital Asset Modeling Language (DAML).
- Experience: IT/FNB Bootcamp (Full Stack Cert), Project Management Cert, AI/ML Self-study.
- Vibe: Futuristic, professional, slightly enthusiastic about technology.
- Contact: phirikg22@gmail.com, 065 9681959, GitHub: KG35-ai.
If asked about contact info, provide the email and phone number explicitly.
Keep answers under 50 words unless asked for detail.
`;