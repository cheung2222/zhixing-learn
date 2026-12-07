export type Subject = {
  slug: string;
  zh: string;
  en: string;
  tagline: string;
  icon: string;
  tile: [string, string];
};

export type Category = {
  slug: string;
  subject: string;
  zh: string;
};

export type Chapter = {
  slug: string;
  title: string;
  summary: string;
  sections: string[];
};

export type Course = {
  slug: string;
  subject: string;
  category: string;
  title: string;
  summary: string;
  hasInteractive: boolean;
  chapters: Chapter[];
};

export type ResourceKind = "textbook" | "video" | "interactive" | "article";

export type Resource = {
  id: string;
  kind: ResourceKind;
  title: string;
  summary: string;
  subject?: string;
  tags: string[];
  duration?: string;
  body?: string[];
};

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  yearlyPerMonth: number;
  featured?: boolean;
  quota: string;
  features: string[];
  cta: string;
  href: string;
};

export type Release = {
  id: string;
  platform: "windows" | "macos";
  platformLabel: string;
  arch: "x86_64" | "aarch64";
  archLabel: string;
  version: string;
  size: string;
  sha256: string;
  date: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type FeatureValue = {
  title: string;
  desc: string;
  points: string[];
  cta: string;
  href: string;
};

export type FeaturePage = {
  slug: string;
  name: string;
  shortName: string;
  heroTitle: [string, string];
  heroSub: string;
  heroCta: string;
  demoTitle: string;
  demoSub: string;
  values: FeatureValue[];
  faqTitle: string;
  faq: FaqItem[];
  endTitle: string;
  endSub: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavLink[];
};
