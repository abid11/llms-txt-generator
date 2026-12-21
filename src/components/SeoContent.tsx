import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/examples';

const COMPARISON_ROWS = [
  {
    feature: 'Primary purpose',
    llms: 'Guides AI assistants to your most valuable, authoritative pages',
    robots: 'Controls which URLs crawlers may or may not access',
    sitemap: 'Lists all indexable URLs for search engine discovery',
  },
  {
    feature: 'File format',
    llms: 'Human- and AI-readable Markdown',
    robots: 'Plain-text directive rules (Allow / Disallow)',
    sitemap: 'Structured XML URL manifest',
  },
  {
    feature: 'Audience',
    llms: 'LLMs and AI agents (ChatGPT, Claude, Gemini)',
    robots: 'Search bots and automated web scrapers',
    sitemap: 'Search engine crawlers (Google, Bing)',
  },
  {
    feature: 'File location',
    llms: 'https://yourdomain.com/llms.txt',
    robots: 'https://yourdomain.com/robots.txt',
    sitemap: 'https://yourdomain.com/sitemap.xml',
  },
  {
    feature: 'Enforcement',
    llms: 'Advisory curation (not a blocking rule)',
    robots: 'Voluntary crawler compliance convention',
    sitemap: 'Advisory indexing hint',
  },
  {
    feature: 'Typical size',
    llms: 'Concise: 5–20 curated links with summaries',
    robots: 'Short: a few crawl directives',
    sitemap: 'Large: dozens to thousands of URLs',
  },
];

const STEPS = [
  {
    num: '01.',
    title: 'Generate and validate',
    body: 'Enter your brand name, one-line summary, and core HTTPS pages — or paste URLs in bulk. Fix any flagged items until your validation score reaches 100/100.',
  },
  {
    num: '02.',
    title: 'Upload to your root folder',
    body: 'Download llms.txt and place it in the public root directory of your website so it resolves at https://yourdomain.com/llms.txt with a plain text response.',
  },
  {
    num: '03.',
    title: 'Verify and maintain',
    body: 'Open your live URL in a browser to confirm it loads cleanly. Revisit the file whenever you launch major docs, update pricing, or retire old pages.',
  },
];

export function SeoContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mt-24 sm:mt-32 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#E5E7EB]">
        {/* Section 1: What is llms.txt */}
        <section id="what-is-it" className="py-24 sm:py-28 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-3">Overview</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B0F19] tracking-[-0.025em] leading-[1.12] text-balance">
                What is llms.txt?
              </h2>
              <div className="mt-6 space-y-5 text-[15.5px] leading-[1.78] text-[#475569] max-w-[64ch]">
                <p>
                  <strong className="font-semibold text-[#0B0F19]">llms.txt</strong> is a proposed
                  open standard that places a concise, curated Markdown file at the root of your
                  website (<span className="font-mono text-[13.5px] text-[#0B0F19]">/llms.txt</span>).
                  Instead of forcing AI assistants to scrape navigation bars, cookie banners, and
                  thousands of pages, it gives them a direct map of who you are and which URLs
                  matter most.
                </p>
                <p>
                  Modern assistants such as ChatGPT, Claude, and Gemini operate within finite
                  context windows. A clean file built with this free llms txt generator surfaces
                  your pricing, documentation, services, and key facts in a format language models
                  read effortlessly.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-8">
              <div className="bg-[#FAFAFB] border border-[#E5E7EB] rounded-2xl p-6 sm:p-7">
                <h3 className="text-sm font-semibold text-[#0B0F19] mb-4">
                  Anatomy of a valid llms.txt file
                </h3>
                <dl className="space-y-3.5 text-sm divide-y divide-[#E5E7EB]">
                  <div className="flex items-baseline gap-4">
                    <dt className="font-mono text-xs text-[#1D4ED8] w-24 shrink-0"># Name</dt>
                    <dd className="text-[#475569]">Required H1 brand or project heading</dd>
                  </div>
                  <div className="pt-3.5 flex items-baseline gap-4">
                    <dt className="font-mono text-xs text-[#1D4ED8] w-24 shrink-0">&gt; Summary</dt>
                    <dd className="text-[#475569]">One-line blockquote explaining your site</dd>
                  </div>
                  <div className="pt-3.5 flex items-baseline gap-4">
                    <dt className="font-mono text-xs text-[#1D4ED8] w-24 shrink-0">## Pages</dt>
                    <dd className="text-[#475569]">Curated list of core HTTPS Markdown links</dd>
                  </div>
                  <div className="pt-3.5 flex items-baseline gap-4">
                    <dt className="font-mono text-xs text-[#1D4ED8] w-24 shrink-0">## Optional</dt>
                    <dd className="text-[#475569]">Secondary context AI can skip if space is tight</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 3 steps to use it */}
        <section id="how-to-use" className="py-24 sm:py-28 scroll-mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-3">Workflow</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B0F19] tracking-[-0.025em] leading-[1.12] text-balance">
              How to use llms.txt in 3 steps
            </h2>
            <p className="mt-4 text-[15.5px] text-[#475569] leading-relaxed">
              Publish a clean AI-ready site guide in under five minutes — no plugins, build steps,
              or server configuration required.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {STEPS.map((step) => (
              <div key={step.num} className="pt-6 border-t border-[#CBD5E1]">
                <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#0B0F19] tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#475569]">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: llms.txt vs robots.txt */}
        <section id="vs-robots" className="py-24 sm:py-28 scroll-mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-3">Comparison</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B0F19] tracking-[-0.025em] leading-[1.12] text-balance">
              llms.txt vs robots.txt vs sitemap.xml
            </h2>
            <p className="mt-4 text-[15.5px] text-[#475569] leading-relaxed">
              These three files live side by side at the root of your domain and solve different
              parts of how bots and AI assistants read your website.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto border border-[#E5E7EB] rounded-2xl">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#FAFAFB] border-b border-[#E5E7EB]">
                  <th className="py-4 px-5 font-medium text-[#64748B] w-[22%]">Attribute</th>
                  <th className="py-4 px-5 font-mono text-xs font-semibold text-[#1D4ED8] w-[28%]">
                    llms.txt
                  </th>
                  <th className="py-4 px-5 font-mono text-xs font-semibold text-[#0B0F19] w-[25%]">
                    robots.txt
                  </th>
                  <th className="py-4 px-5 font-mono text-xs font-semibold text-[#0B0F19] w-[25%]">
                    sitemap.xml
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#FAFAFB]/80 transition-colors">
                    <td className="py-4 px-5 font-medium text-[#0B0F19] align-top">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 text-[#0B0F19] align-top leading-relaxed">
                      {row.llms}
                    </td>
                    <td className="py-4 px-5 text-[#475569] align-top leading-relaxed">
                      {row.robots}
                    </td>
                    <td className="py-4 px-5 text-[#475569] align-top leading-relaxed">
                      {row.sitemap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: FAQ */}
        <section id="faq" className="py-24 sm:py-28 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-3">FAQ</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B0F19] tracking-[-0.025em] leading-[1.12] text-balance">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                Quick answers about deploying, validating, and maintaining an llms.txt file on your
                website.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                    >
                      <span className="text-[15.5px] font-medium text-[#0B0F19] group-hover:text-[#1D4ED8] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${idx}`}
                        className="pb-6 pr-8 text-sm leading-[1.75] text-[#475569]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
