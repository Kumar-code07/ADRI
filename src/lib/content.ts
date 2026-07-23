/**
 * Site content model. All copy below is real ADRI content from the canonical
 * mockup where available, with clearly-marked sample content elsewhere for the
 * front-end mock phase. Structured so a CMS can replace it later without touching
 * components.
 */

/* ---------------------------------------------------------------- Navigation */

export interface NavChild {
  label: string;
  href: string;
  children?: NavChild[];
}
export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

// Slim secondary bar above the primary nav (Site Map §1).
export const SECONDARY_NAV = {
  left: [{ label: "Major Achievements", href: "/achievements" }],
  right: [
    { label: "JSS Patna", href: "/centres/jss-patna" },
    { label: "EIACP", href: "/centres/eiacp" },
  ],
};

// Primary navigation — seven top-level items (Site Map §2).
export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about#story" },
      {
        label: "Leadership",
        href: "/about/leadership",
        children: [
          { label: "Board of Directors", href: "/about/board-of-directors" },
          { label: "Committees", href: "/about#committees" },
        ],
      },
      { label: "What We Do", href: "/about/what-we-do" },
      { label: "Financial Information", href: "/about/financial-information" },
    ],
  },
  {
    label: "Knowledge Repository",
    href: "/knowledge-repository",
    children: [
      { label: "Publications", href: "/knowledge-repository/publications" },
      {
        label: "Research Papers",
        href: "/knowledge-repository/research-papers",
      },
      { label: "Reports", href: "/knowledge-repository/reports" },
      { label: "Policy Briefs", href: "/knowledge-repository/policy-briefs" },
      {
        label: "Knowledge Resources",
        href: "/knowledge-repository/knowledge-resources",
      },
      { label: "Gallery", href: "/gallery" },

      {
        label: "Archive",
        href: "/knowledge-repository/archive",
        children: [
          // {
          //   label: "ADRI Society",
          //   href: "/knowledge-repository/archive/society",
          // },
          {
            label: "Shaibal Gupta Memorial Lecture",
            href: "/knowledge-repository/archive/shaibal-gupta-memorial-lecture",
          },
        ],
      },
    ],
  },
  {
    label: "People",
    href: "/people",
    children: [
      { label: "Academic Staff", href: "/people?group=Academic+Staff" },
      {
        label: "Administrative Staff",
        href: "/people?group=Administrative+Staff",
      },
      { label: "Students", href: "/people?group=Students" },
      { label: "Alumni", href: "/people?group=Alumni" },
    ],
  },
  {
    label: "Training",
    href: "/training",
    children: [
      { label: "Training Programmes", href: "/training#programmes" },
      { label: "Internships", href: "/training#internships" },
      // { label: "Workshops & Short Courses", href: "/training#workshops" },
      { label: "Certificate", href: "/verify-certificate" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

/* -------------------------------------------------------------------- Footer */

export const FOOTER_COLUMNS = [
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about#story" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "What We Do", href: "/about/what-we-do" },
      { label: "Financial Information", href: "/about/financial-information" },
    ],
  },
  {
    title: "Knowledge Repository",
    links: [
      { label: "Publications", href: "/knowledge-repository/publications" },
      {
        label: "Research Papers",
        href: "/knowledge-repository/research-papers",
      },
      { label: "Reports", href: "/knowledge-repository/reports" },
      { label: "Policy Briefs", href: "/knowledge-repository/policy-briefs" },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        label: "Knowledge Resources",
        href: "/knowledge-repository/knowledge-resources",
      },
      { label: "Archive", href: "/knowledge-repository/archive" },
      { label: "Gallery", href: "/gallery" },
      { label: "Verify Certificate", href: "/verify-certificate" },
    ],
  },
];

export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: "facebook" as const,
  },
  { label: "X (Twitter)", href: "https://x.com/", icon: "twitter" as const },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: "linkedin" as const,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: "youtube" as const,
  },
];

export const CONTACT = {
  org: "Asian Development Research Institute",
  address:
    "BSIDC Colony, Off Boring Patliputra Road, Patna 800 013, Bihar, India",
  phone: "+91 612 257 1212",
  email: "info@adriindia.org",
  mapUrl:
    "https://maps.google.com/?q=Asian+Development+Research+Institute+Patna",
};

