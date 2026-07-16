/** Full gallery archive. Real ADRI event photography, categorised. */

export type GalleryCategory = "Research" | "Fieldwork" | "Events" | "Community";

export interface GalleryPhoto {
  title: string;
  meta: string;
  category: GalleryCategory;
  image: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { title: "Institutional Dialogue with Bihar Government", meta: "Patna · 2026", category: "Events", image: "/assets/old-site/event-bihar-govt-mou-signing.jpg" },
  { title: "Recognition from the President of India", meta: "New Delhi · 2019", category: "Events", image: "/assets/old-site/event-president-kovind-award.jpg" },
  { title: "World Nature Conservation Day Seminar", meta: "Patna · 2025", category: "Research", image: "/assets/old-site/event-world-nature-conservation-seminar.jpg" },
  { title: "Urban Development & Waste Management", meta: "Patna", category: "Fieldwork", image: "/assets/old-site/event-urban-development-waste-workshop.jpg" },
  { title: "Media & Cinema Talk", meta: "ADRI · 2026", category: "Events", image: "/assets/old-site/event-bhojpuri-cinema-talk.jpg" },
  { title: "Climate Actions: For Our Future", meta: "Patna · 2026", category: "Community", image: "/assets/old-site/event-climate-actions.jpg" },
  { title: "World Environment Day", meta: "Patna · 2026", category: "Community", image: "/assets/old-site/event-world-environment-day-1.jpg" },
  { title: "World Environment Day — Plantation Drive", meta: "Patna · 2026", category: "Community", image: "/assets/old-site/event-world-environment-day-2.jpg" },
  { title: "Save Water Drive", meta: "Bihar · 2026", category: "Community", image: "/assets/old-site/event-save-water-drive.jpg" },
  { title: "Healthcare & Education Workshop", meta: "Patna · 2025", category: "Fieldwork", image: "/assets/old-site/event-healthcare-education-workshop.jpg" },
  { title: "CSEC Life Research Presentation", meta: "Patna · 2025", category: "Research", image: "/assets/old-site/event-csec-life-research-presentation.jpg" },
  { title: "EIACP Medicinal Plants Book Launch", meta: "Patna · 2024", category: "Research", image: "/assets/old-site/event-eiacp-medicinal-plants-book.jpg" },
  { title: "Girl-Child Development Panel", meta: "Patna · 2024", category: "Community", image: "/assets/old-site/event-girl-child-development-panel.jpg" },
  { title: "ISET MoU Roundtable", meta: "Patna · 2018", category: "Events", image: "/assets/old-site/event-iset-mou-roundtable-2018.jpg" },
  { title: "Kathmandu Book Presentation", meta: "Kathmandu · 2019", category: "Events", image: "/assets/old-site/event-kathmandu-book-presentation.jpg" },
  { title: "Certificate Exchange", meta: "ADRI Office, Patna", category: "Events", image: "/assets/old-site/event-certificate-exchange-office.jpg" },
  { title: "ADRI Research Team", meta: "Patna", category: "Fieldwork", image: "/assets/old-site/event-team-group-photo.jpg" },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = ["Research", "Fieldwork", "Events", "Community"];
