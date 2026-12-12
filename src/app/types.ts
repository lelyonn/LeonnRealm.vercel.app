export type Page = "home" | "about" | "projects" | "blog";

export type RouteState = {
  page: Page;
  slug: string | null;
};

export type ProjectCategory =
  | "Full-Stack Web"
  | "Cyber Security"
  | "Client & Archive";

export type CapabilityGroup = {
  index: string;
  title: string;
  focus: string;
  description: string;
  items: string[];
  proofLink?: { label: string; page: Page; slug?: string };
};

export type ProjectCaseStudy = {
  slug: string;
  n: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  role: string;
  year: string;
  blurb: string;
  problem: string;
  architecture: string[];
  securityHighlights: string[];
  tradeoffs: string[];
  outcomes: string[];
  tags: string[];
  image?: string;
  imageFit?: "cover" | "contain";
  imageBg?: "dark" | "light";
  visualSummary?: string[];
  credit: string;
  github: string | null;
  live: string | null;
  reportHref?: string | null;
  reportNote?: string;
  demoNote?: string;
  benchmarks?: {
    node: string;
    service: string;
    role: string;
    cpu: string;
    memory: string;
  }[];
  modules?: {
    module: string;
    topic: string;
    activity: string;
    verification: string;
  }[];
};

export type CredentialCategory = "Cloud & Systems" | "Networking & Security" | "Data & Fundamentals";

export type Credential = {
  index: string;
  title: string;
  issuer: string;
  year: string;
  category: CredentialCategory;
  description: string;
  tags: string[];
  credentialType: string;
  mediaHref: string;
};

export type Competition = {
  index: string;
  name: string;
  batch: string;
  year: string;
  category: string;
  organizer: string;
  description: string;
  highlights: string[];
  tags: string[];
  proofHref: string;
  writeupSlug?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: "Pentest Writeup" | "CTF Writeup" | "Bug Bounty" | "Research" | "Engineering";
  eventBadge?: string;
  excerpt: string;
  readingTime: string;
  tags: string[];
  content?: string;
  proofHref?: string;
};

export type RepoHighlight = {
  name: string;
  href: string;
  stack: string;
  summary: string;
};
