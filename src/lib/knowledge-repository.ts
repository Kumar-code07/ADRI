/**
 * Research content model. Sample data for the mock phase — realistic structure,
 * placeholder records. Publications carry a `type` so the unified Research
 * section can drive both the filterable Publications grid and the dedicated
 * Policy Briefs / Reports / Research Papers listings from one source.
 */

export type PublicationType =
  | "Policy Brief"
  | "Research Report"
  | "Research Paper"
  | "Book"
  | "Monograph"
  | "Newsletter";

export type ResearchTheme =
  | "Health Systems"
  | "Climate & Environment"
  | "Governance"
  | "Livelihoods"
  | "Agriculture"
  | "Education";

export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  icon: "heart-pulse" | "leaf" | "landmark" | "sprout" | "wheat" | "graduation-cap";
}

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: "health-systems",
    title: "Health Systems",
    description:
      "Public health service delivery, equity, financing and health-policy evaluation across Bihar.",
    icon: "heart-pulse",
  },
  {
    id: "climate-environment",
    title: "Climate & Environment",
    description:
      "Adaptation, resilience, river systems, air quality and environmental governance.",
    icon: "leaf",
  },
  {
    id: "governance",
    title: "Governance",
    description:
      "Institutional reform, local governance, public finance and grassroots accountability.",
    icon: "landmark",
  },
  {
    id: "livelihoods",
    title: "Livelihoods",
    description:
      "Rural livelihoods, labour, migration and social protection for vulnerable communities.",
    icon: "sprout",
  },
  {
    id: "agriculture",
    title: "Agriculture & Rural Economy",
    description:
      "Farm systems, agrarian change, rural markets and agricultural policy.",
    icon: "wheat",
  },
  {
    id: "education",
    title: "Education & Human Development",
    description:
      "Learning outcomes, skilling, gender and inclusion in human development.",
    icon: "graduation-cap",
  },
];

export interface Publication {
  id: string;
  title: string;
  type: PublicationType;
  theme: ResearchTheme;
  year: number;
  authors: string;
  abstract: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    id: "air-quality-bihar-policy-brief",
    title: "Air Quality in Bihar: Towards a State Clean-Air Action Plan",
    type: "Policy Brief",
    theme: "Climate & Environment",
    year: 2026,
    authors: "ADRI Research Team",
    abstract:
      "Synthesises air-quality monitoring evidence into practical recommendations for a state-level clean-air action plan.",
  },
  {
    id: "climate-resilient-villages-report",
    title: "Climate-Resilient Villages: Evidence from Field Programmes",
    type: "Research Report",
    theme: "Climate & Environment",
    year: 2026,
    authors: "Dr. Ananya Singh, ADRI",
    abstract:
      "Field-based findings on adaptation, resilience and community-centred development planning in flood-prone districts.",
  },
  {
    id: "local-governance-working-paper",
    title: "Strengthening Local Governance Systems in Bihar",
    type: "Research Paper",
    theme: "Governance",
    year: 2025,
    authors: "Dr. Meera Prasad, ADRI",
    abstract:
      "Examines institutional reform pathways and grassroots accountability mechanisms at the panchayat level.",
  },
  {
    id: "public-health-financing-report",
    title: "Public Health Financing and Service Delivery",
    type: "Research Report",
    theme: "Health Systems",
    year: 2025,
    authors: "Dr. Ravi Kumar, ADRI",
    abstract:
      "Assesses equity and efficiency in public health financing and frontline service delivery.",
  },
  {
    id: "rural-livelihoods-monograph",
    title: "Rural Livelihoods and Labour Migration",
    type: "Monograph",
    theme: "Livelihoods",
    year: 2024,
    authors: "Dr. Farhan Ali, ADRI",
    abstract:
      "A longitudinal account of livelihood transitions, seasonal migration and social protection.",
  },
  {
    id: "agrarian-change-book",
    title: "Agrarian Change in the Gangetic Plains",
    type: "Book",
    theme: "Agriculture",
    year: 2024,
    authors: "ADRI Research Collective",
    abstract:
      "Explores farm systems, land relations and rural markets across the middle Gangetic region.",
  },
  {
    id: "girl-child-education-brief",
    title: "Girl-Child Education and Human Development",
    type: "Policy Brief",
    theme: "Education",
    year: 2025,
    authors: "ADRI Research Team",
    abstract:
      "Policy options to close gender gaps in learning and school-to-work transitions.",
  },
  {
    id: "flood-resilience-working-paper",
    title: "Flood Resilience and Livelihood Security in North Bihar",
    type: "Research Paper",
    theme: "Climate & Environment",
    year: 2024,
    authors: "Dr. Ananya Singh, ADRI",
    abstract:
      "Links flood exposure with livelihood outcomes and evaluates community adaptation measures.",
  },
  {
    id: "municipal-finance-report",
    title: "Municipal Finance and Urban Governance",
    type: "Research Report",
    theme: "Governance",
    year: 2023,
    authors: "Dr. Meera Prasad, ADRI",
    abstract:
      "Reviews urban local-body finances and institutional capacity in Bihar's towns and cities.",
  },
  {
    id: "maternal-health-brief",
    title: "Maternal and Child Health: Access and Equity",
    type: "Policy Brief",
    theme: "Health Systems",
    year: 2024,
    authors: "Dr. Ravi Kumar, ADRI",
    abstract:
      "Evidence on access barriers and equity gaps in maternal and child health services.",
  },
  {
    id: "social-protection-monograph",
    title: "Social Protection and the Rural Poor",
    type: "Monograph",
    theme: "Livelihoods",
    year: 2023,
    authors: "Dr. Farhan Ali, ADRI",
    abstract:
      "Assesses the reach and effectiveness of social-protection programmes for vulnerable households.",
  },
  {
    id: "adri-quarterly-newsletter",
    title: "ADRI Quarterly Newsletter",
    type: "Newsletter",
    theme: "Governance",
    year: 2026,
    authors: "ADRI Communications",
    abstract:
      "Research highlights, events and institutional updates from across ADRI in one place.",
  },
];

