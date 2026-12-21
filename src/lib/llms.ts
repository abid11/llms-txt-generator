import {
  LinkSectionKey,
  LlmsDocument,
  LlmsLinkItem,
  ParsedBulkLink,
  ValidationAdvisory,
  ValidationCheck,
  ValidationIssue,
  ValidationResult,
} from './types';

let idCounter = 0;

export function createId(prefix = 'row'): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

export function createEmptyLink(): LlmsLinkItem {
  return {
    id: createId('link'),
    title: '',
    url: '',
    description: '',
  };
}

export function createEmptyDocument(): LlmsDocument {
  return {
    name: '',
    summary: '',
    details: '',
    pages: [createEmptyLink()],
    optional: [],
  };
}

function isRowTouched(item: LlmsLinkItem): boolean {
  return (
    item.title.trim().length > 0 ||
    item.url.trim().length > 0 ||
    item.description.trim().length > 0
  );
}

export function formatLinkLine(item: LlmsLinkItem): string {
  const title = item.title.trim() || item.url.trim();
  const url = item.url.trim();
  const desc = item.description.trim();
  const base = `- [${title}](${url})`;
  return desc ? `${base}: ${desc}` : base;
}

/**
 * Generates spec-compliant llms.txt Markdown:
 * # H1 name
 * > blockquote summary
 * optional extra details
 * ## Pages
 * ## Optional
 */
export function generateLlmsTxt(doc: LlmsDocument): string {
  const lines: string[] = [];
  const name = doc.name.trim();
  const summary = doc.summary.trim();
  const details = doc.details.trim();

  if (name) {
    lines.push(`# ${name}`);
  }

  if (summary) {
    if (lines.length > 0) lines.push('');
    const summaryLines = summary.split(/\r?\n/).map((line) => line.trim());
    for (const sLine of summaryLines) {
      lines.push(sLine ? `> ${sLine}` : '>');
    }
  }

  if (details) {
    if (lines.length > 0) lines.push('');
    lines.push(details);
  }

  const filledPages = doc.pages.filter(
    (item) => item.title.trim().length > 0 || item.url.trim().length > 0
  );
  if (filledPages.length > 0) {
    if (lines.length > 0) lines.push('');
    lines.push('## Pages');
    lines.push('');
    for (const item of filledPages) {
      lines.push(formatLinkLine(item));
    }
  }

  const filledOptional = doc.optional.filter(
    (item) => item.title.trim().length > 0 || item.url.trim().length > 0
  );
  if (filledOptional.length > 0) {
    if (lines.length > 0) lines.push('');
    lines.push('## Optional');
    lines.push('');
    for (const item of filledOptional) {
      lines.push(formatLinkLine(item));
    }
  }

  return lines.length > 0 ? `${lines.join('\n')}\n` : '';
}

export function isValidHttpsUrl(raw: string): {
  ok: boolean;
  reason?: string;
  canUpgradeHttps?: boolean;
} {
  const value = raw.trim();
  if (!value) {
    return { ok: false, reason: 'URL is empty' };
  }

  if (/^http:\/\//i.test(value)) {
    try {
      const parsed = new URL(value);
      if (parsed.hostname && parsed.hostname.includes('.')) {
        return {
          ok: false,
          reason: 'Uses http:// instead of https://',
          canUpgradeHttps: true,
        };
      }
      return { ok: false, reason: 'Incomplete http:// URL' };
    } catch {
      return { ok: false, reason: 'Invalid URL format' };
    }
  }

  if (!/^https:\/\//i.test(value)) {
    if (value.startsWith('/')) {
      return { ok: false, reason: 'Relative path — use full https:// URL' };
    }
    return { ok: false, reason: 'Missing https:// protocol' };
  }

  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:') {
      return { ok: false, reason: 'Protocol must be https://' };
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return { ok: false, reason: 'Missing valid domain name' };
    }
    if (/\s/.test(value)) {
      return { ok: false, reason: 'URL contains spaces' };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Invalid URL syntax' };
  }
}

export function isAnyValidHttpUrl(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      Boolean(parsed.hostname) &&
      parsed.hostname.includes('.')
    );
  } catch {
    return false;
  }
}

