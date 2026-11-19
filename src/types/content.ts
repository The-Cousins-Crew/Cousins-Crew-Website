export type FAQ = {q: string;a: string;};

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  deliverables: string[];
  capabilities: {title: string;text: string;}[];
  scope: string[];
  faqs: FAQ[];
};

export type Project = {
  slug: string;
  title: string;
  /** Hero line breaks. Falls back to pairing words in the title. */
  titleLines?: string[];
  category: string;
  categoryLabel: string;
  /** Breadcrumb category when it differs from the metadata label. */
  breadcrumbLabel?: string;
  /** Extra breadcrumb after the category, when the project has a focus area. */
  sector?: string;
  client: string;
  year: string;
  services: string[];
  summary: string;
  image: string;
  gallery: string[];
  galleryAlts?: string[];
  overview: string;
  challenge: string;
  objectives: string[];
  research: string;
  strategy: string;
  designDev: string;
  /** Replaces the default Research / Strategy / Design sequence when set. */
  narrative?: {label: string;text: string;}[];
  features: string[];
  /** Design outcomes. When absent, the page keeps the unverified-results note. */
  outcomes?: string[];
  outcomesNote?: string;
  credits: {role: string;name: string;}[];
  /** Sample studies show the sample badge. Real case studies set this to false. */
  sample?: boolean;
  /** Hidden from work grids. The route still exists so project navigation can link to it. */
  listed?: boolean;
  prevSlug?: string;
  nextSlug?: string;
  /** Nav labels when they should differ from the linked project's category. */
  prevCategory?: string;
  nextCategory?: string;
  /** Replaces the shared inquiry paragraph on this case study only. */
  inquiry?: string;
};

export type ProcessStage = {
  number: string;
  title: string;
  summary: string;
  description: string;
  activities: string[];
  deliverables: string[];
  collaboration: string;
  image: string;
};

export type CrewMember = {
  id: string;
  name: string;
  role: string;
  /** Short name the crew uses for this person. */
  nickname?: string;
  bio: string;
  skills: string[];
  responsibilities: string[];
  image: string;
  portfolio?: string;
};

export type ArticleSection = {heading?: string;paragraphs: string[];};

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  body: ArticleSection[];
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  company: string;
  project: string;
};

export type NavItem = {label: string;to: string;};

export type LegalSection = {heading: string;paragraphs: string[];};