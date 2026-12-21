/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, Download, Menu, RotateCcw, Upload, X } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { ArticlePage } from './components/ArticlePage';
import { BlogPage, HomeBlogStrip } from './components/BlogPage';
import { BulkPasteModal } from './components/BulkPasteModal';
import { ContactPage } from './components/ContactPage';
import {
  CookieBanner,
  CookieChoice,
  readCookieConsent,
  saveCookieConsent,
} from './components/CookieBanner';
import { ImportModal } from './components/ImportModal';
import { LinkSectionEditor } from './components/LinkSectionEditor';
import { MarkdownPreview } from './components/MarkdownPreview';
import { PrivacyPage } from './components/PrivacyPage';
import { SeoContent } from './components/SeoContent';
import { ValidatorPanel } from './components/ValidatorPanel';
import { BLOG_POSTS, getBlogPostBySlug } from './data/blogPosts';
import { EXAMPLE_PRESETS } from './data/examples';
import {
  createEmptyDocument,
  createEmptyLink,
  generateLlmsTxt,
  validateLlmsDocument,
} from './lib/llms';
import { RouteView, routeToHash, useHashRouter } from './lib/router';
import { LinkSectionKey, LlmsDocument, LlmsLinkItem } from './lib/types';
import { usePageMeta } from './lib/usePageMeta';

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

function getMetaForRoute(route: RouteView): { title: string; description: string } {
  switch (route.page) {
    case 'home':
      return {
        title: 'llms.txt Generator & Validator — Free Online Tool',
        description:
          'Free llms txt generator and validator. Build a clean, valid llms.txt Markdown file in seconds so ChatGPT, Claude, and Gemini accurately understand your website.',
      };
    case 'blog':
      return {
        title: 'Blog — Guides on llms.txt & AI Search Visibility',
        description:
          'Original articles and practical checklists explaining llms.txt, AI crawler discovery, structured documentation, and clear visibility across ChatGPT, Claude, and Gemini.',
      };
    case 'article': {
      const post = getBlogPostBySlug(route.slug) ?? BLOG_POSTS[0];
      return {
        title: post.seoTitle,
        description: post.metaDescription,
      };
    }
    case 'about':
      return {
        title: 'About Us — llms.txt Generator & Validator',
        description:
          'Learn how llms.txt Generator & Validator helps teams create clean, browser-only Markdown guides with transparent editorial and privacy standards.',
      };
    case 'privacy':
      return {
        title: 'Privacy Policy — llms.txt Generator & Validator',
        description:
          'Read our Privacy Policy covering local browser storage, cookies, Google AdSense third-party advertising cookies, and how to opt out of personalized ads.',
      };
    case 'contact':
      return {
        title: 'Contact Us — llms.txt Generator & Validator',
        description:
          'Send feedback, bug reports, guide suggestions, or privacy inquiries to the llms.txt Generator & Validator team via email.',
      };
  }
}