/* ---------------------------------------------------------------------- Hero */

export interface HeroSlide {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Silver Jubilee",
    title: "Celebrating 25 years of evidence-led research for Bihar",
    description:
      "A quarter-century connecting field evidence, policy research and public dialogue to support practical development action.",
    image: "/assets/old-site/hero-banner-3-silver-jubilee-podium.jpg",
    imageAlt: "ADRI Silver Jubilee address from the podium",
    ctaLabel: "Explore the journey",
    ctaHref: "/about#story",
  },
  {
    eyebrow: "Institutional Impact",
    title: "Research and policy engagement across all 38 districts of Bihar",
    description:
      "Statewide field presence spanning development, agriculture, climate, health and livelihoods.",
    image: "/assets/old-site/hero-banner-2-dignitary-visit.jpg",
    imageAlt: "Dignitary visit at an ADRI event",
    ctaLabel: "Explore our focus areas",
    ctaHref: "/#focus-areas",
  },
  {
    eyebrow: "Latest Research",
    title: "New evidence and adaptation pathways for a climate-resilient Bihar",
    description:
      "Grounded studies that turn field data into practical recommendations for communities and policymakers.",
    image: "/assets/old-site/hero-banner-1-igc-economic-survey.jpg",
    imageAlt: "ADRI economic survey presentation",
    ctaLabel: "Explore the repository",
    ctaHref: "/#knowledge-repository",
  },
  {
    eyebrow: "Conference",
    title: "Convening leading voices in development, governance and society",
    description:
      "Flagship institutional conversations that bring researchers, policymakers and institutions together.",
    image: "/assets/old-site/hero-banner-4-silver-jubilee-conference.jpg",
    imageAlt: "ADRI Silver Jubilee conference hall",
    ctaLabel: "View upcoming events",
    ctaHref: "/events",
  },
];

/* ----------------------------------------------------------- Announcements */

export const ANNOUNCEMENTS = [
  { label: "Internship Course: AI & Research Methods", href: "/events" },
  { label: "Research Associate Vacancy", href: "/contact#careers" },
  {
    label: "New Policy Brief Released",
    href: "/knowledge-repository/policy-briefs",
  },
];

/* ------------------------------------------------------ Impact dashboard */

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: "calendar" | "folder" | "map-pin" | "book" | "landmark";
}

export const IMPACT_STATS: Stat[] = [
  {
    value: 35,
    suffix: "+",
    label: "Years of Service",
    description:
      "Decades of evidence-led research and public policy engagement.",
    icon: "calendar",
  },
  {
    value: 500,
    suffix: "+",
    label: "Research Projects Completed",
    description:
      "Studies across development, agriculture, climate, health and livelihoods.",
    icon: "folder",
  },
  // {
  //   value: 38,
  //   suffix: "",
  //   label: "Districts Covered",
  //   description:
  //     "Field presence and research coverage across all districts of Bihar.",
  //   icon: "map-pin",
  // },
  {
    value: 1000,
    suffix: "+",
    label: "Publications Released",
    description:
      "Reports, books, policy briefs, working papers and research publications.",
    icon: "book",
  },
  {
    value: 100,
    suffix: "+",
    label: "Policy Contributions",
    description:
      "Supporting evidence-based policymaking and institutional dialogue.",
    icon: "landmark",
  },
];

/* ---------------------------------------------------------------- Spotlight */

export interface SpotlightItem {
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
}

export const SPOTLIGHT: SpotlightItem[] = [
  {
    title: "Institutional Dialogue with Bihar Government",
    description:
      "Evidence for policy: MoU signing and dialogue with state institutions.",
    cta: "Read publication",
    href: "/knowledge-repository/publications",
    image: "/assets/old-site/event-bihar-govt-mou-signing.jpg",
  },
  {
    title: "Recognition from the President of India",
    description:
      "ADRI's contribution to development research honoured at the national level.",
    cta: "Explore research",
    href: "/about#story",
    image: "/assets/old-site/event-president-kovind-award.jpg",
  },
  {
    title: "Climate Resilient Villages",
    description:
      "Field-based learning on adaptation, resilience and community-centred planning.",
    cta: "View focus area",
    href: "/#focus-areas",
    image: "/assets/old-site/event-climate-actions.jpg",
  },
  {
    title: "Public Health Systems",
    description:
      "Research insights on accessible, equitable and evidence-led public health.",
    cta: "View events",
    href: "/#focus-areas",
    image: "/assets/old-site/event-healthcare-education-workshop.jpg",
  },
  {
    title: "International Research Collaboration",
    description:
      "Partnerships with institutions, government and civil society for development research.",
    cta: "See partners",
    href: "/#sponsors",
    image: "/assets/old-site/event-iset-mou-roundtable-2018.jpg",
  },
  {
    title: "Knowledge Resources",
    description:
      "Reports, policy briefs, books and research papers from ADRI's research centres.",
    cta: "Visit library",
    href: "/knowledge-repository/knowledge-resources",
    image: "/assets/old-site/event-eiacp-medicinal-plants-book.jpg",
  },
];

