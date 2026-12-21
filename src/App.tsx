/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { BulkPasteModal } from './components/BulkPasteModal';
import { ImportModal } from './components/ImportModal';
import { LinkSectionEditor } from './components/LinkSectionEditor';
import { MarkdownPreview } from './components/MarkdownPreview';
import { SeoContent } from './components/SeoContent';
import { ValidatorPanel } from './components/ValidatorPanel';
import { EXAMPLE_PRESETS } from './data/examples';
import {
  createEmptyDocument,
  createEmptyLink,
  generateLlmsTxt,
  validateLlmsDocument,
} from './lib/llms';
import { LinkSectionKey, LlmsDocument, LlmsLinkItem } from './lib/types';

const STORAGE_KEY = 'llms_txt_generator_draft_v1';

function cloneDocument(doc: LlmsDocument): LlmsDocument {
  return {
    name: doc.name,
    summary: doc.summary,
    details: doc.details,
    pages: doc.pages.map((item) => ({ ...item })),
    optional: doc.optional.map((item) => ({ ...item })),
  };
}

function loadInitialDocument(): { doc: LlmsDocument; presetId: string | null } {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<LlmsDocument>;
      if (
        typeof parsed.name === 'string' &&
        typeof parsed.summary === 'string' &&
        Array.isArray(parsed.pages) &&
        Array.isArray(parsed.optional)
      ) {
        return {
          doc: {
            name: parsed.name,
            summary: parsed.summary,
            details: typeof parsed.details === 'string' ? parsed.details : '',
            pages: parsed.pages,
            optional: parsed.optional,
          },
          presetId: null,
        };
      }
    }
  } catch {
    // Ignore localStorage read errors in restricted browsing contexts
  }

  return {
    doc: cloneDocument(EXAMPLE_PRESETS[0].document),
    presetId: EXAMPLE_PRESETS[0].id,
  };
}

