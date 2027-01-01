// The areas Springspot follows beyond the five checkpoints, each with its own page
// (/security, /seo), drawn by src/components/AreaPage.astro. They explain and point to
// Will's advisory work. They are not services: no packages, prices or forms.
//
// Security guardrail: never imply certification, 24/7 monitoring, forensics or compliance
// sign-off. SEO guardrail: every claim about how search works links to its source, and
// nothing promises a ranking.

import type { Topic } from './topics';

export interface AreaPoint {
  title: string;
  text: string;
  source?: { label: string; href: string };
}

export interface Area {
  slug: 'security' | 'seo';
  name: string;
  topic: Topic;
  /** One line for the cards on the home page. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  lede: string;
  changed: { title: string; points: AreaPoint[] };
  basics: { title: string; points: AreaPoint[] };
  wary: { text: string; source?: AreaPoint['source'] }[];
  ask: string[];
  experience: string;
  note?: { title: string; text: string };
  /** When the facts were last checked, if they can go out of date. */
  checked?: string;
}

const GOOGLE_AI = {
  label: 'Google Search Central',
  href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
};
const GOOGLE_HIRING = {
  label: 'Google Search Central',
  href: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
};

export const AREAS: Record<Area['slug'], Area> = {
  security: {
    slug: 'security',
    name: 'Springspot Security',
    topic: 'security',
    summary: 'Every AI connection is another way in. What to lock down first.',
    metaTitle: 'Springspot Security: what to lock down first',
    metaDescription:
      'What connecting AI to a store changes about security, what a small business should lock down first, and which promises to be wary of.',
    title: 'Every connection is another way in.',
    lede: 'Connecting AI to your design, store and marketing is what makes Springspot possible. It also adds logins, keys and vendors. This is what to look at when you have no security team.',
    changed: {
      title: 'What AI changes',
      points: [
        {
          title: 'More keys',
          text: 'Each connection comes with a login, a token or a key. Someone has to know they exist and who holds them.',
        },
        {
          title: 'Software that acts',
          text: 'An AI agent can change a price or send an email, not only read a report. What it can do depends on the access you give it.',
        },
        {
          title: 'More vendors',
          text: 'Every new tool is another company that can reach some of your data.',
        },
      ],
    },
    basics: {
      title: 'What to lock down first',
      points: [
        {
          title: 'Who can get in',
          text: 'Who has admin, who left and still has a login, and where two-step sign-in is missing.',
        },
        {
          title: 'What each connection can do',
          text: 'Start read-only. Add write access only where the work needs it.',
        },
        {
          title: 'Which vendors touch your data',
          text: 'List the apps, agencies and freelancers, what they can reach, and which ones you no longer use.',
        },
        {
          title: 'What you would do on a bad day',
          text: 'One page: who to call, what to switch off, and where the backups are.',
        },
      ],
    },
    wary: [
      { text: 'Anyone who says you will be fully secure.' },
      { text: 'A long scan report with no order of what to fix first.' },
      { text: 'Buying another tool before you know who has access to the ones you own.' },
    ],
    ask: [
      'What would you fix first here, and why?',
      'What access do you need from us, and when does it end?',
      'What can’t you help with?',
    ],
    experience:
      'Will has run digital platforms for 18 years and has led a business through a security incident with a specialist response firm.',
    note: {
      title: 'Something wrong right now?',
      text: 'Call your platform, your bank or payment provider, and your insurer. Ask the insurer which incident response firm to use. Springspot isn’t an emergency service, and Will isn’t a certified auditor or a forensics specialist.',
    },
  },
  seo: {
    slug: 'seo',
    name: 'Springspot SEO',
    topic: 'seo',
    summary: 'AI is changing how people find products. What is real, and what is a sales pitch.',
    metaTitle: 'Springspot SEO: what AI changed about search',
    metaDescription:
      'What AI has changed about search for ecommerce stores, what still works, and how to spot bad advice. Every claim links to its source.',
    title: 'AI is changing search. Be careful whose advice you take.',
    lede: 'People now get answers, and products, without visiting your site. That part is real. So is the rush of new experts selling a fix. This is what the evidence says, with sources.',
    changed: {
      title: 'What has changed',
      points: [
        {
          title: 'Fewer clicks',
          text: 'People clicked a normal Google result in 8% of visits when an AI summary showed, and 15% when it didn’t. That’s from March 2025, and it doesn’t prove the summary caused the whole gap.',
          source: {
            label: 'Pew Research Center',
            href: 'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/',
          },
        },
        {
          title: 'AI recommends products',
          text: 'ChatGPT shows products based on details like price and description. OpenAI says the results aren’t ads, and that data from Shopify stores is already connected.',
          source: { label: 'OpenAI', href: 'https://help.openai.com/en/articles/11128490' },
        },
        {
          title: 'New names for the work',
          text: 'You’ll hear AEO and GEO. Google says optimizing for its AI search is still SEO.',
          source: GOOGLE_AI,
        },
      ],
    },
    basics: {
      title: 'What still works',
      points: [
        {
          title: 'Pages search engines can reach',
          text: 'Google’s AI features use pages that are already in its index. If a page can’t be crawled, nothing else matters.',
          source: GOOGLE_AI,
        },
        {
          title: 'Complete product data',
          text: 'Price, stock, size, material and who it’s for, the same on your site and in every feed.',
        },
        {
          title: 'Something only you can say',
          text: 'Real photos, real testing and real answers from people who know the product.',
        },
        {
          title: 'Care when you move',
          text: 'A replatform can lose years of search traffic. Map every old address to its new one before launch.',
        },
      ],
    },
    wary: [
      {
        text: 'A guaranteed ranking. Google says no one can promise the number one spot.',
        source: GOOGLE_HIRING,
      },
      {
        text: 'Special files for AI. Google Search ignores llms.txt, though other services may read it.',
        source: GOOGLE_AI,
      },
      { text: 'Hundreds of AI-written pages made to rank, not to help a shopper.' },
      {
        text: 'Paid mentions across the web. Google says fake ones help less than people think.',
        source: GOOGLE_AI,
      },
      { text: 'A new acronym with no source behind it.' },
    ],
    ask: [
      'Where does Google, or the AI company, say that?',
      'How will we know it worked, in sales and not just visibility?',
      'Can you start with read-only access to Search Console?',
      'What would make you tell us to stop?',
    ],
    experience:
      'Will has led replatforms where keeping search traffic was part of the job, and still checks the sources before he trusts a tactic.',
    checked: 'January 2027',
  },
};

export const AREA_LIST = [AREAS.security, AREAS.seo];
