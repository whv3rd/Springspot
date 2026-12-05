// Blog structure tests: topics, tags, colours and scheduling. Run with `npm test`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

import {
  SERIES,
  TAG_LABELS,
  TAGS,
  TOPIC_INFO,
  TOPICS,
  topicHref,
  tagHref,
} from '../src/lib/topics.ts';
import { TRACKS } from '../src/lib/path.ts';
import { isLive } from '../src/lib/schedule.ts';

const tokens = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const blogDir = new URL('../src/content/blog/', import.meta.url);
const posts = readdirSync(blogDir)
  .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
  .map((file) => {
    const source = readFileSync(new URL(file, blogDir), 'utf8');
    const front = source.split(/^---$/m)[1];
    const get = (name) => front.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim();
    const tags =
      get('tags')
        ?.replace(/^\[|\]$/g, '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean) ?? [];
    return {
      file,
      topic: get('topic'),
      tags,
      series: front.match(/^series:\n\s+name:\s*(\S+)/m)?.[1],
    };
  });

test('every topic has info, a link and a light and dark colour', () => {
  for (const topic of TOPICS) {
    const info = TOPIC_INFO[topic];
    assert.ok(info.label && info.short && info.description && info.glyph, topic);
    if (info.track) assert.ok(TRACKS.includes(info.track), `${topic} track`);
    assert.equal(topicHref(topic), `/blog/topics/${topic}`);
    const defs = tokens.match(new RegExp(`--topic-${topic}:`, 'g')) ?? [];
    assert.equal(defs.length, 3, `${topic} needs light, dark and data-theme=dark colours`);
  }
});

test('the five checkpoints each have a topic, in order', () => {
  const checkpoints = TOPICS.map((t) => TOPIC_INFO[t].checkpoint).filter(Boolean);
  assert.deepEqual(checkpoints, [1, 2, 3, 4, 5]);
});

// WCAG relative luminance and contrast, for raw hex topic colours.
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const resolve = (value) => {
  const palette = value.match(/^var\((--palette-[\w-]+)\)$/)?.[1];
  return palette ? tokens.match(new RegExp(`${palette}:\\s*(#[0-9a-f]{6})`))[1] : value;
};

test('topic colours meet AA text contrast on the page and surface, light and dark', () => {
  for (const topic of TOPICS) {
    const [light, dark] = [
      ...tokens.matchAll(new RegExp(`--topic-${topic}:\\s*([^;]+);`, 'g')),
    ].map((m) => resolve(m[1].trim()));
    for (const bg of ['#fbf9f4', '#f3efe6'])
      assert.ok(contrast(light, bg) >= 4.5, `${topic} light on ${bg}`);
    for (const bg of ['#121009', '#1b1814'])
      assert.ok(contrast(dark, bg) >= 4.5, `${topic} dark on ${bg}`);
  }
});

test('tags are lowercase slugs with labels', () => {
  for (const tag of TAGS) {
    assert.match(tag, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(TAG_LABELS[tag]);
    assert.equal(tagHref(tag), `/blog/tags/${tag}`);
  }
});

test('every post has a known topic and known tags', () => {
  assert.ok(posts.length > 0);
  for (const post of posts) {
    assert.ok(TOPICS.includes(post.topic), `${post.file}: topic ${post.topic}`);
    assert.ok(post.tags.length > 0 && post.tags.length <= 6, `${post.file}: 1–6 tags`);
    for (const tag of post.tags) assert.ok(TAGS.includes(tag), `${post.file}: tag ${tag}`);
    if (post.series) assert.ok(SERIES.includes(post.series), `${post.file}: series ${post.series}`);
  }
});

test('a post is live once its date arrives, and never as a draft', () => {
  const now = new Date('2026-12-07T10:17:00Z');
  assert.equal(isLive({ draft: false, date: new Date('2026-12-07') }, now), true);
  assert.equal(isLive({ draft: false, date: new Date('2026-12-01') }, now), true);
  assert.equal(isLive({ draft: false, date: new Date('2026-12-08') }, now), false);
  assert.equal(isLive({ draft: true, date: new Date('2026-12-01') }, now), false);
});

test('posts link only to posts that are live by the same date', () => {
  // A scheduled post linking to a later one would be a broken link until the later one goes live.
  const meta = new Map(
    readdirSync(blogDir)
      .filter((f) => /\.mdx?$/.test(f))
      .map((file) => {
        const source = readFileSync(new URL(file, blogDir), 'utf8');
        const front = source.split(/^---$/m)[1];
        return [
          file.replace(/\.mdx?$/, ''),
          {
            date: front.match(/^date:\s*(\S+)/m)[1],
            draft: /^draft:\s*true/m.test(front),
            links: [...source.matchAll(/\]\(\/blog\/([a-z0-9-]+)\/?\)/g)].map((m) => m[1]),
          },
        ];
      }),
  );
  for (const [slug, post] of meta) {
    if (post.draft) continue;
    for (const target of post.links) {
      const to = meta.get(target);
      assert.ok(to, `${slug} links to missing post ${target}`);
      assert.ok(!to.draft, `${slug} links to draft ${target}`);
      assert.ok(to.date <= post.date, `${slug} (${post.date}) links to ${target} (${to.date})`);
    }
  }
});
