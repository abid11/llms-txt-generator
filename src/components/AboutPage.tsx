import { ArrowRight } from 'lucide-react';
import { RouteView } from '../lib/router';

interface AboutPageProps {
  onNavigate: (route: RouteView) => void;
}

const PRINCIPLES = [
  {
    num: '01.',
    title: 'Client-side by design',
    body: 'Everything you type, paste, or import stays strictly inside your own web browser. There are no accounts, no database uploads, and no API keys required to generate or validate your file.',
  },
  {
    num: '02.',
    title: 'Plain, honest guidance',
    body: 'We do not promise guaranteed AI rankings or overnight traffic. Our guides explain what llms.txt can realistically help with, where it complements robots.txt and sitemap.xml, and how to write clear pages.',
  },
  {
    num: '03.',
    title: 'Zero friction for everyday teams',
    body: 'Whether you manage a developer documentation portal, an independent agency site, or a local clinic, creating a valid Markdown index should take two minutes rather than a sprint.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-24 sm:pb-32">
        <header className="max-w-3xl animate-fade-up">
          <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-4">About us</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#0B0F19] text-balance">
            Built to keep the open web readable for people and AI alike
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#475569] max-w-[60ch]">
            llms.txt Generator &amp; Validator is a free, independent web utility created for
            founders, developers, writers, and site owners who want to publish a clean, accurate
            Markdown directory without dealing with sign-ups, bloated plugins, or server uploads.
          </p>
        </header>

        {/* Principles Grid */}
        <section
          aria-labelledby="principles-heading"
          className="mt-20 pt-14 border-t border-[#E5E7EB]"
        >
          <h2 id="principles-heading" className="font-display text-2xl font-bold text-[#0B0F19] mb-10">
            How we build and maintain this tool
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {PRINCIPLES.map((item) => (
              <div key={item.num} className="pt-5 border-t border-[#CBD5E1]">
                <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                  {item.num}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0B0F19] tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Standards */}
        <section className="mt-20 pt-14 border-t border-[#E5E7EB] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight">
              Editorial &amp; privacy commitment
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-[15.5px] leading-[1.75] text-[#475569] max-w-[65ch]">
            <p>
              Every article in our journal is written originally to solve practical technical and
              content problems surrounding <span className="font-mono text-sm text-[#0B0F19]">llms.txt</span>,
              crawling conventions, and semantic site structure. We regularly review recommendations
              against current specification drafts and plain-language web standards.
            </p>
            <p>
              To keep this utility free for everyone, we may support it with transparent, non-intrusive
              advertising in the future. Whenever advertising cookies apply, we give visitors a
              clear Accept or Decline choice and document every data practice in our{' '}
              <button
                type="button"
                onClick={() => onNavigate({ page: 'privacy' })}
                className="text-[#1D4ED8] hover:underline font-medium cursor-pointer"
              >
                Privacy Policy
              </button>
              .
            </p>
            <p>
              Have a suggestion for a new validation check, an example preset, or a topic you would
              like us to cover? Reach out anytime on our{' '}
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="text-[#1D4ED8] hover:underline font-medium cursor-pointer"
              >
                Contact page
              </button>
              .
            </p>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-20 pt-12 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight">
              Generate your llms.txt file now
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Free, private, and instant directly in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0B0F19] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open generator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
