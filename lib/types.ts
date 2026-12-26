export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  featured?: boolean;
  liveUrl?: string;
  clientUrl?: string;
  serverUrl?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string[];
  tech: string[];
}

export interface DevInfoItem {
  _id: string;
  key: string;
  value: string;
  valueType: 'string' | 'raw';
}

export interface BlogSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  coverImage?: string;
  createdAt: string;
}