export default function App() {
  const { route, navigate } = useHashRouter();
  const pageMeta = getMetaForRoute(route);
  usePageMeta(pageMeta);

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [cookieChoice, setCookieChoice] = useState<CookieChoice | null>(null);
  const [cookieBannerOpen, setCookieBannerOpen] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const stored = readCookieConsent();
    if (stored) {
      setCookieChoice(stored.choice);
      setCookieBannerOpen(false);
    } else {
      setCookieBannerOpen(true);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [doc]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [route]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const markdown = useMemo(() => generateLlmsTxt(doc), [doc]);
  const validation = useMemo(() => validateLlmsDocument(doc), [doc]);

  const handleCookieDecision = (choice: CookieChoice) => {
    saveCookieConsent(choice);
    setCookieChoice(choice);
    setCookieBannerOpen(false);
  };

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

  const scrollToWorkspace = () => {
    const el = document.getElementById('generator-workspace');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const navItems: { label: string; route: RouteView; active: boolean }[] = [
    { label: 'Generator', route: { page: 'home' }, active: route.page === 'home' },
    {
      label: 'Blog',
      route: { page: 'blog' },
      active: route.page === 'blog' || route.page === 'article',
    },
    { label: 'About', route: { page: 'about' }, active: route.page === 'about' },
    { label: 'Contact', route: { page: 'contact' }, active: route.page === 'contact' },
  ];

  const activeArticle =
    route.page === 'article' ? getBlogPostBySlug(route.slug) ?? BLOG_POSTS[0] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFB] text-[#0B0F19] overflow-x-clip">
      {/* Top Bar Contract: Single-element wordmark — 4 concise nav links — 1 primary action */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href={routeToHash({ page: 'home' })}
            onClick={(e) => {
              e.preventDefault();
              navigate({ page: 'home' });
            }}
            className="font-display text-lg font-bold tracking-[-0.02em] text-[#0B0F19] whitespace-nowrap shrink-0"
          >
            llms.txt
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={routeToHash(item.route)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.route);
                }}
                aria-current={item.active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B0F19] ${
                  item.active
                    ? 'text-[#0B0F19] underline underline-offset-8 decoration-[#1D4ED8] decoration-2'
                    : 'text-[#64748B] hover:underline underline-offset-8 decoration-[#CBD5E1]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (route.page === 'home') {
                  handleDownload();
                } else {
                  navigate({ page: 'home' }, { scrollToId: 'generator-workspace' });
                }
              }}
              disabled={route.page === 'home' && !markdown}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0B0F19] hover:bg-[#1E293B] disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              {route.page === 'home' ? 'Download' : 'Open tool'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#0B0F19] hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-1 animate-fade-in"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={routeToHash(item.route)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.route);
                }}
                className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  item.active
                    ? 'bg-[#F1F5F9] text-[#0B0F19]'
                    : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B0F19]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={routeToHash({ page: 'privacy' })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'privacy' });
              }}
              className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                route.page === 'privacy'
                  ? 'bg-[#F1F5F9] text-[#0B0F19]'
                  : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B0F19]'
              }`}
            >
              Privacy Policy
            </a>
            <div className="pt-2 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (route.page === 'home') {
                    handleDownload();
                  } else {
                    navigate({ page: 'home' }, { scrollToId: 'generator-workspace' });
                  }
                }}
                disabled={route.page === 'home' && !markdown}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0B0F19] hover:bg-[#1E293B] disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {route.page === 'home' ? 'Download llms.txt' : 'Open generator'}
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {route.page === 'home' && (
          <>
            {/* Big-Brand Editorial Hero with extreme negative space & single clear CTA */}
            <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="font-display text-[clamp(2.6rem,6.2vw,4.75rem)] font-bold tracking-[-0.035em] leading-[1.03] text-[#0B0F19] text-balance animate-fade-up">
                  Make your website clear to every AI assistant.
                </h1>

                <p className="mt-6 sm:mt-8 text-base sm:text-xl text-[#475569] leading-relaxed max-w-[54ch] mx-auto animate-fade-up-delay-1">
                  A free llms.txt generator and validator that helps ChatGPT, Claude, and Gemini
                  read your most important pages accurately.
                </p>

                <div className="mt-9 sm:mt-11 flex flex-col items-center gap-4 animate-fade-up-delay-2">
                  <button
                    type="button"
                    onClick={scrollToWorkspace}
                    className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl transition-colors shadow-[0_6px_20px_-6px_rgba(29,78,216,0.45)] cursor-pointer whitespace-nowrap"
                  >
                    <span>Start building</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <p className="text-xs text-[#64748B]">
                    <span>Free forever</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>Runs locally in your browser</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>No sign-up</span>
                  </p>
                </div>
              </div>
            </section>

            {/* Hero Tool Workspace */}
            <section
              id="generator-workspace"
              aria-label="llms.txt generator and validator workspace"
              className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
            >
              {/* Preset & Utility Toolbar */}
              <div className="pb-4 border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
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
                              ? 'bg-white text-[#0B0F19] shadow-xs'
                              : 'text-[#475569] hover:text-[#0B0F19]'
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
                    className="inline-flex items-center gap-1.5 text-[#64748B] hover:text-[#0B0F19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Clear
                  </button>
                </div>
              </div>

              {/* 2-Column Workspace */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Form Builder */}
                <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-2xl px-5 sm:px-7 divide-y divide-[#E5E7EB] min-w-0">
                  <section aria-labelledby="section-overview" className="py-6 space-y-4">
                    <div>
                      <h2
                        id="section-overview"
                        className="text-base font-semibold text-[#0B0F19] tracking-tight"
                      >
                        Site details
                      </h2>
                      <p className="mt-0.5 text-sm text-[#64748B]">
                        Introduce your brand or documentation portal at the top of the file.
                      </p>
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between mb-1.5">
                        <label htmlFor="site-name" className="text-sm font-medium text-[#0B0F19]">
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
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-lg transition-colors"
                      />
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between mb-1.5">
                        <label
                          htmlFor="site-summary"
                          className="text-sm font-medium text-[#0B0F19]"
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
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-lg transition-colors resize-y"
                      />
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between mb-1.5">
                        <label
                          htmlFor="site-details"
                          className="text-sm font-medium text-[#0B0F19]"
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
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-lg transition-colors resize-y"
                      />
                    </div>
                  </section>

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
                <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-5 min-w-0">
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
            </section>

            <SeoContent />
            <HomeBlogStrip onNavigate={navigate} />
          </>
        )}

        {route.page === 'blog' && <BlogPage onNavigate={navigate} />}

        {route.page === 'article' && activeArticle && (
          <ArticlePage post={activeArticle} onNavigate={navigate} />
        )}

        {route.page === 'about' && <AboutPage onNavigate={navigate} />}

        {route.page === 'privacy' && (
          <PrivacyPage
            cookieChoice={cookieChoice}
            onOpenCookieBanner={() => setCookieBannerOpen(true)}
            onNavigate={navigate}
          />
        )}

        {route.page === 'contact' && <ContactPage />}
      </main>

      {/* Quiet Multi-Column Footer */}
      <footer className="border-t border-[#E5E7EB] bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 max-w-sm">
              <a
                href={routeToHash({ page: 'home' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ page: 'home' });
                }}
                className="font-display text-lg font-bold tracking-tight text-[#0B0F19]"
              >
                llms.txt
              </a>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Free, browser-based llms.txt generator and validator. Everything runs locally on
                your device with no sign-up or server uploads.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <h2 className="text-xs font-semibold text-[#0B0F19] mb-3.5">Product</h2>
                <ul className="space-y-2.5 text-[#64748B]">
                  <li>
                    <a
                      href={routeToHash({ page: 'home' })}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({ page: 'home' }, { scrollToId: 'generator-workspace' });
                      }}
                      className="hover:text-[#0B0F19] transition-colors"
                    >
                      Generator
                    </a>
                  </li>
                  <li>
                    <a
                      href={routeToHash({ page: 'blog' })}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({ page: 'blog' });
                      }}
                      className="hover:text-[#0B0F19] transition-colors"
                    >
                      Blog &amp; guides
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'home' }, { scrollToId: 'faq' })}
                      className="hover:text-[#0B0F19] transition-colors cursor-pointer"
                    >
                      FAQ
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold text-[#0B0F19] mb-3.5">Company</h2>
                <ul className="space-y-2.5 text-[#64748B]">
                  <li>
                    <a
                      href={routeToHash({ page: 'about' })}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({ page: 'about' });
                      }}
                      className="hover:text-[#0B0F19] transition-colors"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href={routeToHash({ page: 'contact' })}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({ page: 'contact' });
                      }}
                      className="hover:text-[#0B0F19] transition-colors"
                    >
                      Contact Us
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold text-[#0B0F19] mb-3.5">Legal</h2>
                <ul className="space-y-2.5 text-[#64748B]">
                  <li>
                    <a
                      href={routeToHash({ page: 'privacy' })}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({ page: 'privacy' });
                      }}
                      className="hover:text-[#0B0F19] transition-colors"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setCookieBannerOpen(true)}
                      className="hover:text-[#0B0F19] transition-colors cursor-pointer text-left"
                    >
                      Cookie preferences
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
            <p>© {new Date().getFullYear()} llms.txt Generator &amp; Validator. All rights reserved.</p>
            <p>Original content · Client-side only · No account required</p>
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

      <CookieBanner
        visible={cookieBannerOpen}
        currentChoice={cookieChoice}
        onDecision={handleCookieDecision}
        onNavigate={navigate}
      />
    </div>
  );
}
