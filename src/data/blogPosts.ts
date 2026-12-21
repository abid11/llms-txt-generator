export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; label: string; code: string }
  | { type: 'note'; title: string; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  blocks: ArticleBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'complete-guide-to-llms-txt',
    title: 'The Practical Guide to Writing an Effective llms.txt File',
    seoTitle: 'The Practical Guide to llms.txt — llms.txt Generator & Validator',
    metaDescription:
      'Learn how to structure a clean, spec-compliant llms.txt file with clear summaries, curated HTTPS links, and optional context so AI assistants understand your site.',
    excerpt:
      'How to pick the right pages, write concise blockquote summaries, and keep your Markdown directory crisp enough for modern language models.',
    category: 'Specification',
    publishedDate: 'December 12, 2026',
    readTime: '6 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_llmstxt_guide_1797883204446.jpg',
    coverAlt: 'Layered frosted glass plates etched with fine blue architectural index lines on white',
    blocks: [
      {
        type: 'paragraph',
        text: 'Most websites are designed for human eyes moving through menus, banners, interactive tabs, and footers. When an AI assistant reads those same pages to answer a buyer question or troubleshoot an API call, much of its attention budget goes toward parsing layout chrome rather than your actual product facts.',
      },
      {
        type: 'paragraph',
        text: 'The llms.txt specification solves that problem with deliberate simplicity. Placed at the root of your domain (/llms.txt), it is a single, plain-text Markdown file that introduces your organization and lists the highest-signal URLs on your website. Think of it as an executive table of contents tailored for language models.',
      },
      {
        type: 'heading',
        text: 'The four building blocks of a valid file',
      },
      {
        type: 'paragraph',
        text: 'You do not need complex XML schemas or nested JSON configurations. A spec-compliant llms.txt relies on standard Markdown primitives that both people and software can read immediately:',
      },
      {
        type: 'list',
        items: [
          'A single H1 heading (# Brand Name) identifying your company, documentation portal, or project.',
          'A short blockquote summary (> One-line description) explaining who you serve and what the site provides.',
          'A curated main section (## Pages) containing full HTTPS Markdown links with clear titles and brief descriptions.',
          'An optional secondary section (## Optional) for helpful but non-essential links such as changelogs, archives, or legal notices.',
        ],
      },
      {
        type: 'code',
        label: 'Minimal example',
        code: `# Northlight Digital

> Independent design and engineering studio building fast B2B web products.

Northlight partners with SaaS teams from seed through Series C on design systems, React applications, and marketing sites.

## Pages

- [Services](https://northlightdigital.example/services): Design, frontend architecture, and audits
- [Case Studies](https://northlightdigital.example/work): Shipped client work and project outcomes
- [Pricing](https://northlightdigital.example/pricing): Fixed-scope sprints and monthly retainers
- [Contact](https://northlightdigital.example/contact): Start a project conversation

## Optional

- [Journal](https://northlightdigital.example/journal): Notes on accessibility and performance`,
      },
      {
        type: 'heading',
        text: 'How to decide which pages belong in Pages vs Optional',
      },
      {
        type: 'paragraph',
        text: 'The most common mistake is dumping an entire sitemap into llms.txt. Long lists dilute the signal and defeat the purpose of curation. A focused selection of 5 to 15 links usually outperforms a noisy directory of 200 URLs.',
      },
      {
        type: 'paragraph',
        text: 'Ask one simple question for every URL you consider: if a prospective customer or developer asked ChatGPT, Claude, or Gemini about us, would we want the assistant to consult this exact page? Pricing, core services, quickstart documentation, API reference, accepted insurance, clinic hours, and FAQs belong under Pages. Older announcements, hiring boards, privacy policies, and deep archives fit comfortably under Optional.',
      },
      {
        type: 'note',
        title: 'Write descriptions for disambiguation',
        text: 'A link titled "Pricing" helps, but "- [Pricing](https://example.com/pricing): Starter, Team, and Enterprise plans with annual billing details" removes guesswork. Keep each note to one crisp phrase rather than a full paragraph.',
      },
      {
        type: 'heading',
        text: 'Deploying and validating your file',
      },
      {
        type: 'paragraph',
        text: 'Before uploading, verify five baseline checks: your H1 heading is present, your summary sits in a blockquote, at least one link appears under Pages, every URL uses the full https:// protocol, and every link includes descriptive anchor text. Once uploaded to your public root folder, open https://yourdomain.com/llms.txt in a private browser tab to confirm it returns raw text cleanly with an HTTP 200 response.',
      },
    ],
  },
  {
    slug: 'how-ai-assistants-discover-websites',
    title: 'How AI Assistants Read Websites — and Where llms.txt Fits In',
    seoTitle: 'How AI Assistants Read Websites (and Where llms.txt Fits) — llms.txt',
    metaDescription:
      'Understand the difference between classic search indexing, live web retrieval, robots.txt controls, and curated llms.txt guides for ChatGPT, Claude, and Gemini.',
    excerpt:
      'Classic search crawlers index everything. Conversational AI tools retrieve selectively. Understanding that difference clarifies how to structure your site.',
    category: 'AI Search',
    publishedDate: 'December 8, 2026',
    readTime: '5 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_ai_crawlers_1797883204504.jpg',
    coverAlt: 'Minimal matte white ceramic prism splitting a subtle cobalt blue beam of light across gray stone',
    blocks: [
      {
        type: 'paragraph',
        text: 'For two decades, visibility online meant optimizing a site so search engines could crawl every page, calculate link authority, and return ten ranked links. AI-assisted search behaves differently. Instead of sending a visitor to hunt through five tabs, assistants fetch candidate sources, compress relevant facts into a working context window, and synthesize a direct answer.',
      },
      {
        type: 'heading',
        text: 'Crawl permission vs. content curation',
      },
      {
        type: 'paragraph',
        text: 'Site owners often confuse robots.txt, sitemap.xml, and llms.txt because all three live at the root of the domain. In practice, they answer completely different questions for automated visitors:',
      },
      {
        type: 'list',
        items: [
          'robots.txt acts like a building policy: it specifies which directories crawlers are allowed or disallowed to request.',
          'sitemap.xml acts like a complete warehouse inventory: it lists every indexable URL so search engines do not miss new or deep pages.',
          'llms.txt acts like a concise welcome briefing: it highlights the handful of authoritative pages that accurately represent what you do right now.',
        ],
      },
      {
        type: 'heading',
        text: 'Why clean structure beats clever workarounds',
      },
      {
        type: 'paragraph',
        text: 'AI retrieval pipelines reward clarity and consistency. When your homepage headline, your schema markup, your documentation navigation, and your llms.txt summary all describe your product using the same plain vocabulary, systems have far less opportunity to misstate pricing, confuse outdated plans, or cite third-party rumors.',
      },
      {
        type: 'subheading',
        text: 'Avoid overclaiming what llms.txt can do',
      },
      {
        type: 'paragraph',
        text: 'It is worth staying grounded: adding an llms.txt file does not magically guarantee citations or top placement in any AI assistant. Support across tools continues to evolve, and retrieval quality still depends primarily on accurate, original, publicly accessible web pages. Treat llms.txt as low-effort technical hygiene — quick to maintain, friendly to developers and AI agents alike, and completely harmless if a crawler chooses not to read it.',
      },
      {
        type: 'heading',
        text: 'A sensible baseline checklist for any website',
      },
      {
        type: 'list',
        items: [
          'Ensure core product, pricing, and documentation pages render readable HTML without requiring login or heavy client-only waterfalls.',
          'Keep your robots.txt rules intentional so you do not accidentally block crawlers you want to allow.',
          'Maintain a clean XML sitemap with accurate last-modified dates for search engines.',
          'Publish a validated llms.txt file highlighting your 5 to 20 most trustworthy URLs and review it quarterly.',
        ],
      },
    ],
  },
  {
    slug: 'structuring-docs-and-service-pages-for-llms',
    title: 'Structuring Docs and Service Pages for Better AI Comprehension',
    seoTitle: 'Structuring Docs & Service Pages for AI Comprehension — llms.txt',
    metaDescription:
      'Practical writing and information architecture habits — semantic headings, explicit facts, and clean URLs — that make your content easier for both humans and LLMs to parse.',
    excerpt:
      'Before any AI assistant recommends your service or explains your API, it has to parse your copy accurately. Here is how to make pages unambiguous.',
    category: 'Content Strategy',
    publishedDate: 'December 2, 2026',
    readTime: '7 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_markdown_structure_1797883204233.jpg',
    coverAlt: 'Overhead arrangement of crisp white cotton index cards with a single slender cobalt blue aluminum ruler',
    blocks: [
      {
        type: 'paragraph',
        text: 'Publishing an llms.txt file gets an assistant to the right door. What happens next depends on how clearly the destination page is written. Pages packed with vague slogans, inconsistent headings, and buried facts confuse automated readers just as quickly as they frustrate busy people.',
      },
      {
        type: 'heading',
        text: 'Lead every important page with plain, concrete facts',
      },
      {
        type: 'paragraph',
        text: 'Whether you run a software documentation site, a digital agency, or a local medical clinic, state the core facts near the top in direct sentences. Include what you offer, who it is for, where you operate (if location matters), and how pricing or onboarding works.',
      },
      {
        type: 'note',
        title: 'Compare these two opening sentences',
        text: 'Vague: "We reimagine modern workflows to unlock tomorrow’s potential." Clear: "Harbor API meters usage events over HTTPS and generates automated monthly invoices for SaaS teams."',
      },
      {
        type: 'heading',
        text: 'Use semantic headings as a real outline',
      },
      {
        type: 'paragraph',
        text: 'HTML heading hierarchy (H1 for the page title, H2 for major sections, H3 for subsections) works just like Markdown hierarchy in llms.txt. When parsers chunk a long page to fit inside a prompt, headings tell them which paragraphs belong together. Never skip heading levels solely to change font size; use CSS styles for visual scale and keep the document outline truthful.',
      },
      {
        type: 'heading',
        text: 'Prefer descriptive anchor text over generic links',
      },
      {
        type: 'paragraph',
        text: 'Links labeled "Learn more", "Click here", or "Read docs" strip away context when pulled out of a paragraph. Both inside your HTML pages and inside your llms.txt entries, prefer concise descriptive titles such as "REST API Authentication", "Accepted Insurance Plans", or "Quarterly Retainer Pricing".',
      },
      {
        type: 'heading',
        text: 'Keep companion Markdown or clean URLs consistent',
      },
      {
        type: 'paragraph',
        text: 'Use canonical HTTPS URLs everywhere so assistants do not see duplicate copies of the same page under http://, www vs. non-www, or trailing query parameters. If you maintain technical documentation, stable slugs like /docs/quickstart and /docs/webhooks age far better than dated URLs or random numeric IDs.',
      },
      {
        type: 'list',
        items: [
          'Use one clear H1 per page that directly names the topic.',
          'Answer common questions inside clean FAQ blocks with concise, factual replies.',
          'Put key numbers, hours, pricing tiers, and API base URLs in real text — never trapped inside PNG images.',
          'Review every external link inside your llms.txt periodically to prevent broken 404 entries.',
        ],
      },
    ],
  },
  {
    slug: 'ai-search-visibility-checklist-for-small-teams',
    title: 'An AI Search Visibility Checklist for Small Teams and Solo Founders',
    seoTitle: 'AI Search Visibility Checklist for Small Teams — llms.txt',
    metaDescription:
      'A realistic, low-overhead checklist for founders, agencies, and local businesses who want accurate representation across ChatGPT, Claude, Gemini, and search engines.',
    excerpt:
      'You do not need an enterprise SEO department to stay clearly represented in AI answers. Focus on five durable fundamentals that compound over time.',
    category: 'Playbook',
    publishedDate: 'November 24, 2026',
    readTime: '5 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_ai_visibility_1797883205244.jpg',
    coverAlt: 'Curving brushed aluminum architectural louvers reflecting soft cool blue sky against white negative space',
    blocks: [
      {
        type: 'paragraph',
        text: 'Small teams rarely have time for speculative marketing experiments. When evaluating AI search visibility, the highest-return moves are usually the least glamorous: accurate metadata, clear writing, clean technical foundations, and a well-maintained directory of your most important pages.',
      },
      {
        type: 'heading',
        text: '1. Audit what assistants currently say about you',
      },
      {
        type: 'paragraph',
        text: 'Before changing anything, ask two or three mainstream AI assistants basic questions a customer would ask: what does your company do, who is it best for, how much does it cost, and where are you located? Note every outdated claim or missing detail. Those gaps usually trace straight back to ambiguous wording or hard-to-find pages on your own site.',
      },
      {
        type: 'heading',
        text: '2. Align titles and meta descriptions across every key route',
      },
      {
        type: 'paragraph',
        text: 'Each public page deserves a unique title tag and a plain-language meta description summarizing what visitors will find there. Avoid generic repeated titles like "Home" or "Services". Clear metadata improves both traditional search snippets and automated page previews.',
      },
      {
        type: 'heading',
        text: '3. Publish a clean llms.txt at your domain root',
      },
      {
        type: 'paragraph',
        text: 'Gather your core 5 to 12 HTTPS URLs — the ones that answer buyer, support, or developer questions best — and assemble them in a validated llms.txt file. Keep your summary to one direct sentence and avoid marketing clichés that obscure what you actually sell or build.',
      },
      {
        type: 'heading',
        text: '4. Strengthen your About, Privacy, and Contact pages',
      },
      {
        type: 'paragraph',
        text: 'Trust signals matter equally to human readers, advertising networks, and automated evaluators. Clearly state who maintains the site, provide a working contact email or form, explain any data or cookie practices transparently, and avoid thin placeholder pages.',
      },
      {
        type: 'heading',
        text: '5. Schedule a 15-minute quarterly refresh',
      },
      {
        type: 'paragraph',
        text: 'You do not need daily tinkering. Once per quarter, check that every link in your llms.txt still resolves with HTTPS, update any changed pricing or product names, and add newly published flagship guides. Consistent accuracy beats chasing short-lived algorithm tricks every time.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
