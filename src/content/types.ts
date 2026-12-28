export type Lang = "tr" | "en";
export type Theme = "dark" | "light";
export type Domain = "linux" | "network" | "security" | "software" | "design";

export type Skill = {
  domain: Domain;
  group: string;
  tr: string;
  en: string;
};

export type Project = {
  slug: string;
  title: string;
  index: string;
  href: string;
  live?: string;
  tags: string[];
  accent: string;
  beam: string;
  span: string;
};