export interface Project {
  id: string;
  title: string;
  theme: ResearchTheme;
  status: "Ongoing" | "Completed";
  period: string;
  summary: string;
  partner: string;
}

export const PROJECTS: Project[] = [
  {
    id: "climate-resilient-bihar",
    title: "Climate Resilient Bihar",
    theme: "Climate & Environment",
    status: "Ongoing",
    period: "2024–present",
    summary:
      "New evidence and adaptation pathways for communities facing a changing climate across flood-prone districts.",
    partner: "State Department of Environment & Climate Change",
  },
  {
    id: "clean-air-bihar",
    title: "Clean Air Bihar",
    theme: "Climate & Environment",
    status: "Ongoing",
    period: "2025–present",
    summary:
      "Evidence for healthier cities through policy research, public dialogue and practical recommendations.",
    partner: "International Growth Centre",
  },
  {
    id: "public-health-systems-study",
    title: "Public Health Systems Study",
    theme: "Health Systems",
    status: "Ongoing",
    period: "2023–present",
    summary:
      "Research on accessible, equitable and evidence-led public health systems and service delivery.",
    partner: "State Health Society",
  },
  {
    id: "livelihoods-panel-survey",
    title: "Bihar Livelihoods Panel Survey",
    theme: "Livelihoods",
    status: "Completed",
    period: "2021–2024",
    summary:
      "A longitudinal household survey tracking livelihood transitions and migration across districts.",
    partner: "Institute of Human Development",
  },
  {
    id: "local-governance-reform",
    title: "Local Governance Reform Initiative",
    theme: "Governance",
    status: "Ongoing",
    period: "2024–present",
    summary:
      "Institutional reform and grassroots accountability research with panchayati raj institutions.",
    partner: "State Panchayati Raj Department",
  },
  {
    id: "agrarian-markets-study",
    title: "Agrarian Markets and Rural Economy",
    theme: "Agriculture",
    status: "Completed",
    period: "2020–2023",
    summary:
      "Analysis of farm systems, rural markets and agrarian change in the Gangetic plains.",
    partner: "Indian Council of Social Science Research",
  },
];

export interface Collaborator {
  name: string;
  kind: string;
}

export const COLLABORATORS: Collaborator[] = [
  { name: "International Growth Centre (IGC)", kind: "Research partner" },
  { name: "Institute of Human Development", kind: "Academic partner" },
  { name: "Government of Bihar", kind: "State government" },
  { name: "Indian Council of Social Science Research", kind: "Funding & research" },
  { name: "UNICEF", kind: "Development partner" },
  { name: "Asian Development Bank", kind: "Multilateral partner" },
];

export function publicationsByType(type: PublicationType): Publication[] {
  return PUBLICATIONS.filter((p) => p.type === type);
}
