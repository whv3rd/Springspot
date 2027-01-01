// Blog structure: every post belongs to one topic (its "club"), carries a few tags,
// and can be part of a series. Topics drive the look of a post: colour, glyph and badge.
// Colours live in src/styles/tokens.css as --topic-<slug> (light and dark).
// See docs/blog-roadmap.md, "Structure and tagging".

import type { Track } from './path';

export const TOPICS = [
  'foundations',
  'design-system',
  'ai-design',
  'platform-mcp',
  'marketing-mcp',
  'processes',
  'score',
  'stack',
  'working-together',
  'build-qa',
  'security',
  'seo',
  'operator',
  'labs',
] as const;
export type Topic = (typeof TOPICS)[number];

export interface TopicInfo {
  /** Full name, used in headings and the topic page. */
  label: string;
  /** Short name for badges and cards. */
  short: string;
  /** Mono eyebrow above the badge, e.g. "Checkpoint 03". */
  kicker: string;
  /** One sentence for the topic page and the topic grid. */
  description: string;
  /** The Springspot checkpoint this topic covers, if any. */
  checkpoint: number | null;
  /** The Path track to send readers to next, if there is one. */
  track: Track | null;
  /** 24×24 line-icon paths, drawn with currentColor. */
  glyph: string;
}

export const TOPIC_INFO: Record<Topic, TopicInfo> = {
  foundations: {
    label: 'Foundations',
    short: 'Foundations',
    kicker: 'Springspot',
    description:
      'What Springspot is, why it works now, and the shape it takes for a solo operator or a small team.',
    checkpoint: null,
    track: 'start-here',
    glyph: 'M3 19c6 0 8-12 15-13M18 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M3 21h18',
  },
  'design-system': {
    label: 'Checkpoint 1: Design system',
    short: 'Design system',
    kicker: 'Checkpoint 01',
    description:
      'A design system, a component library and every page template in Figma: the foundation everything else stands on.',
    checkpoint: 1,
    track: 'design-system',
    glyph: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  },
  'ai-design': {
    label: 'Checkpoint 2: AI and design',
    short: 'AI and design',
    kicker: 'Checkpoint 02',
    description:
      'Claude connected to Figma, making on-system pages and assets from your own rules and components.',
    checkpoint: 2,
    track: 'ai-design',
    glyph:
      'M3 7V4h3M18 4h3v3M21 17v3h-3M6 20H3v-3M12 7l1.4 3.6L17 12l-3.6 1.4L12 17l-1.4-3.6L7 12l3.6-1.4z',
  },
  'platform-mcp': {
    label: 'Checkpoint 3: Platform MCP',
    short: 'Platform MCP',
    kicker: 'Checkpoint 03',
    description:
      'Your store and its full catalog connected to Claude, so products, collections and reports are a conversation away.',
    checkpoint: 3,
    track: 'platform-mcp',
    glyph: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2M9 13h6',
  },
  'marketing-mcp': {
    label: 'Checkpoint 4: Marketing MCP',
    short: 'Marketing MCP',
    kicker: 'Checkpoint 04',
    description:
      'Email, SMS and measurement connected to Claude: Klaviyo, analytics and search, plus a browser when there is no MCP.',
    checkpoint: 4,
    track: 'marketing-mcp',
    glyph: 'M3 6h18v12H3zM3 7l9 6 9-6',
  },
  processes: {
    label: 'Checkpoint 5: Processes',
    short: 'Processes',
    kicker: 'Checkpoint 05',
    description:
      'Core workflows written down, run through MCPs and repeatable by any operator, from the weekly report to the backlog.',
    checkpoint: 5,
    track: 'processes',
    glyph: 'M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4',
  },
  score: {
    label: 'The Springspot Score',
    short: 'The Score',
    kicker: 'Measure',
    description:
      'How to tell where your stack stands, what Springspot-ready means and what to fix first.',
    checkpoint: null,
    track: null,
    glyph: 'M4 17a8 8 0 1 1 16 0M12 17l4-5M4 17h2M18 17h2M12 9V7',
  },
  stack: {
    label: 'The Springspot Stack',
    short: 'The Stack',
    kicker: 'Run',
    description:
      'The minimum a store runs on, what it really costs, and why owning your own stack beats renting a vendor.',
    checkpoint: null,
    track: null,
    glyph: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',
  },
  'working-together': {
    label: 'The Path',
    short: 'The Path',
    kicker: 'Get there',
    description: 'The route to Springspot: five tracks that start from where you are now.',
    checkpoint: null,
    track: 'start-here',
    glyph: 'M5 19a2 2 0 1 0 0-.01M19 5a2 2 0 1 0 0-.01M7 19h5a3 3 0 0 0 0-6h-1a3 3 0 0 1 0-6h6',
  },
  'build-qa': {
    label: 'Build and QA',
    short: 'Build and QA',
    kicker: 'Ship safely',
    description:
      'Developing with AI agents and proving the store still works after every change, without a dev or QA team.',
    checkpoint: null,
    track: null,
    glyph: 'M4 4h16v16H4zM8 12l3 3 5-6',
  },
  security: {
    label: 'Security',
    short: 'Security',
    kicker: 'Protect',
    description:
      'Keeping a small, connected stack safe: access, keys, vendors and watchers, sized for a business without a security team.',
    checkpoint: null,
    track: null,
    glyph: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  },
  seo: {
    label: 'SEO and AI search',
    short: 'SEO',
    kicker: 'Get found',
    description:
      'What AI is changing about search for ecommerce stores, what still works, and which claims to question.',
    checkpoint: null,
    track: null,
    glyph: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13M15.5 15.5L21 21M7.5 12l2-2 1.5 1.5 2.5-3',
  },
  operator: {
    label: 'Operator notes',
    short: 'Operator notes',
    kicker: 'From the field',
    description:
      'Who is behind Springspot, and what happens when the method meets real brands and real stores.',
    checkpoint: null,
    track: null,
    glyph: 'M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6zM6 3v18M9 8h6M9 12h6M9 16h3',
  },
  labs: {
    label: 'Springspot Labs',
    short: 'Labs',
    kicker: 'Side project',
    description:
      'Building games, worlds and stories with my kids, using the same lean, AI-assisted tools as everything else.',
    checkpoint: null,
    track: null,
    glyph: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9',
  },
};

