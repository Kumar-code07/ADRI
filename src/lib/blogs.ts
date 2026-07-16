/** Blog content model. Sample editorial posts for the mock phase. */

export type BlogTag =
  | "Expert Opinion"
  | "Policy Analysis"
  | "Field Experience"
  | "Institutional News"
  | "Guest Article";

export interface BlogPost {
  slug: string;
  title: string;
  tag: BlogTag;
  author: string;
  authorRole: string;
  date: string; // ISO
  readMins: number;
  excerpt: string;
  image: string;
  body: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "strengthening-bihar-local-governance",
    title: "Strengthening Bihar's Local Governance Systems",
    tag: "Policy Analysis",
    author: "Dr. Meera Prasad",
    authorRole: "Fellow, Governance",
    date: "2026-06-02",
    readMins: 6,
    excerpt:
      "A closer look at institutional reform and grassroots accountability in the state's panchayati raj institutions.",
    image: "/assets/old-site/event-bihar-govt-mou-signing.jpg",
    body: [
      "Local governance sits at the heart of how development reaches — or fails to reach — communities. In Bihar, panchayati raj institutions carry enormous responsibility with uneven capacity, and the gap between mandate and means shapes outcomes across health, education and livelihoods.",
      "Our field research points to three levers: predictable fiscal transfers, stronger frontline capacity, and transparent grievance mechanisms that citizens actually use. Each is necessary; none is sufficient alone.",
      "The most encouraging signal is demand-side: where local bodies publish simple, timely information, participation rises and accountability follows. That is a design choice, not an accident — and it is one policy can enable at modest cost.",
    ],
  },
  {
    slug: "climate-resilience-rural-livelihoods",
    title: "Climate Resilience and Rural Livelihoods",
    tag: "Field Experience",
    author: "Dr. Ananya Singh",
    authorRole: "Senior Fellow, Climate & Environment",
    date: "2026-05-20",
    readMins: 7,
    excerpt:
      "What field programmes in flood-prone districts reveal about adaptation, resilience and community-centred planning.",
    image: "/assets/old-site/event-climate-actions.jpg",
    body: [
      "Resilience is often discussed in the abstract. In the field it is concrete: which crop to sow when the monsoon shifts, whether a household can absorb one bad season, how quickly a village can recover after a flood.",
      "Communities in north Bihar have adapted for generations. Our role is not to import solutions but to document what works, measure it rigorously, and connect it to the policy instruments that can scale it.",
      "The clearest lesson is that adaptation and livelihood security are the same problem viewed from two angles. Programmes that treat them together outperform those that silo them.",
    ],
  },
  {
    slug: "public-health-systems-after-pandemic",
    title: "Public Health Systems After the Pandemic",
    tag: "Expert Opinion",
    author: "Dr. Ravi Kumar",
    authorRole: "Research Lead, Health Systems",
    date: "2026-05-08",
    readMins: 8,
    excerpt:
      "The pandemic exposed both the fragility and the latent strength of public health systems. What should we build on?",
    image: "/assets/old-site/event-healthcare-education-workshop.jpg",
    body: [
      "The pandemic was a stress test. It revealed where public health systems bent, where they broke, and — importantly — where frontline workers held the line through sheer commitment.",
      "The task now is to convert lessons into durable capacity: financing that does not evaporate between crises, data systems that inform decisions in real time, and equity built into design rather than bolted on afterward.",
      "Evidence-led investment beats episodic reaction. That is the case we make to policymakers, and the case our research is built to support.",
    ],
  },
  {
    slug: "media-cinema-bhojpuri-industry",
    title: "Media, Cinema and the Revival of the Bhojpuri Industry",
    tag: "Institutional News",
    author: "ADRI Communications",
    authorRole: "Institutional Desk",
    date: "2026-06-04",
    readMins: 4,
    excerpt:
      "Highlights from a seminar on media technologies, cinema habits and cultural economy in the region.",
    image: "/assets/old-site/event-bhojpuri-cinema-talk.jpg",
    body: [
      "ADRI convened researchers and practitioners to examine how media technologies are reshaping cultural production and consumption in the region.",
      "The discussion connected cultural economy to broader questions of livelihoods, technology access and regional identity — themes that recur across ADRI's work.",
    ],
  },
  {
    slug: "why-district-evidence-matters",
    title: "Why District-Level Evidence Matters",
    tag: "Guest Article",
    author: "Guest Contributor",
    authorRole: "Visiting Researcher",
    date: "2026-04-18",
    readMins: 5,
    excerpt:
      "State averages hide as much as they reveal. The case for research that resolves down to the district.",
    image: "/assets/old-site/event-world-nature-conservation-seminar.jpg",
    body: [
      "A state average is a useful summary and a poor guide to action. Two districts with identical averages can face entirely different constraints.",
      "ADRI's commitment to district-level evidence — across all 38 districts of Bihar — is what lets policy be specific. Specificity is where research earns its keep.",
    ],
  },
  {
    slug: "save-water-drive-field-notes",
    title: "Field Notes from the Save Water Drive",
    tag: "Field Experience",
    author: "EIACP Team",
    authorRole: "Environmental Information Centre",
    date: "2026-05-27",
    readMins: 4,
    excerpt:
      "Community mobilisation, behaviour change and the quiet work of environmental stewardship.",
    image: "/assets/old-site/event-save-water-drive.jpg",
    body: [
      "Behaviour change is slow, local and cumulative. Our water-conservation drives work because they are led by communities, not delivered to them.",
      "These field notes capture what mobilisation looks like on the ground — and why patient, repeated engagement outperforms one-off campaigns.",
    ],
  },
];

export const BLOG_TAGS: BlogTag[] = [
  "Expert Opinion",
  "Policy Analysis",
  "Field Experience",
  "Institutional News",
  "Guest Article",
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
