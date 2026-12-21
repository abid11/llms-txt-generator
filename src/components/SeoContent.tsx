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
    <div className="mt-20 border-t border-[#E2E6EC] bg-white">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#E2E6EC]">
        {/* Section 1: What is llms.txt */}
        <section id="what-is-it" className="py-16 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
                What is llms.txt?
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#475569] max-w-[68ch]">
                <p>
                  <strong className="font-semibold text-[#0F172A]">llms.txt</strong> is a proposed
                  open standard that places a concise, curated Markdown file at the root of your
                  website (<span className="font-mono text-[13px] text-[#0F172A]">/llms.txt</span>).
                  Instead of forcing AI assistants to scrape navigation bars, cookie banners, and
                  thousands of pages, it gives them a direct map of who you are and which URLs
                  matter most.
                </p>
                <p>
                  Modern assistants such as ChatGPT, Claude, and Gemini operate within finite
                  context windows. A well-structured file created with a reliable llms txt
                  generator surfaces your pricing, documentation, services, and key facts in a
                  format language models read effortlessly.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F8F9FB] border border-[#E2E6EC] rounded-xl p-5">
                <h3 className="text-sm font-semibold text-[#0F172A] mb-3.5">
                  Anatomy of a valid llms.txt file
                </h3>
                <dl className="space-y-3 text-sm divide-y divide-[#E2E6EC]">
                  <div className="flex items-baseline gap-3">
                    <dt className="font-mono text-xs text-[#1D4ED8] w-24 shrink-0"># Name</dt>
                    <dd className="text-[#475569]">Required H1 brand or project heading</dd>
                  </div>
                  <div className="pt-3 flex items-baseline gap-3">
                    <dt className="font-mono text-xs text-[#1D4ED8] w-24 shrink-0">&gt; Summary</dt>
                    <dd className="text-[#475569]">One-line blockquote explaining your site</dd>
                  </div>
                  <div className="pt-3 flex items-baseline gap-3">
                    <dt className="font-mono text-xs text-[#1D4ED8] w-24 shrink-0">## Pages</dt>
                    <dd className="text-[#475569]">Curated list of core HTTPS Markdown links</dd>
                  </div>
                  <div className="pt-3 flex items-baseline gap-3">
                    <dt className="font-mono text-xs text-[#1D4ED8] w-24 shrink-0">## Optional</dt>
                    <dd className="text-[#475569]">Secondary context AI can skip if space is tight</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 3 steps to use it */}
        <section id="how-to-use" className="py-16 scroll-mt-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
              How to use llms.txt in 3 steps
            </h2>
            <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
              Publish a clean AI-ready site guide in under five minutes — no plugins, build steps,
              or server configuration required.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <div key={step.num} className="pt-5 border-t border-[#CBD5E1]">
                <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                  {step.num}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A] tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: llms.txt vs robots.txt */}
        <section id="vs-robots" className="py-16 scroll-mt-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
              llms.txt vs robots.txt vs sitemap.xml
            </h2>
            <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
              These three files live side by side at the root of your domain and solve different
              parts of how bots and AI assistants read your website.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto border border-[#E2E6EC] rounded-xl">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F9FB] border-b border-[#E2E6EC]">
                  <th className="py-3.5 px-4 font-medium text-[#64748B] w-[22%]">Attribute</th>
                  <th className="py-3.5 px-4 font-mono text-xs font-semibold text-[#1D4ED8] w-[28%]">
                    llms.txt
                  </th>
                  <th className="py-3.5 px-4 font-mono text-xs font-semibold text-[#0F172A] w-[25%]">
                    robots.txt
                  </th>
                  <th className="py-3.5 px-4 font-mono text-xs font-semibold text-[#0F172A] w-[25%]">
                    sitemap.xml
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EC]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8F9FB]/70 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-[#0F172A] align-top">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-4 text-[#0F172A] align-top leading-relaxed">
                      {row.llms}
                    </td>
                    <td className="py-3.5 px-4 text-[#475569] align-top leading-relaxed">
                      {row.robots}
                    </td>
                    <td className="py-3.5 px-4 text-[#475569] align-top leading-relaxed">
                      {row.sitemap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: FAQ */}
        <section id="faq" className="py-16 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Quick answers about deploying, validating, and maintaining an llms.txt file on your
                website.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E2E6EC] border-t border-b border-[#E2E6EC]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="w-full flex items-center justify-between gap-4 py-4.5 text-left cursor-pointer group"
                    >
                      <span className="text-[15px] font-medium text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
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
                        className="pb-5 pr-8 text-sm leading-relaxed text-[#475569]"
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