// Tags: a fixed vocabulary, so the same thing is never tagged two ways.
export const TAG_LABELS = {
  // Tools and platforms
  claude: 'Claude',
  'claude-code': 'Claude Code',
  'claude-in-chrome': 'Claude in Chrome',
  mcp: 'MCP',
  shopify: 'Shopify',
  figma: 'Figma',
  klaviyo: 'Klaviyo',
  ga4: 'Google Analytics 4',
  'google-tag-manager': 'Google Tag Manager',
  'search-console': 'Google Search Console',
  'bing-webmaster': 'Bing Webmaster Tools',
  'microsoft-clarity': 'Microsoft Clarity',
  jira: 'Jira',
  playwright: 'Playwright',
  github: 'GitHub',
  // Practices
  'design-system': 'Design systems',
  'page-templates': 'Page templates',
  catalog: 'Catalog',
  'email-marketing': 'Email marketing',
  segmentation: 'Segmentation',
  analytics: 'Analytics',
  seo: 'SEO',
  'process-mapping': 'Process mapping',
  agile: 'Agile',
  'regression-testing': 'Regression testing',
  'browser-agents': 'Browser agents',
  'ai-agents': 'AI agents',
  'ai-development': 'AI development',
  'access-control': 'Access control',
  'vendor-risk': 'Vendor risk',
  monitoring: 'Monitoring',
  // Business
  'operating-model': 'Operating model',
  'solo-operator': 'Solo operators',
  'small-team': 'Small teams',
  'vendor-dependence': 'Vendor dependence',
  costs: 'Costs',
  assessment: 'Assessment',
  consulting: 'Consulting',
  learning: 'Learning',
  'build-in-public': 'Building in public',
  'family-projects': 'Family projects',
} as const;
export type Tag = keyof typeof TAG_LABELS;
export const TAGS = Object.keys(TAG_LABELS) as [Tag, ...Tag[]];

export const SERIES = ['teams'] as const;
export type Series = (typeof SERIES)[number];

export const SERIES_INFO: Record<Series, { label: string; description: string }> = {
  teams: {
    label: 'Small teams on Springspot',
    description:
      'From solo operator to a small team: the backlog, running Agile with Claude, and agentic scrum teams.',
  },
};

export function topicHref(topic: Topic): string {
  return `/blog/topics/${topic}`;
}

export function tagHref(tag: Tag): string {
  return `/blog/tags/${tag}`;
}

/** The CSS custom properties that theme an element for a topic. */
export function topicStyle(topic: Topic): string {
  return `--topic: var(--topic-${topic}); --topic-soft: color-mix(in srgb, var(--topic-${topic}) 9%, var(--color-bg));`;
}