export default function App() {
  const initialRef = useRef<{ doc: LlmsDocument; presetId: string | null } | null>(null);
  if (!initialRef.current) {
    initialRef.current = loadInitialDocument();
  }

  const [doc, setDoc] = useState<LlmsDocument>(initialRef.current.doc);
  const [activePreset, setActivePreset] = useState<string | null>(initialRef.current.presetId);
  const [copied, setCopied] = useState(false);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkSection, setBulkSection] = useState<LinkSectionKey>('pages');
  const [importOpen, setImportOpen] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [doc]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const markdown = useMemo(() => generateLlmsTxt(doc), [doc]);
  const validation = useMemo(() => validateLlmsDocument(doc), [doc]);

  const handleLoadPreset = (presetId: string) => {
    const preset = EXAMPLE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setDoc(cloneDocument(preset.document));
    setActivePreset(preset.id);
    setHighlightedId(null);
  };

  const handleClear = () => {
    setDoc(createEmptyDocument());
    setActivePreset(null);
    setHighlightedId(null);
  };

  const handleSectionChange = (sectionKey: LinkSectionKey, nextItems: LlmsLinkItem[]) => {
    setActivePreset(null);
    setDoc((prev) => ({ ...prev, [sectionKey]: nextItems }));
  };

  const handleAddLink = (sectionKey: LinkSectionKey) => {
    setActivePreset(null);
    const nextItem = createEmptyLink();
    setDoc((prev) => ({
      ...prev,
      [sectionKey]: [...prev[sectionKey], nextItem],
    }));
    window.setTimeout(() => {
      document.getElementById(`title-${nextItem.id}`)?.focus();
    }, 30);
  };

  const handleOpenBulk = (sectionKey: LinkSectionKey) => {
    setBulkSection(sectionKey);
    setBulkOpen(true);
  };

  const handleInsertBulk = (sectionKey: LinkSectionKey, newLinks: LlmsLinkItem[]) => {
    setActivePreset(null);
    setDoc((prev) => {
      const existing = prev[sectionKey].filter(
        (item) => item.title.trim() || item.url.trim() || item.description.trim()
      );
      return {
        ...prev,
        [sectionKey]: [...existing, ...newLinks],
      };
    });
  };

  const handleImportDoc = (imported: LlmsDocument) => {
    setDoc(imported);
    setActivePreset(null);
    setHighlightedId(null);
  };

  const handleCopy = async () => {
    if (!markdown) return;
    try {
      await navigator.clipboard.writeText(markdown);
    } catch {
      const fallback = document.createElement('textarea');
      fallback.value = markdown;
      fallback.setAttribute('readonly', '');
      fallback.style.position = 'fixed';
      fallback.style.opacity = '0';
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand('copy');
      document.body.removeChild(fallback);
    }
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!markdown) return;
    const blob = new Blob([markdown], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'llms.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleJumpToRow = (rowId: string) => {
    const el = document.getElementById(`link-row-${rowId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedId(rowId);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => setHighlightedId(null), 2200);
    }
  };

  const handleUpgradeAllHttps = () => {
    setActivePreset(null);
    const upgrade = (list: LlmsLinkItem[]) =>
      list.map((item) => ({
        ...item,
        url: item.url.trim().replace(/^http:\/\//i, 'https://'),
      }));
    setDoc((prev) => ({
      ...prev,
      pages: upgrade(prev.pages),
      optional: upgrade(prev.optional),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#0F172A]">
      {/* Top Bar Contract: Brand wordmark — 4 single-line links — 1 primary action */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E2E6EC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-15 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            llms.txt
          </a>

          <nav
            aria-label="Page sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]"
          >
            <a
              href="#what-is-it"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              What is it
            </a>
            <a
              href="#how-to-use"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How to use
            </a>
            <a
              href="#vs-robots"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              vs robots.txt
            </a>
            <a
              href="#faq"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={handleDownload}
            disabled={!markdown}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-40 disabled:pointer-events-none rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
          {/* Compact Editorial Intro */}
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12] text-[#0F172A] text-balance">
              llms.txt Generator &amp; Validator
            </h1>
            <p className="mt-3 text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-[62ch]">
              Build a valid Markdown guide so ChatGPT, Claude, and Gemini understand your website.
              Free, instant, and processed entirely in your browser.
            </p>
          </div>

          {/* Preset & Utility Toolbar */}
          <div className="mt-7 pb-4 border-b border-[#E2E6EC] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#64748B] mr-1">Examples:</span>
              <div className="inline-flex items-center gap-1 p-1 bg-[#EAECEF] rounded-lg">
                {EXAMPLE_PRESETS.map((preset) => {
                  const isActive = activePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleLoadPreset(preset.id)}
                      title={preset.shortDesc}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium">
              <button
                type="button"
                onClick={() => setImportOpen(true)}
                className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                Import existing
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 text-[#64748B] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Clear
              </button>
            </div>
          </div>

          {/* Primary 2-Column Workspace */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Form Builder */}
            <div className="lg:col-span-7 bg-white border border-[#E2E6EC] rounded-xl px-5 sm:px-7 divide-y divide-[#E2E6EC]">
              {/* Site details */}
              <section aria-labelledby="section-overview" className="py-6 space-y-4">
                <div>
                  <h2
                    id="section-overview"
                    className="text-base font-semibold text-[#0F172A] tracking-tight"
                  >
                    Site details
                  </h2>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    Introduce your brand or documentation portal at the top of the file.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <label
                      htmlFor="site-name"
                      className="text-sm font-medium text-[#0F172A]"
                    >
                      Website or brand name
                    </label>
                    <span className="font-mono text-xs text-[#94A3B8]"># H1</span>
                  </div>
                  <input
                    id="site-name"
                    type="text"
                    value={doc.name}
                    onChange={(e) => {
                      setActivePreset(null);
                      setDoc((prev) => ({ ...prev, name: e.target.value }));
                    }}
                    placeholder="e.g. Northlight Digital"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-md transition-colors"
                  />
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <label
                      htmlFor="site-summary"
                      className="text-sm font-medium text-[#0F172A]"
                    >
                      One-line summary
                    </label>
                    <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                      &gt; quote · {doc.summary.length} chars
                    </span>
                  </div>
                  <textarea
                    id="site-summary"
                    rows={2}
                    value={doc.summary}
                    onChange={(e) => {
                      setActivePreset(null);
                      setDoc((prev) => ({ ...prev, summary: e.target.value }));
                    }}
                    placeholder="Concise description of who you serve and what your website offers."
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-md transition-colors resize-y"
                  />
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <label
                      htmlFor="site-details"
                      className="text-sm font-medium text-[#0F172A]"
                    >
                      Extra details{' '}
                      <span className="font-normal text-[#94A3B8]">(optional)</span>
                    </label>
                    <span className="font-mono text-xs text-[#94A3B8]">body text</span>
                  </div>
                  <textarea
                    id="site-details"
                    rows={3}
                    value={doc.details}
                    onChange={(e) => {
                      setActivePreset(null);
                      setDoc((prev) => ({ ...prev, details: e.target.value }));
                    }}
                    placeholder="Add helpful context such as location, API base URL, hours, or supported platforms."
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-md transition-colors resize-y"
                  />
                </div>
              </section>

              {/* Important pages */}
              <LinkSectionEditor
                sectionKey="pages"
                title="Important pages"
                headingSyntax="## Pages"
                helperText="Your core URLs — services, pricing, docs quickstart, or contact page."
                items={doc.pages}
                highlightedId={highlightedId}
                onChange={handleSectionChange}
                onAdd={handleAddLink}
                onOpenBulk={handleOpenBulk}
              />

              {/* Optional pages */}
              <LinkSectionEditor
                sectionKey="optional"
                title="Optional pages"
                headingSyntax="## Optional"
                helperText="Secondary links AI assistants can skip when context space is limited."
                items={doc.optional}
                highlightedId={highlightedId}
                onChange={handleSectionChange}
                onAdd={handleAddLink}
                onOpenBulk={handleOpenBulk}
              />
            </div>

            {/* Right Column: Live Preview & Validator */}
            <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-5">
              <MarkdownPreview
                markdown={markdown}
                doc={doc}
                onDownload={handleDownload}
                onCopy={handleCopy}
                copied={copied}
              />
              <ValidatorPanel
                validation={validation}
                onJumpToRow={handleJumpToRow}
                onUpgradeAllHttps={handleUpgradeAllHttps}
              />
            </div>
          </div>
        </div>

        {/* SEO Content Sections */}
        <SeoContent />
      </main>

      <footer className="border-t border-[#E2E6EC] bg-[#F8F9FB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            <span className="font-medium text-[#0F172A]">llms.txt Generator &amp; Validator</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Client-side only — no sign-up, no tracking, no server uploads.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#what-is-it" className="hover:text-[#0F172A] transition-colors">
              What is it
            </a>
            <a href="#how-to-use" className="hover:text-[#0F172A] transition-colors">
              How to use
            </a>
            <a href="#vs-robots" className="hover:text-[#0F172A] transition-colors">
              vs robots.txt
            </a>
            <a href="#faq" className="hover:text-[#0F172A] transition-colors">
              FAQ
            </a>
          </div>
        </div>
      </footer>

      <BulkPasteModal
        open={bulkOpen}
        initialSection={bulkSection}
        onClose={() => setBulkOpen(false)}
        onInsert={handleInsertBulk}
      />

      <ImportModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onImport={handleImportDoc}
      />
    </div>
  );
}
