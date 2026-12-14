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

export interface Figure {
  _key: string;
  kind: 'compare' | 'position' | 'range' | 'ring' | 'limit' | 'stat';
  label: string;
  /** Headline value as text; the graphic only illustrates it. */
  display: string;
  from?: number;
  to?: number;
  value?: number;
  max?: number;
  limit?: number;
  limitLabel?: string;
  fromLabel?: string;
  toLabel?: string;
  period?: string;
  note?: string;
  /** Bars are drawn as an index (earlier period = 100) because only the change is known. */
  indexed?: boolean;
  /** From GA4 / Search Console: needs the "all marketing work" caveat. */
  ga?: boolean;
}

export interface ResultEntry { _id: string; order: number; sector: string; summary: string; figures: Figure[] }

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
  shortTitle?: string;
  shortSummary?: string;
  headline?: { value: string; label: string };
  figures?: Figure[];
}

export interface SkillGroup { group: string; items: string[] }