export function validateLlmsDocument(doc: LlmsDocument): ValidationResult {
  const name = doc.name.trim();
  const summary = doc.summary.trim();

  const touchedPages = doc.pages
    .map((item, idx) => ({ item, idx, section: 'pages' as LinkSectionKey }))
    .filter(({ item }) => isRowTouched(item));
  const touchedOptional = doc.optional
    .map((item, idx) => ({ item, idx, section: 'optional' as LinkSectionKey }))
    .filter(({ item }) => isRowTouched(item));

  const allTouched = [...touchedPages, ...touchedOptional];
  const linksWithUrl = allTouched.filter(({ item }) => item.url.trim().length > 0);

  // Check 1: Website / brand name present
  const hasName = name.length > 0;
  const nameCheck: ValidationCheck = {
    id: 'name',
    label: 'Website or brand name present',
    description: 'Appears as the top-level # H1 heading in llms.txt.',
    status: hasName ? 'pass' : 'fail',
    detail: hasName ? `# ${name}` : 'Add your brand or site name.',
    issues: [],
  };

  // Check 2: One-line summary present
  const hasSummary = summary.length > 0;
  const summaryCheck: ValidationCheck = {
    id: 'summary',
    label: 'One-line summary present',
    description: 'Appears as a > blockquote directly below the heading.',
    status: hasSummary ? 'pass' : 'fail',
    detail: hasSummary
      ? `${summary.length} character${summary.length === 1 ? '' : 's'}`
      : 'Add a concise summary describing what your site does.',
    issues: [],
  };

  // Check 3: At least one link
  const hasLink = allTouched.length > 0 && linksWithUrl.length > 0;
  const hasLinkCheck: ValidationCheck = {
    id: 'has_link',
    label: 'At least one link included',
    description: 'List your most important pages under ## Pages.',
    status: hasLink ? 'pass' : 'fail',
    detail: hasLink
      ? `${linksWithUrl.length} link${linksWithUrl.length === 1 ? '' : 's'} total (${touchedPages.filter((t) => t.item.url.trim()).length} core, ${touchedOptional.filter((t) => t.item.url.trim()).length} optional)`
      : 'Add at least one page with a URL.',
    issues: [],
  };

  // Check 4: All links are full https:// URLs
  const urlIssues: ValidationIssue[] = [];
  let httpUpgradeCount = 0;
  for (const { item, idx, section } of allTouched) {
    const check = isValidHttpsUrl(item.url);
    if (!check.ok) {
      if (check.canUpgradeHttps) httpUpgradeCount += 1;
      urlIssues.push({
        section,
        rowIndex: idx + 1,
        id: item.id,
        label: item.title.trim() || `${section === 'pages' ? 'Pages' : 'Optional'} row ${idx + 1}`,
        reason: check.reason || 'Invalid URL',
        canUpgradeHttps: check.canUpgradeHttps,
      });
    }
  }

  const httpsCheck: ValidationCheck = {
    id: 'https_urls',
    label: 'All links use full https:// URLs',
    description: 'Full HTTPS links ensure AI crawlers resolve every page unambiguously.',
    status: allTouched.length === 0 ? 'fail' : urlIssues.length === 0 ? 'pass' : 'fail',
    detail:
      allTouched.length === 0
        ? 'No links to check yet.'
        : urlIssues.length === 0
          ? `All ${allTouched.length} URL${allTouched.length === 1 ? '' : 's'} verified`
          : `${urlIssues.length} link${urlIssues.length === 1 ? '' : 's'} need attention`,
    issues: urlIssues,
  };

  // Check 5: Every link has a title
  const titleIssues: ValidationIssue[] = [];
  for (const { item, idx, section } of allTouched) {
    if (!item.title.trim()) {
      titleIssues.push({
        section,
        rowIndex: idx + 1,
        id: item.id,
        label: item.url.trim() || `${section === 'pages' ? 'Pages' : 'Optional'} row ${idx + 1}`,
        reason: 'Missing link title',
      });
    }
  }

  const titledCheck: ValidationCheck = {
    id: 'all_titled',
    label: 'Every link has a title',
    description: 'Descriptive anchor text helps AI assistants pick the right link.',
    status: allTouched.length === 0 ? 'fail' : titleIssues.length === 0 ? 'pass' : 'fail',
    detail:
      allTouched.length === 0
        ? 'No links to check yet.'
        : titleIssues.length === 0
          ? `All ${allTouched.length} link${allTouched.length === 1 ? '' : 's'} titled`
          : `${titleIssues.length} link${titleIssues.length === 1 ? '' : 's'} missing a title`,
    issues: titleIssues,
  };

  const checks: ValidationCheck[] = [
    nameCheck,
    summaryCheck,
    hasLinkCheck,
    httpsCheck,
    titledCheck,
  ];

  const passedCount = checks.filter((c) => c.status === 'pass').length;
  const totalCount = checks.length;
  const score = Math.round((passedCount / totalCount) * 100);

  // Non-blocking helpful advisories
  const advisories: ValidationAdvisory[] = [];
  if (summary.length > 220) {
    advisories.push({
      id: 'summary-length',
      message: `Summary is ${summary.length} characters. Keeping it under 180 characters improves readability in context windows.`,
    });
  }

  const seenUrls = new Map<string, number>();
  for (const { item } of linksWithUrl) {
    const normalized = item.url.trim().toLowerCase().replace(/\/+$/, '');
    seenUrls.set(normalized, (seenUrls.get(normalized) ?? 0) + 1);
  }
  const duplicateCount = Array.from(seenUrls.values()).filter((count) => count > 1).length;
  if (duplicateCount > 0) {
    advisories.push({
      id: 'duplicate-urls',
      message: `${duplicateCount} duplicate URL${duplicateCount === 1 ? '' : 's'} detected across your links.`,
    });
  }

  if (touchedPages.length === 0 && touchedOptional.length > 0) {
    advisories.push({
      id: 'only-optional',
      message: 'All links are in Optional. Move your core pages into the main Pages section.',
    });
  }

  return {
    score,
    passedCount,
    totalCount,
    isValid: passedCount === totalCount,
    checks,
    advisories,
    httpUpgradeCount,
    totalLinks: allTouched.length,
  };
}

