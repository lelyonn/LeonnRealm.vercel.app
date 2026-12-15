export type Language = "id" | "en";

export type LocalizedText = Record<Language, string>;
export type LocalizedList = Record<Language, string[]>;

export type Page = "home" | "about" | "projects" | "blog" | "certificates";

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
  title: LocalizedText;
  focus: LocalizedText;
  description: LocalizedText;
  items: string[];
  proofLink?: { label: LocalizedText; page: Page; slug?: string };
};

export type ProjectCaseStudy = {
  slug: string;
  n: string;
  title: LocalizedText;
  category: ProjectCategory;
  featured: boolean;
  role: LocalizedText;
  year: string;
  blurb: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedList;
  securityHighlights: LocalizedList;
  tradeoffs: LocalizedList;
  outcomes: LocalizedList;
  tags: string[];
  image?: string;
  imageFit?: "cover" | "contain";
  imageBg?: "dark" | "light";
  visualSummary?: LocalizedList;
  credit: LocalizedText;
  github: string | null;
  live: string | null;
  apiUrl?: string | null;
  reportHref?: string | null;
  reportNote?: LocalizedText;
  demoNote?: LocalizedText;
  stackLayers?: {
    layer: LocalizedText;
    tech: string;
    host: string;
  }[];
  verificationMetrics?: {
    metric: LocalizedText;
    result: LocalizedText;
  }[];
  gallery?: {
    src: string;
    caption: LocalizedText;
  }[];
  benchmarks?: {
    node: string;
    service: string;
    role: LocalizedText;
    cpu: string;
    memory: string;
  }[];
  modules?: {
    module: string;
    topic: LocalizedText;
    activity: LocalizedText;
    verification: LocalizedText;
  }[];
};

export type CredentialCategory = "Cloud & Systems" | "Networking & Security" | "Data & Fundamentals";

export type Credential = {
  index: string;
  title: string;
  issuer: string;
  year: string;
  category: CredentialCategory;
  featured?: boolean;
  description: LocalizedText;
  tags: string[];
  credentialType: LocalizedText;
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
  title: LocalizedText;
  date: string;
  category: "Pentest Writeup" | "CTF Writeup" | "Bug Bounty" | "Research" | "Engineering";
  eventBadge?: LocalizedText;
  excerpt: LocalizedText;
  readingTime: LocalizedText;
  tags: string[];
  content?: LocalizedText;
  proofHref?: string;
};

export type RepoHighlight = {
  name: string;
  href: string;
  stack: string;
  summary: LocalizedText;
};
