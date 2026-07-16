/** Events content model. Sample events for the mock phase. */

export type EventType = "Conference" | "Workshop" | "Seminar" | "Training" | "Drive";

export interface EventItem {
  slug: string;
  day: string;
  month: string;
  year: string;
  date: string; // ISO
  title: string;
  type: EventType;
  time: string;
  venue: string;
  meta: string;
  image: string;
  description: string[];
  upcoming: boolean;
}

export const EVENTS: EventItem[] = [
  {
    slug: "climate-actions-inspired-by-nature",
    day: "06",
    month: "Jun",
    year: "2026",
    date: "2026-06-06",
    title: "Climate Actions: Inspired by Nature",
    type: "Conference",
    time: "10:00 AM – 4:00 PM",
    venue: "ADRI, Patna",
    meta: "For Climate. For our Future. · ADRI, Patna",
    image: "/assets/old-site/event-climate-actions.jpg",
    description: [
      "A day-long convening on nature-based approaches to climate action, bringing together researchers, practitioners and policymakers.",
      "Sessions cover adaptation in agriculture, river-basin management and community-led resilience, with findings from ADRI's field programmes.",
    ],
    upcoming: true,
  },
  {
    slug: "world-environment-day-2026",
    day: "05",
    month: "Jun",
    year: "2026",
    date: "2026-06-05",
    title: "World Environment Day 2026",
    type: "Seminar",
    time: "11:00 AM",
    venue: "ADRI, Patna",
    meta: "ADRI, Patna",
    image: "/assets/old-site/event-world-environment-day-1.jpg",
    description: [
      "ADRI marks World Environment Day with a public seminar on environmental stewardship and evidence-led policy.",
    ],
    upcoming: true,
  },
  {
    slug: "media-cinema-bhojpuri-industry",
    day: "04",
    month: "Jun",
    year: "2026",
    date: "2026-06-04",
    title: "Media, Cinema and the Bhojpuri Industry",
    type: "Seminar",
    time: "3:00 PM",
    venue: "Seminar Room, ADRI Patna",
    meta: "3:00 PM · Seminar Room, ADRI Patna",
    image: "/assets/old-site/event-bhojpuri-cinema-talk.jpg",
    description: [
      "A seminar examining media technologies, changing cinema habits and the cultural economy of the Bhojpuri film industry.",
    ],
    upcoming: true,
  },
  {
    slug: "save-water-drive",
    day: "27",
    month: "May",
    year: "2026",
    date: "2026-05-27",
    title: "Save Water Drive",
    type: "Drive",
    time: "9:00 AM",
    venue: "ADRI, Patna",
    meta: "EIACP · ADRI, Patna",
    image: "/assets/old-site/event-save-water-drive.jpg",
    description: [
      "A community water-conservation drive led by ADRI's EIACP centre, focused on behaviour change and stewardship.",
    ],
    upcoming: false,
  },
  {
    slug: "world-nature-conservation-day-seminar",
    day: "28",
    month: "Jul",
    year: "2025",
    date: "2025-07-28",
    title: "World Nature Conservation Day Seminar",
    type: "Seminar",
    time: "11:00 AM",
    venue: "ADRI, Patna",
    meta: "ADRI, Patna",
    image: "/assets/old-site/event-world-nature-conservation-seminar.jpg",
    description: [
      "A seminar on conservation, biodiversity and the links between environment and development.",
    ],
    upcoming: false,
  },
  {
    slug: "healthcare-education-workshop",
    day: "15",
    month: "Apr",
    year: "2025",
    date: "2025-04-15",
    title: "Healthcare & Education Workshop",
    type: "Workshop",
    time: "10:00 AM",
    venue: "ADRI, Patna",
    meta: "ADRI, Patna",
    image: "/assets/old-site/event-healthcare-education-workshop.jpg",
    description: [
      "A workshop on strengthening frontline health and education systems through evidence and capacity-building.",
    ],
    upcoming: false,
  },
];

export const UPCOMING_EVENTS = EVENTS.filter((e) => e.upcoming);

export function getEvent(slug: string): EventItem | undefined {
  return EVENTS.find((e) => e.slug === slug);
}
