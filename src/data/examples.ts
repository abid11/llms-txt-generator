import { ExamplePreset, FaqItem } from '../lib/types';

export const EXAMPLE_PRESETS: ExamplePreset[] = [
  {
    id: 'agency',
    label: 'Agency',
    shortDesc: 'Digital design & web studio',
    document: {
      name: 'Northlight Digital',
      summary:
        'Independent product design and engineering studio helping B2B SaaS teams ship fast, accessible web applications.',
      details:
        'Founded in 2019 in Toronto, Northlight partners with seed to Series C companies on brand systems, marketing sites, and full-stack React products. Typical engagements span 6 to 12 weeks.',
      pages: [
        {
          id: 'ex-agency-1',
          title: 'Services & Capabilities',
          url: 'https://northlightdigital.example/services',
          description: 'Product design, design systems, and React/TypeScript engineering',
        },
        {
          id: 'ex-agency-2',
          title: 'Selected Case Studies',
          url: 'https://northlightdigital.example/work',
          description: 'Client outcomes with metrics across fintech, devtools, and health',
        },
        {
          id: 'ex-agency-3',
          title: 'Engagement Pricing',
          url: 'https://northlightdigital.example/pricing',
          description: 'Fixed-scope sprint packages and monthly retainer tiers',
        },
        {
          id: 'ex-agency-4',
          title: 'Book a Discovery Call',
          url: 'https://northlightdigital.example/contact',
          description: 'Project intake form and studio availability for next quarter',
        },
      ],
      optional: [
        {
          id: 'ex-agency-opt-1',
          title: 'Design Engineering Notes',
          url: 'https://northlightdigital.example/journal',
          description: 'Articles on accessibility, performance, and typography',
        },
        {
          id: 'ex-agency-opt-2',
          title: 'Open Roles',
          url: 'https://northlightdigital.example/careers',
          description: 'Current full-time and contract positions',
        },
      ],
    },
  },
  {
    id: 'docs',
    label: 'Docs site',
    shortDesc: 'Developer API documentation',
    document: {
      name: 'Harbor API Documentation',
      summary:
        'Developer documentation, REST API reference, SDK guides, and webhook recipes for the Harbor billing and metering platform.',
      details:
        'All API requests require a Bearer API key over HTTPS. Base URL is https://api.harborbilling.example/v2. SDKs are maintained for Node.js, Python, and Go.',
      pages: [
        {
          id: 'ex-docs-1',
          title: 'Quickstart Guide',
          url: 'https://docs.harborbilling.example/quickstart',
          description: 'Send your first metered usage event in under five minutes',
        },
        {
          id: 'ex-docs-2',
          title: 'Authentication & API Keys',
          url: 'https://docs.harborbilling.example/authentication',
          description: 'Bearer tokens, key scopes, and safe rotation practices',
        },
        {
          id: 'ex-docs-3',
          title: 'REST API Reference',
          url: 'https://docs.harborbilling.example/api-reference',
          description: 'Complete endpoint schemas, error codes, and pagination rules',
        },
        {
          id: 'ex-docs-4',
          title: 'Webhooks & Event Delivery',
          url: 'https://docs.harborbilling.example/webhooks',
          description: 'Signature verification, retry schedule, and event payload catalog',
        },
        {
          id: 'ex-docs-5',
          title: 'SDK Libraries',
          url: 'https://docs.harborbilling.example/sdks',
          description: 'Installation and usage examples for TypeScript, Python, and Go',
        },
      ],
      optional: [
        {
          id: 'ex-docs-opt-1',
          title: 'API Changelog',
          url: 'https://docs.harborbilling.example/changelog',
          description: 'Monthly release notes and deprecation timelines',
        },
        {
          id: 'ex-docs-opt-2',
          title: 'System Status & SLA',
          url: 'https://status.harborbilling.example/',
          description: 'Uptime history and incident postmortems',
        },
      ],
    },
  },
  {
    id: 'clinic',
    label: 'Clinic',
    shortDesc: 'Family medical & care clinic',
    document: {
      name: 'Clearview Family Clinic',
      summary:
        'Primary care medical clinic in Portland offering preventive checkups, pediatric visits, immunizations, and same-week telehealth appointments.',
      details:
        'Open Monday to Saturday, 8:00 AM to 6:00 PM PT at 418 Oak Avenue, Portland, OR. Accepting new patients and most major commercial insurance plans plus Medicare.',
      pages: [
        {
          id: 'ex-clinic-1',
          title: 'Medical Services',
          url: 'https://clearviewclinic.example/services',
          description: 'Annual physicals, pediatrics, lab testing, and chronic care management',
        },
        {
          id: 'ex-clinic-2',
          title: 'Physicians & Care Team',
          url: 'https://clearviewclinic.example/doctors',
          description: 'Board-certified family medicine doctors, specialties, and languages spoken',
        },
        {
          id: 'ex-clinic-3',
          title: 'Insurance & Self-Pay Rates',
          url: 'https://clearviewclinic.example/insurance',
          description: 'Accepted health plans and transparent cash-pay visit pricing',
        },
        {
          id: 'ex-clinic-4',
          title: 'Book an Appointment',
          url: 'https://clearviewclinic.example/appointments',
          description: 'Online scheduling, clinic hours, parking details, and phone number',
        },
      ],
      optional: [
        {
          id: 'ex-clinic-opt-1',
          title: 'New Patient Forms',
          url: 'https://clearviewclinic.example/new-patients',
          description: 'Downloadable intake packets and medical record transfer instructions',
        },
        {
          id: 'ex-clinic-opt-2',
          title: 'Patient Privacy Notice',
          url: 'https://clearviewclinic.example/privacy',
          description: 'HIPAA privacy practices and patient data rights',
        },
      ],
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where should I upload my llms.txt file?',
    answer:
      'Place the generated file at the root directory of your domain so it is publicly accessible at https://yourdomain.com/llms.txt — the exact same folder where you host robots.txt and sitemap.xml.',
  },
  {
    question: 'Does llms.txt replace robots.txt or sitemap.xml?',
    answer:
      'No. robots.txt tells crawlers which paths they are allowed or disallowed to access, and sitemap.xml lists every indexable URL for search engines. llms.txt is a curated Markdown guide that helps AI models prioritize your most useful pages.',
  },
  {
    question: 'Does llms.txt guarantee rankings in ChatGPT, Claude, or Gemini?',
    answer:
      'No file can guarantee citations or rankings. However, providing a clean, well-structured llms.txt makes it easier for AI assistants and automated agents to discover your authoritative pages, product summaries, and documentation accurately.',
  },
  {
    question: 'How many links should I include in llms.txt?',
    answer:
      'Keep the file focused. Include 5 to 20 high-value URLs under Pages (pricing, core services, key docs, contact, FAQs) and place secondary resources like changelogs, legal pages, or older guides under Optional.',
  },
  {
    question: 'Is this llms.txt generator completely private and free?',
    answer:
      'Yes. Everything runs 100% locally in your web browser. Nothing you enter is uploaded to any server, no account is needed, and your draft is saved only in your browser’s local storage.',
  },
];