const ACRONYMS = new Set([
  'api',
  'apis',
  'ai',
  'cli',
  'css',
  'faq',
  'faqs',
  'gdpr',
  'hipaa',
  'html',
  'http',
  'https',
  'id',
  'ios',
  'json',
  'llm',
  'llms',
  'md',
  'oauth',
  'pdf',
  'rest',
  'saas',
  'sdk',
  'seo',
  'sla',
  'soc',
  'sql',
  'sso',
  'tos',
  'ui',
  'url',
  'ux',
  'xml',
]);

const LOWERCASE_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'vs']);

function humanizeSegment(segment: string): string {
  const cleaned = decodeURIComponent(segment)
    .replace(/\.(html?|php|aspx?|md|txt|xml)$/i, '')
    .replace(/^v\d+$/i, (m) => m.toUpperCase())
    .replace(/[-_]+/g, ' ')
    .trim();

  if (!cleaned) return '';

  const words = cleaned.split(/\s+/);
  return words
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (ACRONYMS.has(lower)) {
        if (lower === 'llms') return 'llms';
        if (lower === 'apis') return 'APIs';
        if (lower === 'faqs') return 'FAQs';
        return lower.toUpperCase();
      }
      if (index > 0 && LOWERCASE_WORDS.has(lower)) {
        return lower;
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function deriveTitleFromUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  try {
    const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProto);
    const segments = parsed.pathname.split('/').filter(Boolean);

    if (segments.length === 0) {
      return 'Home';
    }

    const last = segments[segments.length - 1];
    if (segments.length >= 2 && /^(index|overview|home|README)$/i.test(last.replace(/\.\w+$/, ''))) {
      return humanizeSegment(segments[segments.length - 2]) || 'Overview';
    }

    const lastTitle = humanizeSegment(last);
    if (!lastTitle) return 'Home';

    // If the slug is very generic (e.g. "overview" or "v1"), prepend parent context
    if (
      segments.length >= 2 &&
      /^(getting started|quickstart|reference|guide|guides|docs|changelog|pricing|about|v\d+)$/i.test(
        lastTitle
      )
    ) {
      const parentTitle = humanizeSegment(segments[segments.length - 2]);
      if (parentTitle && parentTitle.toLowerCase() !== lastTitle.toLowerCase()) {
        return `${parentTitle} — ${lastTitle}`;
      }
    }

    return lastTitle;
  } catch {
    return trimmed.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  }
}

