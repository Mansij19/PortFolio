export interface Project {
  id: string;
  title: string;
  headline: string;
  description: string;
  detailedDescription: string;
  tags: string[];
  features: string[];
  category: string;
  iconName: 'dashboard' | 'shopping_cart' | 'group_work';
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
  type: 'work' | 'education';
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'language' | 'css' | 'javascript' | 'architecture';
  summary: string;
  skills: string[];
  detailedProficiency: { name: string; level: number }[];
}

export interface ContactFormInput {
  name: string;
  email: string;
  projectType: string;
  message: string;
}
