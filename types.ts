export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  repoLink?: string;
  demoLink?: string;
  features: string[];
  type: 'Personal' | 'University' | 'Freelance';
}

export interface SkillCategory {
  category: string;
  items: string[];
  icon: React.ReactNode;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}