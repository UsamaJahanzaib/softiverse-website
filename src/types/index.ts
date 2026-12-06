export type ServiceIconKey =
  | "database"
  | "workflow"
  | "globe"
  | "trendingUp"
  | "calendar"
  | "bot"
  | "star"
  | "layers";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  problemSolved: string;
  deliverables: string[];
  businessBenefit: string;
  ctaLabel: string;
  icon: ServiceIconKey;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface IndustryItem {
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactFormPayload {
  fullName: string;
  businessEmail: string;
  companyName?: string;
  website?: string;
  serviceRequired: string;
  projectBudget?: string;
  projectDetails: string;
  honeypot?: string;
}
