export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  icon: string;
  gradient: string;
}

export interface Skill {
  name: string;
  category: "ai" | "frontend" | "backend" | "tools";
}

export interface NavLink {
  label: string;
  href: string;
}
