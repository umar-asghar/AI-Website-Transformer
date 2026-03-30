export type NormalizedPage = {
  url: string;
  title: string;
  headings: string[];
  paragraphs: string[];
  images: string[];
  html: string;
};

export type WebsiteAnalysis = {
  summary: string;
  detectedSections: string[];
  layoutIssues: string[];
  spacingProblems: string[];
  typographyProblems: string[];
  uxIssues: string[];
  preservationNotes: string[];
};

export type NavigationItem = {
  label: string;
  slug: string;
};

export type SiteStructure = {
  pages: string[];
  navigation: NavigationItem[];
};

export type RefactorHeroSection = {
  type: "hero";
  title: string;
  subtitle: string;
  cta: string;
  image: string;
};

export type RefactorFeatureItem = {
  title: string;
  description: string;
  image: string;
};

export type RefactorFeaturesSection = {
  type: "features";
  items: RefactorFeatureItem[];
};

export type RefactorContentSection = {
  type: "content";
  title: string;
  text: string;
  image: string;
};

export type RefactorTestimonialsSection = {
  type: "testimonials";
  items: string[];
};

export type RefactorCtaSection = {
  type: "cta";
  text: string;
  button: string;
};

export type RefactorFooterSection = {
  type: "footer";
  content: string;
};

export type GeneratedSection =
  | RefactorHeroSection
  | RefactorFeaturesSection
  | RefactorContentSection
  | RefactorTestimonialsSection
  | RefactorCtaSection
  | RefactorFooterSection;

export type GeneratedPage = {
  slug: string;
  name: string;
  sections: GeneratedSection[];
  improvements: string[];
  sourcePageUrl: string;
};

export type ExportBundle = {
  files: Record<string, string>;
};

export type TransformSummary = {
  sessionId: string;
  sourceUrl: string;
  crawledAt: string;
  pageCount: number;
  generatedPageCount: number;
  title: string;
  previewSlug: string;
};

export type LeadRecord = {
  id: string;
  name: string;
  email: string;
  business: string;
  projectId?: string;
  createdAt: string;
};

export type TransformResult = {
  sessionId: string;
  sourceUrl: string;
  crawledAt: string;
  pages: NormalizedPage[];
  analysis: WebsiteAnalysis;
  structure: SiteStructure;
  generatedPages: Record<string, GeneratedPage>;
  exportBundle?: ExportBundle;
};
