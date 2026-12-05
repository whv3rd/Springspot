/**
 * Whether a post is live at `now`: not a draft, and its date has arrived.
 * A post dated in the future is scheduled: it gets no page, feed entry or sitemap line
 * until the first build on or after its date. The deploy rebuilds every morning
 * (10:17 UTC), so a scheduled post goes live that day.
 */
export function isLive(data: { draft: boolean; date: Date }, now: Date = new Date()): boolean {
  return !data.draft && data.date.valueOf() <= now.valueOf();
}
