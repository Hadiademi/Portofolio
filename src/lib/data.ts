import { Project, Skill, NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    id: "gap-analyzer",
    title: "Gap Analyzer with AI",
    description:
      "AI-powered gap analysis tool that identifies compliance gaps and provides actionable recommendations using advanced language models.",
    techStack: ["Python", "LangChain", "OpenAI", "FastAPI"],
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "aml-case-management",
    title: "AML Case Management",
    description:
      "Anti-Money Laundering case management platform for banks, integrating AI for automated risk scoring and intelligent report generation.",
    techStack: ["Next.js", "Python", "AI/ML", "PostgreSQL"],
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: "alert-case-management",
    title: "Alert Case Management",
    description:
      "Intelligent alert management system that prioritizes and routes compliance alerts using AI-driven classification and scoring.",
    techStack: ["React", "TypeScript", "Node.js", "AI"],
    icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: "mros-analyzer",
    title: "MROS Analyzer",
    description:
      "AI tool for analyzing AML cases submitted to MROS (Money Laundering Reporting Office), automating report review and compliance checks.",
    techStack: ["Python", "NLP", "LangChain", "Streamlit"],
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    gradient: "from-orange-500/20 to-amber-500/20",
  },
];

export const skills: Skill[] = [
  { name: "Python", category: "ai" },
  { name: "LangChain", category: "ai" },
  { name: "OpenAI API", category: "ai" },
  { name: "NLP", category: "ai" },
  { name: "Machine Learning", category: "ai" },
  { name: "RAG", category: "ai" },
  { name: "Next.js", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "FastAPI", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Streamlit", category: "tools" },
  { name: "Vercel", category: "tools" },
];

export const socialLinks = {
  email: "hadiademi55@gmail.com",
  linkedin: "https://www.linkedin.com/in/hadi-ademi-5b2b8a253/",
  github: "https://github.com/Hadiademi",
};
