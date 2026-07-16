import { PUBLICATIONS } from "./research";
import { BLOG_POSTS } from "./blogs";
import { EVENTS } from "./events";
import { PEOPLE, CENTRES_DETAIL } from "./content";
import { DISTRICTS } from "./districts";

export interface SearchDoc {
  title: string;
  kind: string;
  href: string;
  text: string;
}

/** Flat, static search index across the site's content (site-wide search). */
export const SEARCH_INDEX: SearchDoc[] = [
  ...PUBLICATIONS.map((p) => ({
    title: p.title,
    kind: p.type,
    href: `/research/publications/${p.id}`,
    text: `${p.abstract} ${p.theme} ${p.authors}`,
  })),
  ...BLOG_POSTS.map((b) => ({
    title: b.title,
    kind: "Blog",
    href: `/blogs/${b.slug}`,
    text: `${b.excerpt} ${b.tag} ${b.author}`,
  })),
  ...EVENTS.map((e) => ({
    title: e.title,
    kind: "Event",
    href: `/events/${e.slug}`,
    text: `${e.description.join(" ")} ${e.type} ${e.venue}`,
  })),
  ...PEOPLE.map((p) => ({
    title: p.name,
    kind: "Researcher",
    href: `/people/${p.id}`,
    text: `${p.role} ${p.area} ${p.bio}`,
  })),
  ...CENTRES_DETAIL.map((c) => ({
    title: c.name,
    kind: "Centre",
    href: `/centres#${c.id}`,
    text: `${c.fullName} ${c.description}`,
  })),
  ...DISTRICTS.map((d) => ({
    title: d.name,
    kind: "District",
    href: `/where-we-work/${d.id}`,
    text: `${d.description} ${d.focusAreas.join(" ")} ${d.programmes.join(" ")}`,
  })),
];

export function searchSite(query: string): SearchDoc[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return SEARCH_INDEX.map((doc) => {
    const haystack = `${doc.title} ${doc.kind} ${doc.text}`.toLowerCase();
    const score = terms.reduce((acc, term) => {
      if (!haystack.includes(term)) return acc;
      // Title matches weigh more.
      return acc + (doc.title.toLowerCase().includes(term) ? 3 : 1);
    }, 0);
    return { doc, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.doc);
}