/* ------------------------------------------------------------------ Gallery */

export interface GalleryItem {
  title: string;
  meta: string;
  category: "Research" | "Fieldwork" | "Events" | "Community";
  image: string;
}

export const GALLERY: GalleryItem[] = [
  {
    title: "Institutional Dialogue with Bihar Government",
    meta: "Patna · 2026",
    category: "Events",
    image: "/assets/old-site/event-bihar-govt-mou-signing.jpg",
  },
  {
    title: "World Nature Conservation Day Seminar",
    meta: "Patna · 2025",
    category: "Research",
    image: "/assets/old-site/event-world-nature-conservation-seminar.jpg",
  },
  {
    title: "Urban Development & Waste Management",
    meta: "Patna",
    category: "Fieldwork",
    image: "/assets/old-site/event-urban-development-waste-workshop.jpg",
  },
  {
    title: "Media & Cinema Talk",
    meta: "ADRI · 2026",
    category: "Events",
    image: "/assets/old-site/event-bhojpuri-cinema-talk.jpg",
  },
  {
    title: "Climate Actions: For Our Future",
    meta: "Patna · 2026",
    category: "Community",
    image: "/assets/old-site/event-climate-actions.jpg",
  },
  {
    title: "Save Water Drive",
    meta: "Bihar · 2026",
    category: "Community",
    image: "/assets/old-site/event-save-water-drive.jpg",
  },
];

/* ------------------------------------------------------------------- People */

export type PeopleGroup =
  | "Academic Staff"
  | "Administrative Staff"
  | "Students"
  | "Alumni";

export const PEOPLE_GROUPS: PeopleGroup[] = [
  "Academic Staff",
  "Administrative Staff",
  "Students",
  "Alumni",
];

export interface Person {
  id: string;
  name: string;
  role: string;
  area: string;
  bio: string;
  email: string;
  group: PeopleGroup;
}

export const PEOPLE: Person[] = [
  {
    id: "ravi-kumar",
    name: "Dr. Ravi Kumar",
    role: "Research Lead",
    area: "Health Systems",
    bio: "Public health systems, service delivery, equity and health policy evaluation.",
    email: "profile@adriindia.org",
    group: "Academic Staff",
  },
  {
    id: "ananya-singh",
    name: "Dr. Ananya Singh",
    role: "Senior Fellow",
    area: "Climate & Environment",
    bio: "Climate adaptation, environmental economics and resilience planning for rural Bihar.",
    email: "profile@adriindia.org",
    group: "Academic Staff",
  },
  {
    id: "meera-prasad",
    name: "Dr. Meera Prasad",
    role: "Fellow",
    area: "Governance",
    bio: "Institutional reform, local governance and grassroots accountability research.",
    email: "profile@adriindia.org",
    group: "Academic Staff",
  },
  {
    id: "farhan-ali",
    name: "Dr. Farhan Ali",
    role: "Research Associate",
    area: "Livelihoods",
    bio: "Rural livelihoods, social protection and labour migration across the state.",
    email: "profile@adriindia.org",
    group: "Academic Staff",
  },
  {
    id: "sunita-lall",
    name: "Sunita Lall",
    role: "Administrative Officer",
    area: "Operations",
    bio: "Institutional operations, HR and coordination across ADRI's research centres.",
    email: "profile@adriindia.org",
    group: "Administrative Staff",
  },
  {
    id: "arun-mishra",
    name: "Arun Mishra",
    role: "Finance & Accounts",
    area: "Finance",
    bio: "Financial management, grants administration and statutory compliance.",
    email: "profile@adriindia.org",
    group: "Administrative Staff",
  },
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    role: "Research Intern",
    area: "Health Systems",
    bio: "Doctoral researcher supporting public-health field studies and data analysis.",
    email: "profile@adriindia.org",
    group: "Students",
  },
  {
    id: "rahul-verma",
    name: "Rahul Verma",
    role: "Research Intern",
    area: "Climate & Environment",
    bio: "Master's researcher contributing to climate-resilience field programmes.",
    email: "profile@adriindia.org",
    group: "Students",
  },
  {
    id: "aisha-khan",
    name: "Aisha Khan",
    role: "Former Fellow",
    area: "Governance",
    bio: "ADRI alumna now working in public policy and municipal finance.",
    email: "profile@adriindia.org",
    group: "Alumni",
  },
  {
    id: "vikram-das",
    name: "Vikram Das",
    role: "Former Research Associate",
    area: "Livelihoods",
    bio: "ADRI alumnus working on rural development and social-protection programmes.",
    email: "profile@adriindia.org",
    group: "Alumni",
  },
];

