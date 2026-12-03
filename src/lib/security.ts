// Springspot Security (/security): its settings in one place. The prices are still
// placeholders; while `quoting` is on, the page quotes each engagement instead.

export const SECURITY = {
  /**
   * While pricing is being finalized: a note at the top of the page and under Packages
   * says each engagement is quoted for now, and each package shows its quote line
   * instead of a price. Set to false once the prices below are real.
   */
  quoting: true,
  /** Shown only if the contact form can't send, as the fallback. */
  email: 'wvinton.ecom@gmail.com',
  prices: {
    spotCheck: '[YOUR PRICE]',
    fullReview: '[YOUR PRICE]',
    /** Shown with " / month" after it. */
    advisor: '[YOUR PRICE]',
  },
  /** Shown in place of each price while `quoting` is on. */
  quotes: {
    spotCheck: 'Quoted per project',
    fullReview: 'Quoted per project',
    advisor: 'Quoted monthly',
  },
} as const;

/** A mailto: link to the Security inbox (the form's fallback), with an optional subject line. */
export function securityMailto(subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${SECURITY.email}${query}`;
}

/**
 * "What's this about?" options on the contact form. The page's CTAs pre-pick one with
 * data-contact-topic, so keep the package names here in step with the Packages section.
 */
export const CONTACT_TOPICS = [
  'Free 30-minute call',
  'Spot Check',
  'Full Ecosystem Review',
  'Ongoing Advisor',
  "Something's wrong right now",
  'Pricing and quotes',
  'Something else',
] as const;

/** Header nav: in-page anchors, in page order. */
export const SECURITY_NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Incident readiness', href: '#incident' },
  { label: 'How it works', href: '#how' },
  { label: 'Packages', href: '#packages' },
  { label: 'About', href: '#about' },
] as const;