export function parseBulkInput(rawText: string): ParsedBulkLink[] {
  const lines = rawText.split(/\r?\n/);
  const results: ParsedBulkLink[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    // 1. Markdown list item: - [Title](url): optional desc
    const mdMatch = line.match(/^(?:[-*]\s*)?\[([^\]]*)\]\(([^)\s]+)\)\s*(?::\s*(.*))?$/);
    if (mdMatch) {
      const url = mdMatch[2].trim();
      const title = mdMatch[1].trim() || deriveTitleFromUrl(url);
      const description = (mdMatch[3] || '').trim();
      results.push({
        title,
        url,
        description,
        validUrl: isValidHttpsUrl(url).ok,
      });
      continue;
    }

    // 2. Pipe or tab separated: Title | URL | Optional Description
    if (line.includes('|') || line.includes('\t')) {
      const sep = line.includes('|') ? '|' : '\t';
      const parts = line.split(sep).map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        const firstIsUrl = /^https?:\/\//i.test(parts[0]);
        const url = firstIsUrl ? parts[0] : parts[1];
        const title = firstIsUrl ? parts[1] : parts[0];
        const description = parts[2] || '';
        results.push({
          title: title || deriveTitleFromUrl(url),
          url,
          description,
          validUrl: isValidHttpsUrl(url).ok,
        });
        continue;
      }
    }

    // 3. Plain URL (possibly prefixed with "- " or bullet)
    const stripped = line.replace(/^[-*]\s+/, '').trim();
    const firstToken = stripped.split(/\s+/)[0];
    const url = firstToken;
    results.push({
      title: deriveTitleFromUrl(url),
      url,
      description: '',
      validUrl: isValidHttpsUrl(url).ok,
    });
  }

  return results;
}

/**
 * Parses an existing llms.txt Markdown file into structured form state.
 */
export function parseLlmsTxt(markdown: string): LlmsDocument {
  const lines = markdown.split(/\r?\n/);
  let name = '';
  const summaryLines: string[] = [];
  const detailLines: string[] = [];
  const pages: LlmsLinkItem[] = [];
  const optional: LlmsLinkItem[] = [];

  type ParseState = 'intro' | 'section';
  let state: ParseState = 'intro';
  let currentSection: LinkSectionKey = 'pages';
  let passedSummary = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (state === 'intro') {
      if (trimmed.startsWith('# ') && !name) {
        name = trimmed.slice(2).trim();
        continue;
      }
      if (trimmed.startsWith('>')) {
        if (!passedSummary) {
          summaryLines.push(trimmed.replace(/^>\s?/, ''));
          continue;
        }
      } else if (summaryLines.length > 0 && trimmed.length > 0 && !trimmed.startsWith('## ')) {
        passedSummary = true;
      }
      if (trimmed.startsWith('## ')) {
        state = 'section';
        const heading = trimmed.slice(3).trim().toLowerCase();
        currentSection = heading.includes('optional') ? 'optional' : 'pages';
        continue;
      }
      if (trimmed.length > 0) {
        detailLines.push(rawLine);
      } else if (detailLines.length > 0) {
        detailLines.push('');
      }
    } else {
      if (trimmed.startsWith('## ')) {
        const heading = trimmed.slice(3).trim().toLowerCase();
        currentSection = heading.includes('optional') ? 'optional' : 'pages';
        continue;
      }

      const mdMatch = trimmed.match(/^[-*]\s*\[([^\]]*)\]\(([^)\s]+)\)\s*(?::\s*(.*))?$/);
      if (mdMatch) {
        const link: LlmsLinkItem = {
          id: createId('imp'),
          title: mdMatch[1].trim(),
          url: mdMatch[2].trim(),
          description: (mdMatch[3] || '').trim(),
        };
        if (currentSection === 'optional') {
          optional.push(link);
        } else {
          pages.push(link);
        }
      } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const bare = trimmed.slice(2).trim();
        if (bare) {
          const link: LlmsLinkItem = {
            id: createId('imp'),
            title: isAnyValidHttpUrl(bare) ? deriveTitleFromUrl(bare) : bare,
            url: isAnyValidHttpUrl(bare) ? bare : '',
            description: '',
          };
          if (currentSection === 'optional') {
            optional.push(link);
          } else {
            pages.push(link);
          }
        }
      }
    }
  }

  return {
    name,
    summary: summaryLines.join('\n').trim(),
    details: detailLines.join('\n').trim(),
    pages: pages.length > 0 ? pages : [createEmptyLink()],
    optional,
  };
}