/* --------------------------------------------------------- About (teaser) */

/* ----------------------------------------------------------------- Training */

export interface TrainingProgramme {
  id: "programmes" | "internships" | "workshops";
  eyebrow: string;
  title: string;
  description: string;
  icon: "graduation" | "briefcase" | "presentation";
  items: string[];
}

export const TRAINING: TrainingProgramme[] = [
  {
    id: "programmes",
    eyebrow: "Training Programmes",
    title: "Structured training in research & policy",
    description:
      "Multi-week programmes that build research, data and policy-analysis skills for students, early-career researchers and practitioners.",
    icon: "graduation",
    items: [
      "AI & Research Methods for Public Health, Environment and Policy",
      "Quantitative Methods & Survey Design",
      "Policy Analysis & Evidence Communication",
    ],
  },
  {
    id: "internships",
    eyebrow: "Internships",
    title: "Research internships at ADRI",
    description:
      "Hands-on internships across ADRI's research centres, working alongside researchers on live field studies and analysis. Completed interns receive a verifiable certificate.",
    icon: "briefcase",
    items: [
      "Summer & semester research internships",
      "Mentorship from ADRI faculty",
      "Downloadable, verifiable completion certificate",
    ],
  },
  {
    id: "workshops",
    eyebrow: "Workshops & Short Courses",
    title: "Workshops & short courses",
    description:
      "Focused workshops and short courses on tools, methods and thematic topics — held at ADRI Patna and online.",
    icon: "presentation",
    items: [
      "Data tools & statistical software",
      "Thematic workshops on climate, health and governance",
      "Capacity-building for partner institutions",
    ],
  },
];

export const ABOUT_TEASER = {
  eyebrow: "About ADRI",
  title: "Evidence-led research for inclusive development",
  paragraphs: [
    "Asian Development Research Institute (ADRI) is a Patna-based research institution working on public policy, development, climate, health, livelihoods and institutional transformation.",
    "ADRI connects field evidence, policy research and public dialogue to support practical development action across Bihar and beyond.",
  ],
  ctaLabel: "Know more",
  ctaHref: "/about",
};

/* -------------------------------------------------------- About (full page) */

export const ABOUT_STORY = {
  paragraphs: [
    "Asian Development Research Institute (ADRI) is a Patna-based research institution advancing evidence-led policy and practice. For over three decades, ADRI has connected rigorous field research with public dialogue to support practical development action across Bihar and beyond.",
    "ADRI's work spans public policy, development, climate, health, livelihoods and institutional transformation. The institute is recognised for combining academic rigour with a deep, district-level understanding of the state it serves.",
    "Across all 38 districts of Bihar, ADRI's researchers gather evidence, engage communities and convene policymakers — turning data into recommendations that governments and institutions can act on.",
  ],
  milestones: [
    { year: "1991", label: "ADRI established in Patna" },
    { year: "2001", label: "Research programme expands across Bihar" },
    { year: "2016", label: "Silver Jubilee — 25 years of research" },
    { year: "2026", label: "Statewide presence across all 38 districts" },
  ],
  values: [
    {
      title: "Evidence first",
      description:
        "Every recommendation rests on rigorous, verifiable field research.",
    },
    {
      title: "Rooted locally",
      description:
        "Deep, district-level understanding of the communities we serve.",
    },
    {
      title: "Public dialogue",
      description:
        "Convening researchers, policymakers and citizens around shared problems.",
    },
    {
      title: "Inclusive development",
      description:
        "Work oriented toward equity, resilience and sustainability.",
    },
  ],
};

