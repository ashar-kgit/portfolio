export type PTBlock = Record<string, unknown> & { _type: string; _key: string };

export interface SiteSettings {
  name: string;
  headline: string;
  intro: string;
  location: string;
  overlap: string[];
  availability: string;
  email: string;
  linkedin: string;
  github: string;
  cvUrl: string;
  showGroundAI: boolean;
  yearsFrontEnd: string;
  yearsDesign: string;
}

export interface Experience {
  _id: string;
  order: number;
  period: string;
  role: string;
  org: string;
  orgConfirmedName?: string;
  mode: string;
  summary: string;
}

export interface Metric { _key: string; label: string; value: string }

export interface RepoLink { _key: string; label: string; url: string }

export interface CaseStudy {
  _id: string;
  order: number;
  slug: { current: string };
  title: string;
  sector: string;
  region: string;
  kind: string;
  role: string;
  stack: string[];
  summary: string;
  pipeline: string[];
  problem: PTBlock[];
  approach: PTBlock[];
  decisions?: PTBlock[];
  verification: PTBlock[];
  outcome: PTBlock[];
  metrics: Metric[];
  links?: RepoLink[];
}

export interface SkillGroup { group: string; items: string[] }
