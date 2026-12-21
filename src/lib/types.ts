export type LinkSectionKey = 'pages' | 'optional';

export interface LlmsLinkItem {
  id: string;
  title: string;
  url: string;
  description: string;
}

export interface LlmsDocument {
  name: string;
  summary: string;
  details: string;
  pages: LlmsLinkItem[];
  optional: LlmsLinkItem[];
}

export type ValidationStatus = 'pass' | 'fail' | 'warn';

export interface ValidationIssue {
  section: LinkSectionKey;
  rowIndex: number;
  id: string;
  label: string;
  reason: string;
  canUpgradeHttps?: boolean;
}

export interface ValidationCheck {
  id: 'name' | 'summary' | 'has_link' | 'https_urls' | 'all_titled';
  label: string;
  description: string;
  status: ValidationStatus;
  detail: string;
  issues: ValidationIssue[];
}

export interface ValidationAdvisory {
  id: string;
  message: string;
}

export interface ValidationResult {
  score: number;
  passedCount: number;
  totalCount: number;
  isValid: boolean;
  checks: ValidationCheck[];
  advisories: ValidationAdvisory[];
  httpUpgradeCount: number;
  totalLinks: number;
}

export interface ParsedBulkLink {
  title: string;
  url: string;
  description: string;
  validUrl: boolean;
}

export interface ExamplePreset {
  id: 'agency' | 'docs' | 'clinic';
  label: string;
  shortDesc: string;
  document: LlmsDocument;
}

export interface FaqItem {
  question: string;
  answer: string;
}