export interface Leader {
  name: string;
  role: string;
  bio: string;
}

export const LEADERSHIP: Leader[] = [
  {
    name: "Chairperson",
    role: "Chair, Board of Directors",
    bio: "Provides strategic direction and institutional stewardship for ADRI's research mission.",
  },
  {
    name: "Director",
    role: "Director, ADRI",
    bio: "Leads ADRI's research programme, partnerships and institutional development.",
  },
  {
    name: "Member Secretary",
    role: "Member Secretary",
    bio: "Oversees governance, operations and coordination across ADRI's research centres.",
  },
];

/* ------------------------------------------------ About Us — sub-page content */
/*
 * Content below mirrors ADRI's current website (adriindia.org) as a faithful
 * starting point; names, office-bearers and documents should be confirmed
 * against ADRI's authoritative records before launch.
 */

// Shared sub-navigation for the About section (sidebar on sub-pages).
export const ABOUT_SUBNAV: NavChild[] = [
  { label: "Overview", href: "/about" },
  { label: "Leadership", href: "/about/leadership" },
  { label: "Board of Directors", href: "/about/board-of-directors" },
  { label: "Committees", href: "/about#committees" },
  { label: "What We Do", href: "/about/what-we-do" },
  { label: "Financial Information", href: "/about/financial-information" },
];

/* ---------------------------------------------------- About — What We Do */

export interface ServiceCategory {
  title: string;
  description: string;
  icon: "flask" | "scale" | "cpu" | "graduation";
}

export const WHAT_WE_DO: ServiceCategory[] = [
  {
    title: "Research & Evidence Generation",
    description:
      "Rigorous field research, surveys and evaluations that turn primary data into actionable evidence across development, health, climate and livelihoods.",
    icon: "flask",
  },
  {
    title: "Policy Advisory & Institutional Strengthening",
    description:
      "Working with governments and institutions to translate evidence into policy, strengthen public systems and build institutional capacity.",
    icon: "scale",
  },
  {
    title: "AI & Data Solutions",
    description:
      "Applying data science, analytics and AI methods to development problems — from survey tooling to decision-support and impact measurement.",
    icon: "cpu",
  },
  {
    title: "Capacity Building & Learning",
    description:
      "Training, internships and learning programmes that build research and analytical capacity among students, researchers and practitioners.",
    icon: "graduation",
  },
];

export const ADRI_SOCIETY = {
  intro: [
    "The Asian Development Research Institute (ADRI) was established and registered as a Society in 1991 by a group of social scientists. It is a non-profit civil society organisation dedicated to social science research, founded to emphasise research dimensions its founders felt were underexplored by existing institutions.",
    "From its early-1990s beginnings, ADRI has grown to bring together professionals across economics, sociology, history, statistics, environment, education, public administration, management and information science.",
  ],
  objectives: [
    "Conduct scholarly research with practical application to development at the individual, group and community levels.",
    "Expand the research database and its use by engaging diverse stakeholders.",
    "Present research findings in accessible, practical formats.",
    "Place people at the centre of social science research, with full recognition of their dignity.",
  ],
  officeBearers: [
    { name: "Shri Dilip Sinha", role: "Chairman" },
    { name: "Dr. Ashmita Gupta", role: "Member-Secretary" },
    { name: "Dr. Sunita Lalla", role: "Treasurer" },
  ],
};

export interface BoardMember {
  name: string;
  role: string;
}

export const BOARD_OF_DIRECTORS = {
  intro:
    "ADRI's Board of Directors provides governance, strategic oversight and institutional accountability for the Society and its research centres.",
  members: [
    { name: "Shri Dilip Sinha", role: "Chairman" },
    { name: "Dr. Sunita Lall", role: "Treasurer, ADRI Society, Patna" },
    { name: "Dr. Ashmita Gupta", role: "Member-Secretary, ADRI" },
    { name: "Shri Niraj Prakash", role: "Member" },
    { name: "Dr. Govinda Bhattacharjee", role: "Member" },
    { name: "Prof. Saket Saurabh", role: "Member" },
    { name: "Dr. Sanjay Shrivastava", role: "Member" },
  ] as BoardMember[],
};

