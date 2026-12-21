/** Editorial team personas - bylines make articles read as human-written journalism. */

export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  /** Short credential line shown under the byline - E-E-A-T trust signal. */
  credentials: string;
}

export const authors: Author[] = [
  {
    slug: "marcus-reed",
    name: "Marcus Reed",
    role: "Senior Editor, Software",
    bio: "Marcus has reviewed consumer software for over a decade - more than 400 apps, suites and services tested hands-on in that time. He cares about two things: whether a product does what it promises, and whether the price is honest. He still uses a password manager he set up in 2016 and judges every app against it.",
    initials: "MR",
    credentials: "11 years reviewing software · 400+ products tested",
  },
  {
    slug: "elena-vargas",
    name: "Elena Vargas",
    role: "Staff Writer, AI & Creativity",
    bio: "Elena covers AI tools and creative software. She edits video for her own channel in whatever she is reviewing that month, which means every comparison in her articles comes from real deadlines, not benchmark charts. Before GPLMart she spent five years as a video producer, which is why she has strong opinions about export times.",
    initials: "EV",
    credentials: "Former video producer · 5 years covering AI tools",
  },
  {
    slug: "david-okenfor",
    name: "David Okenfor",
    role: "Contributing Editor, Open Source",
    bio: "David has run his business on free and open-source software for six years - some of it happily, some of it painfully. He writes about what free software actually costs in time, and when paying is simply the sane choice. He has migrated four companies off proprietary licenses and lived to document every mistake.",
    initials: "DO",
    credentials: "6 years on open-source stacks · 4 company migrations led",
  },
  {
    slug: "priya-nandakumar",
    name: "Priya Nandakumar",
    role: "Staff Writer, Guides & How-Tos",
    bio: "Priya writes the guides. Her rule: if she cannot follow her own instructions on a clean machine without googling anything, the article does not ship. She tests every step twice before it goes live, and re-tests the most-read guides every quarter so they never rot.",
    initials: "PN",
    credentials: "Every guide tested twice on a clean machine",
  },
];

export function getAuthor(slug: string | undefined): Author {
  return authors.find((a) => a.slug === slug) ?? authors[0]!;
}
