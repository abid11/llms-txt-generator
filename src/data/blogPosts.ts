export type RichPart = string | { label: string; to: 'tool' | { slug: string } };

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'rich_paragraph'; parts: RichPart[] }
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
  relatedSlugs?: string[];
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
  {
    slug: 'geo-vs-aeo-vs-seo-explained',
    title: 'GEO vs AEO vs SEO: What Actually Changes for Website Owners',
    seoTitle: 'GEO vs AEO vs SEO Explained — llms.txt Generator & Validator',
    metaDescription:
      'Cut through acronyms: learn how SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) overlap and where llms.txt helps your site.',
    excerpt:
      'You keep hearing three acronyms for essentially one goal: getting found with accurate information. Here is a calm, practical breakdown of how they fit together.',
    category: 'GEO & AEO',
    publishedDate: 'November 18, 2026',
    readTime: '6 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_geo_aeo_seo_1797886732974.jpg',
    coverAlt: 'Three aligned frosted glass cylinders with soft cobalt edge refractions on pure white',
    relatedSlugs: [
      'how-to-earn-chatgpt-and-gemini-citations',
      'structured-data-schema-for-ai-search',
      'complete-guide-to-llms-txt',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'Over the past two years, search marketing gained two new labels alongside classic SEO: Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO). While agencies sometimes pitch them as separate disciplines, most of their foundations overlap.',
      },
      {
        type: 'heading',
        text: 'A plain-English definition of all three',
      },
      {
        type: 'list',
        items: [
          'SEO (Search Engine Optimization) focuses on helping pages rank in traditional search engine result lists through crawlability, relevant content, internal links, and earned authority.',
          'AEO (Answer Engine Optimization) emphasizes direct, concise answers — FAQs, clear definitions, and structured summaries — suited for featured snippets, voice queries, and instant answer panels.',
          'GEO (Generative Engine Optimization) focuses on making your brand, product facts, and source material easy for generative AI tools such as ChatGPT, Claude, and Gemini to retrieve, verify, and cite accurately.',
        ],
      },
      {
        type: 'heading',
        text: 'Where the three practices genuinely differ',
      },
      {
        type: 'paragraph',
        text: 'Traditional SEO rewards winning the click on a link list. AEO and GEO often operate inside a synthesized paragraph where the reader may never visit ten competing tabs. In that setting, vague marketing copy is a liability: if your page never states clearly what your product costs, who it serves, or where your clinic operates, a generative system simply skips you or pulls an outdated description from a third-party directory.',
      },
      {
        type: 'rich_paragraph',
        parts: [
          'This is also where technical curation pays off. Pairing classic XML sitemaps with a concise, validated Markdown directory — created in minutes using our free ',
          { label: 'llms.txt Generator & Validator', to: 'tool' },
          ' — gives language models a direct shortlist of the exact pages you treat as canonical.',
        ],
      },
      {
        type: 'heading',
        text: 'How to prioritize without chasing buzzwords',
      },
      {
        type: 'list',
        items: [
          'Start with SEO fundamentals: fast HTTPS pages, clean URL slugs, semantic headings, and original copy worth citing.',
          'Layer in AEO clarity: answer core buyer and support questions in short, direct paragraphs directly under question-style H2 headings.',
          'Strengthen GEO verifiability: keep brand facts consistent across your homepage, About page, schema markup, and llms.txt summary.',
        ],
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Next, see what actually drives references inside AI answers in ',
          {
            label: 'How Websites Earn Citations in ChatGPT and Gemini Answers',
            to: { slug: 'how-to-earn-chatgpt-and-gemini-citations' },
          },
          ', or review our practical ',
          {
            label: 'AI search visibility checklist for small teams',
            to: { slug: 'ai-search-visibility-checklist-for-small-teams' },
          },
          '.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-earn-chatgpt-and-gemini-citations',
    title: 'How Websites Earn Citations in ChatGPT and Gemini Answers',
    seoTitle: 'How Websites Earn ChatGPT & Gemini Citations — llms.txt',
    metaDescription:
      'Learn the real factors that make ChatGPT, Gemini, and other AI assistants link to your pages as primary sources — without hype or brittle hacks.',
    excerpt:
      'AI assistants do not pick citations at random. They favor verifiable, original, easy-to-extract pages that answer the question directly.',
    category: 'Citations',
    publishedDate: 'November 12, 2026',
    readTime: '6 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_ai_citations_1797886733254.jpg',
    coverAlt: 'Open white archival book with a slender cobalt blue silk ribbon bookmark on clean cotton pages',
    relatedSlugs: [
      'geo-vs-aeo-vs-seo-explained',
      'writing-content-for-ai-crawlers',
      'structured-data-schema-for-ai-search',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'When ChatGPT, Gemini, or similar assistants answer a question using live web search, they inspect a small batch of retrieved pages and attach citations to the specific passages that back up each claim. Earning those links consistently comes down to being the clearest, most trustworthy primary source for a concrete fact or explanation.',
      },
      {
        type: 'heading',
        text: 'What citation-worthy pages have in common',
      },
      {
        type: 'list',
        items: [
          'Original primary details: first-hand documentation, transparent pricing tables, policies, specifications, methodology notes, or clearly documented case studies.',
          'Extractable phrasing: concise definitions, short bullet summaries, and comparison tables that preserve meaning even when quoted out of context.',
          'Clear attribution and freshness: visible publication or last-updated dates, an identifiable author or organization, and working contact information.',
          'Consistent entity identity: the same brand name, domain, and one-line description across your homepage, structured data, and external profiles.',
        ],
      },
      {
        type: 'heading',
        text: 'Why thin rewritten content rarely gets cited',
      },
      {
        type: 'paragraph',
        text: 'Generic articles that restate the same five obvious tips found on fifty other websites offer zero reason for a retrieval system to single out your URL. Assistants gravitate toward the page where a claim originates — such as the official API rate-limit table, a clinic’s actual insurance page, or an original benchmark with stated assumptions.',
      },
      {
        type: 'note',
        title: 'Write stand-alone answer sentences',
        text: 'When explaining a key concept or policy, write one complete sentence that names the subject explicitly. Avoid pronouns like "it" or "this" at the start of critical facts so quoted snippets remain unambiguous.',
      },
      {
        type: 'heading',
        text: 'Make your highest-value URLs effortless to locate',
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Audit your site for the five to fifteen pages you would most want an assistant to reference — typically docs, pricing, services, research notes, and FAQs. List them with clear titles and full HTTPS URLs in our ',
          { label: 'free llms.txt generator', to: 'tool' },
          ' so automated readers can go straight to your primary sources.',
        ],
      },
      {
        type: 'rich_paragraph',
        parts: [
          'To strengthen the machine-readable proof behind your pages, pair your Markdown index with ',
          {
            label: 'Structured Data and JSON-LD for AI Search',
            to: { slug: 'structured-data-schema-for-ai-search' },
          },
          ' and ensure crawlers are not blocked accidentally using our ',
          {
            label: 'robots.txt hygiene guide for AI crawlers',
            to: { slug: 'technical-checklist-for-ai-crawler-access' },
          },
          '.',
        ],
      },
    ],
  },
  {
    slug: 'structured-data-schema-for-ai-search',
    title: 'Structured Data and JSON-LD That Help AI Assistants Verify Your Site',
    seoTitle: 'Structured Data & JSON-LD for AI Search — llms.txt',
    metaDescription:
      'A practical guide to adding Organization, WebApplication, Article, and FAQPage JSON-LD schema that aligns cleanly with your visible content and llms.txt file.',
    excerpt:
      'Schema markup removes ambiguity about who publishes your site, what you offer, and how your pages relate — as long as it matches visible text.',
    category: 'Structured Data',
    publishedDate: 'November 5, 2026',
    readTime: '7 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_structured_data_1797886733560.jpg',
    coverAlt: 'Matte white modular ceramic grid blocks on cool gray concrete with a single cobalt blue cube anchor',
    relatedSlugs: [
      'complete-guide-to-llms-txt',
      'how-to-earn-chatgpt-and-gemini-citations',
      'structuring-docs-and-service-pages-for-llms',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'Visible prose tells humans what a page says. Structured data — usually embedded as a small JSON-LD script in the HTML head — expresses those same key facts in an explicit, machine-readable dictionary defined by Schema.org. Together with clean headings and an llms.txt directory, JSON-LD reduces the guesswork for search engines and AI systems verifying your identity.',
      },
      {
        type: 'heading',
        text: 'The four schema types worth prioritizing first',
      },
      {
        type: 'list',
        items: [
          'Organization or LocalBusiness: states your official name, logo, URL, contact point, and physical address or hours when relevant.',
          'WebApplication or SoftwareApplication: clearly describes online tools, SaaS products, operating system compatibility, and pricing (including free $0 offers).',
          'Article or TechArticle: documents headline, author, datePublished, dateModified, and concise summary for guides and technical documentation.',
          'FAQPage: mirrors real, visible question-and-answer pairs on the page — never hidden text written solely for bots.',
        ],
      },
      {
        type: 'code',
        label: 'Clean WebApplication JSON-LD example',
        code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Example Invoice Calculator",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "All",
  "description": "Free browser-based calculator for freelancers and small teams.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}
</script>`,
      },
      {
        type: 'heading',
        text: 'Keep structured data truthful and synchronized',
      },
      {
        type: 'paragraph',
        text: 'The golden rule of Schema.org markup is parity: every claim in your JSON-LD must match text visitors can actually see on the rendered page. Misaligned FAQ answers, inflated review ratings, or stale prices erode trust with both search platforms and automated validators.',
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Also keep your description aligned with the blockquote summary in your ',
          { label: 'llms.txt file', to: 'tool' },
          '. Consistent phrasing across metadata, JSON-LD, and Markdown reinforces the exact same understanding of your website everywhere.',
        ],
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Pair this guide with ',
          {
            label: 'The Practical Guide to Writing an Effective llms.txt File',
            to: { slug: 'complete-guide-to-llms-txt' },
          },
          ' and ',
          {
            label: 'Structuring Docs and Service Pages for Better AI Comprehension',
            to: { slug: 'structuring-docs-and-service-pages-for-llms' },
          },
          ' for a complete technical foundation.',
        ],
      },
    ],
  },
  {
    slug: 'writing-content-for-ai-crawlers',
    title: 'Writing Clear Content for AI Crawlers Without Sounding Robotic',
    seoTitle: 'Writing Content for AI Crawlers Clearly — llms.txt',
    metaDescription:
      'Learn how to write direct, scannable, human-first articles and landing pages that both readers and AI retrieval crawlers parse accurately.',
    excerpt:
      'Good writing for AI systems looks remarkably like good writing for busy humans: specific nouns, short sections, honest claims, and zero filler.',
    category: 'AI Crawlers',
    publishedDate: 'October 28, 2026',
    readTime: '5 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_content_crawlers_1797886734695.jpg',
    coverAlt: 'Parallel pale white vertical paper fins with subtle slate shadows and a narrow cobalt blue sky reflection',
    relatedSlugs: [
      'structuring-docs-and-service-pages-for-llms',
      'technical-checklist-for-ai-crawler-access',
      'how-to-earn-chatgpt-and-gemini-citations',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'When teams hear "optimize content for AI crawlers," they often imagine awkward keyword repetition or robotic templates. In reality, modern language models parse nuance very well — what trips them up is fluff, vague hype, buried facts, and tangled document structure.',
      },
      {
        type: 'heading',
        text: 'Five writing habits that serve readers and crawlers equally',
      },
      {
        type: 'list',
        items: [
          'Answer first, elaborate second: open each H2 section with a crisp takeaway sentence before adding background context or nuance.',
          'Name concrete entities and numbers: write "15-minute onboarding" or "HTTP 200 plain text" instead of "fast" or "seamless."',
          'Use tables for side-by-side comparisons: pricing tiers, file formats, and plan limits are far easier to extract accurately from HTML tables than dense prose.',
          'Break up walls of text: stick to focused paragraphs of two to four sentences so passage-level retrieval captures clean, self-contained ideas.',
          'Keep critical details out of images: always reproduce pricing, contact info, workflows, and instructions as selectable text.',
        ],
      },
      {
        type: 'heading',
        text: 'Avoid common over-optimization traps',
      },
      {
        type: 'paragraph',
        text: 'Do not stuff repetitive question variations at the bottom of pages, publish unedited boilerplate summaries, or hide invisible text meant only for bots. Clear, well-organized articles written by someone who genuinely knows the subject consistently outperform padded SEO filler.',
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Once your core pages are clear and scannable, connect them in one concise Markdown directory using our ',
          { label: 'llms.txt Generator & Validator', to: 'tool' },
          ' — including brief phrase descriptions after each link so crawlers know which page answers which question.',
        ],
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Want to go deeper on page architecture and crawler rules? Read ',
          {
            label: 'Structuring Docs and Service Pages for Better AI Comprehension',
            to: { slug: 'structuring-docs-and-service-pages-for-llms' },
          },
          ' and ',
          {
            label: 'Robots.txt and Technical Hygiene for AI Crawlers',
            to: { slug: 'technical-checklist-for-ai-crawler-access' },
          },
          '.',
        ],
      },
    ],
  },
  {
    slug: 'llms-txt-vs-llms-full-txt',
    title: 'llms.txt vs llms-full.txt: Which One Does Your Website Need?',
    seoTitle: 'llms.txt vs llms-full.txt — Which Should You Publish?',
    metaDescription:
      'Compare lightweight llms.txt index files with comprehensive llms-full.txt bundles, file-size trade-offs, and practical recommendations by site type.',
    excerpt:
      'One is a crisp map of links; the other packs your entire documentation into one Markdown file. Here is when each approach actually makes sense.',
    category: 'Specification',
    publishedDate: 'October 20, 2026',
    readTime: '5 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_llms_full_txt_1797886734366.jpg',
    coverAlt: 'Single slim white index card beside a thick cobalt-thread-bound archival white folio on limestone',
    relatedSlugs: [
      'complete-guide-to-llms-txt',
      'how-ai-assistants-discover-websites',
      'technical-checklist-for-ai-crawler-access',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'As adoption of llms.txt grows, you may occasionally spot a second file sitting next to it on developer portals: /llms-full.txt. Both use plain Markdown, yet they solve slightly different reading workflows — and most websites only need one of them.',
      },
      {
        type: 'heading',
        text: 'How the two files differ',
      },
      {
        type: 'list',
        items: [
          'llms.txt is a curated index: typically 1 to 10 KB containing your site title, a one-line blockquote summary, optional brief context, and links to your key pages.',
          'llms-full.txt is a concatenated archive: it combines the full text of all your docs or guides into a single large Markdown file so a user or coding tool can paste everything into one context window at once.',
        ],
      },
      {
        type: 'heading',
        text: 'Which file fits your website?',
      },
      {
        type: 'paragraph',
        text: 'For agencies, clinics, SaaS marketing sites, small blogs, and ecommerce stores, a clean llms.txt is almost always the right choice. It stays lightweight, never bloats a prompt window, and points assistants straight to live canonical pages where pricing and availability remain up to date.',
      },
      {
        type: 'paragraph',
        text: 'Publishing an llms-full.txt makes sense primarily for technical documentation sites, open-source libraries, and APIs where developers explicitly want to feed the entire reference manual into an AI coding assistant in one step. Even then, keep it synchronized with an automated build script so it never goes stale — and still publish a short /llms.txt as the primary entry point.',
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Start with the lightweight index first. You can generate, validate, and download a spec-compliant file in under two minutes with our ',
          { label: 'llms.txt Generator & Validator', to: 'tool' },
          ' — including ready presets for an agency, docs site, and clinic.',
        ],
      },
      {
        type: 'rich_paragraph',
        parts: [
          'For step-by-step formatting details, check ',
          {
            label: 'The Practical Guide to Writing an Effective llms.txt File',
            to: { slug: 'complete-guide-to-llms-txt' },
          },
          ' and ',
          {
            label: 'How AI Assistants Read Websites — and Where llms.txt Fits In',
            to: { slug: 'how-ai-assistants-discover-websites' },
          },
          '.',
        ],
      },
    ],
  },
  {
    slug: 'technical-checklist-for-ai-crawler-access',
    title: 'Robots.txt and Technical Hygiene for AI Crawlers (GPTBot, ClaudeBot, Google-Extended)',
    seoTitle: 'AI Crawler Robots.txt & Technical Hygiene Checklist — llms.txt',
    metaDescription:
      'A practical guide to managing GPTBot, ClaudeBot, and Google-Extended in robots.txt, avoiding accidental blocks, and serving clean HTML plus llms.txt.',
    excerpt:
      'Before publishing an llms.txt file, make sure your server, firewall, and robots.txt rules actually allow the assistants you want reading your site.',
    category: 'AI Crawlers',
    publishedDate: 'October 11, 2026',
    readTime: '6 min read',
    author: 'Editorial Team',
    coverImage: '/src/assets/images/blog_robots_hygiene_1797886734367.jpg',
    coverAlt: 'Minimal concrete gateway arch framing white horizontal louvers against clear cobalt blue sky',
    relatedSlugs: [
      'how-ai-assistants-discover-websites',
      'llms-txt-vs-llms-full-txt',
      'writing-content-for-ai-crawlers',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'Many website owners spend hours crafting helpful content and a spotless llms.txt file, only to leave a default CDN toggle or broad robots.txt rule blocking the very assistants they hoped would discover their pages. A five-minute technical check prevents silent invisibility.',
      },
      {
        type: 'heading',
        text: 'Decide intentionally about common AI user agents',
      },
      {
        type: 'paragraph',
        text: 'Different platforms identify themselves with distinct user-agent tokens so you can set granular policies — for instance, keeping private dashboards blocked while leaving public documentation, pricing, and articles open:',
      },
      {
        type: 'list',
        items: [
          'GPTBot and OAI-SearchBot: used by OpenAI for model crawling and ChatGPT search discovery respectively.',
          'ClaudeBot: used by Anthropic for public web crawling.',
          'Google-Extended: lets publishers manage whether Google uses site content for certain Gemini training and grounding features without removing pages from standard Google Search.',
        ],
      },
      {
        type: 'code',
        label: 'Example robots.txt allowing public pages and referencing sitemap',
        code: `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/private/

Sitemap: https://yourdomain.com/sitemap.xml`,
      },
      {
        type: 'heading',
        text: 'Four quick server checks worth running today',
      },
      {
        type: 'list',
        items: [
          'Confirm HTTP 200 status codes: verify /robots.txt, /sitemap.xml, and /llms.txt all resolve directly over HTTPS without redirect loops.',
          'Serve plain UTF-8 text: ensure /llms.txt returns text/plain or text/markdown rather than a wrapped HTML error page.',
          'Check bot protection settings: aggressive firewall challenges can silently reject automated readers that do not execute full browser scripts.',
          'Keep critical content server-rendered or statically built: lightweight HTML pages are vastly more reliable to fetch than heavy client-only loading spinners.',
        ],
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Once your crawl hygiene is verified, publish a clean, validated Markdown directory using our ',
          { label: 'free llms.txt Generator & Validator', to: 'tool' },
          ' — you can even click Import existing to audit an llms.txt file you already host.',
        ],
      },
      {
        type: 'rich_paragraph',
        parts: [
          'Continue reading with ',
          {
            label: 'Writing Clear Content for AI Crawlers Without Sounding Robotic',
            to: { slug: 'writing-content-for-ai-crawlers' },
          },
          ' and ',
          {
            label: 'llms.txt vs llms-full.txt: Which One Does Your Website Need?',
            to: { slug: 'llms-txt-vs-llms-full-txt' },
          },
          '.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