export interface MemorialLecture {
  number: string;
  year: string;
  date: string;
  speaker: string;
  affiliation: string;
}

export const MEMORIAL_LECTURE = {
  intro:
    "The Shaibal Gupta Memorial Lecture is ADRI's flagship annual lecture, instituted in memory of Dr. Shaibal Gupta, the institute's founder Member Secretary. It is held each year on 21 June.",
  bio: "Dr. Shaibal Gupta (1953–2022) was an eminent economist and a leading commentator on Bihar's political economy and regional development. As ADRI's founder Member Secretary, he shaped the institute's identity as an independent, evidence-led research organisation. The memorial lecture invites distinguished scholars to reflect on development, governance and society — themes at the heart of his life's work.",
  legacyEvent: {
    title: "Sharing Life and Legacy of Shaibal Gupta",
    date: "6 February 2021",
  },
  lectures: [
    {
      number: "Third",
      year: "2023",
      date: "21 June 2023",
      speaker: "Prof. Pratap Bhanu Mehta",
      affiliation:
        "Laurence S. Rockefeller Visiting Professor, Princeton University; Senior Fellow, Centre for Policy Research, New Delhi",
    },
    {
      number: "Second",
      year: "2022",
      date: "21 June 2022",
      speaker: "Prof. Kaushik Basu",
      affiliation:
        "Carl Marks Professor of International Studies, Cornell University, USA",
    },
    {
      number: "First",
      year: "2021",
      date: "21 June 2021",
      speaker: "Prof. Abhijit Vinayak Banerjee",
      affiliation:
        "Nobel Laureate; Ford Foundation International Professor of Economics, MIT",
    },
  ] as MemorialLecture[],
};

export interface FinancialGroup {
  title: string;
  note: string;
  items: string[];
}

export const FINANCIAL_INFORMATION = {
  intro:
    "In keeping with its commitment to transparency, ADRI publishes its audited accounts and statutory disclosures. ADRI's research is supported by grants from partners including the Bill & Melinda Gates Foundation, the International Growth Centre, the Government of Bihar and the Government of India, among other local and international organisations.",
  groups: [
    {
      title: "Annual Audit Reports",
      note: "Audited accounts and activity reports",
      items: [
        "2024–25",
        "2023–24",
        "2022–23",
        "2021–22",
        "2020–21",
        "2019–20",
        "2018–19",
        "2017–18",
      ],
    },
    {
      title: "FCRA Audited Accounts",
      note: "Foreign Contribution (Regulation) Act statements",
      items: [
        "2024–25",
        "2023–24",
        "2022–23",
        "2021–22",
        "2020–21",
        "2019–20",
        "2018–19",
        "2017–18",
      ],
    },
    {
      title: "FCRA Quarterly Receipts",
      note: "Quarterly foreign-contribution receipts",
      items: [
        "Jul–Sep 2022",
        "Apr–Jun 2022",
        "Jan–Mar 2022",
        "FY 2021 quarters",
        "FY 2020 quarters",
        "2016–2019 archive",
      ],
    },
  ] as FinancialGroup[],
};

/* --------------------------------------------------------- Centres (detail) */

export interface CentreDetail {
  id: string;
  code: string;
  name: string;
  fullName: string;
  description: string;
}

// Only JSS Patna and EIACP are surfaced in the new IA (secondary-bar links).
export const CENTRES_DETAIL: CentreDetail[] = [
  {
    id: "jss-patna",
    code: "JSS",
    name: "JSS Patna",
    fullName: "Jan Shikshan Sansthan, Patna",
    description:
      "Skill development, vocational training and adult education for underserved communities across Bihar.",
  },
  {
    id: "eiacp",
    code: "EIACP",
    name: "EIACP",
    fullName:
      "Environmental Information, Awareness, Capacity Building & Livelihood Programme",
    description:
      "Environmental information, public awareness, capacity-building and livelihood initiatives on environment and climate.",
  },
];

export const CENTRES_BY_ID: Record<string, CentreDetail> = Object.fromEntries(
  CENTRES_DETAIL.map((c) => [c.id, c]),
);
