// District engagement content. Placeholder programme/focus data (clearly sample content)
// keyed by the normalized district ids from the Census 2011 shapefile.
export interface DistrictInfo {
  id: string;
  name: string;
  description: string;
  focusAreas: string[];
  programmes: string[];
}
export const DISTRICTS: DistrictInfo[] = [
  {
    "id": "araria",
    "name": "Araria",
    "description": "Placeholder district profile for ADRI's research and field engagement in Araria.",
    "focusAreas": [
      "Community development",
      "Livelihood research",
      "Public service access"
    ],
    "programmes": [
      "District field studies",
      "Policy documentation",
      "Community consultations"
    ]
  },
  {
    "id": "arwal",
    "name": "Arwal",
    "description": "Placeholder district profile for research, policy engagement and development studies in Arwal.",
    "focusAreas": [
      "Governance",
      "Rural livelihoods",
      "Social development"
    ],
    "programmes": [
      "District evidence programme",
      "Field research",
      "Policy briefs"
    ]
  },
  {
    "id": "aurangabad",
    "name": "Aurangabad",
    "description": "Placeholder district profile for ADRI's development research activities in Aurangabad.",
    "focusAreas": [
      "Agriculture",
      "Livelihoods",
      "Institutional studies"
    ],
    "programmes": [
      "Field studies",
      "Research reports",
      "Stakeholder engagement"
    ]
  },
  {
    "id": "banka",
    "name": "Banka",
    "description": "Placeholder district profile for field research and development engagement in Banka.",
    "focusAreas": [
      "Rural development",
      "Livelihood transitions",
      "Community institutions"
    ],
    "programmes": [
      "Development studies",
      "District research",
      "Knowledge documentation"
    ]
  },
  {
    "id": "begusarai",
    "name": "Begusarai",
    "description": "Placeholder district profile for public policy and socio-economic research in Begusarai.",
    "focusAreas": [
      "Urban-rural transition",
      "Environment",
      "Public policy"
    ],
    "programmes": [
      "Policy research",
      "Field assessments",
      "Data collection"
    ]
  },
  {
    "id": "bhagalpur",
    "name": "Bhagalpur",
    "description": "Placeholder district profile for environment, livelihoods and social development research in Bhagalpur.",
    "focusAreas": [
      "River systems",
      "Climate resilience",
      "Livelihoods"
    ],
    "programmes": [
      "Climate studies",
      "Community engagement",
      "Research dissemination"
    ]
  },
  {
    "id": "bhojpur",
    "name": "Bhojpur",
    "description": "Placeholder district profile for governance and development research in Bhojpur.",
    "focusAreas": [
      "Governance",
      "Education",
      "Rural livelihoods"
    ],
    "programmes": [
      "Policy dialogues",
      "Field studies",
      "Institutional engagement"
    ]
  },
  {
    "id": "buxar",
    "name": "Buxar",
    "description": "Placeholder district profile for ADRI's district-level research and policy engagement in Buxar.",
    "focusAreas": [
      "Agriculture",
      "Public policy",
      "Livelihoods"
    ],
    "programmes": [
      "District studies",
      "Research documentation",
      "Public consultations"
    ]
  },
  {
    "id": "darbhanga",
    "name": "Darbhanga",
    "description": "Placeholder district profile for health, education and policy research in Darbhanga.",
    "focusAreas": [
      "Health systems",
      "Education",
      "Social policy"
    ],
    "programmes": [
      "Health research",
      "Field engagement",
      "Policy workshops"
    ]
  },
  {
    "id": "east-champaran",
    "name": "East Champaran",
    "description": "Placeholder district profile for field studies and policy engagement in East Champaran.",
    "focusAreas": [
      "Agriculture",
      "Migration",
      "Rural livelihoods"
    ],
    "programmes": [
      "District evidence studies",
      "Community surveys",
      "Research reports"
    ]
  },
  {
    "id": "gaya",
    "name": "Gaya",
    "description": "Placeholder district profile for livelihoods, agriculture and development research in Gaya.",
    "focusAreas": [
      "Rural livelihoods",
      "Agriculture",
      "Social protection"
    ],
    "programmes": [
      "Field research",
      "Programme evaluation",
      "District consultations"
    ]
  },
  {
    "id": "gopalganj",
    "name": "Gopalganj",
    "description": "Placeholder district profile for public policy and district-level development research in Gopalganj.",
    "focusAreas": [
      "Migration",
      "Livelihoods",
      "Governance"
    ],
    "programmes": [
      "District research",
      "Policy notes",
      "Community studies"
    ]
  },
  {
    "id": "jamui",
    "name": "Jamui",
    "description": "Placeholder district profile for social development and livelihoods research in Jamui.",
    "focusAreas": [
      "Livelihoods",
      "Community institutions",
      "Development programmes"
    ],
    "programmes": [
      "Fieldwork",
      "Research documentation",
      "Stakeholder engagement"
    ]
  },
  {
    "id": "jehanabad",
    "name": "Jehanabad",
    "description": "Placeholder district profile for policy engagement and social research in Jehanabad.",
    "focusAreas": [
      "Governance",
      "Public services",
      "Rural development"
    ],
    "programmes": [
      "District studies",
      "Policy engagement",
      "Field research"
    ]
  },
  {
    "id": "kaimur",
    "name": "Kaimur",
    "description": "Placeholder district profile for agriculture, livelihoods and environment research in Kaimur.",
    "focusAreas": [
      "Agriculture",
      "Environment",
      "Livelihoods"
    ],
    "programmes": [
      "Field research",
      "Development studies",
      "Policy documentation"
    ]
  },
  {
    "id": "katihar",
    "name": "Katihar",
    "description": "Placeholder district profile for community engagement and development evidence in Katihar.",
    "focusAreas": [
      "Community development",
      "Health",
      "Public services"
    ],
    "programmes": [
      "District surveys",
      "Field studies",
      "Policy briefs"
    ]
  },
  {
    "id": "khagaria",
    "name": "Khagaria",
    "description": "Placeholder district profile for livelihoods and climate vulnerability studies in Khagaria.",
    "focusAreas": [
      "Flood resilience",
      "Livelihoods",
      "Community research"
    ],
    "programmes": [
      "Climate field studies",
      "District evidence",
      "Research outputs"
    ]
  },
  {
    "id": "kishanganj",
    "name": "Kishanganj",
    "description": "Placeholder district profile for public health and social development research in Kishanganj.",
    "focusAreas": [
      "Health systems",
      "Education",
      "Community development"
    ],
    "programmes": [
      "Field engagement",
      "District studies",
      "Policy notes"
    ]
  },
  {
    "id": "lakhisarai",
    "name": "Lakhisarai",
    "description": "Placeholder district profile for governance and development research in Lakhisarai.",
    "focusAreas": [
      "Governance",
      "Livelihoods",
      "Policy implementation"
    ],
    "programmes": [
      "Research studies",
      "Fieldwork",
      "District engagement"
    ]
  },
  {
    "id": "madhepura",
    "name": "Madhepura",
    "description": "Placeholder district profile for social development and livelihood research in Madhepura.",
    "focusAreas": [
      "Livelihoods",
      "Health",
      "Social protection"
    ],
    "programmes": [
      "Field research",
      "Community studies",
      "Policy dissemination"
    ]
  },
  {
    "id": "madhubani",
    "name": "Madhubani",
    "description": "Placeholder district profile for community, culture and development research in Madhubani.",
    "focusAreas": [
      "Community institutions",
      "Livelihoods",
      "Education"
    ],
    "programmes": [
      "District documentation",
      "Field studies",
      "Research reports"
    ]
  },
  {
    "id": "munger",
    "name": "Munger",
    "description": "Placeholder district profile for policy research and institutional engagement in Munger.",
    "focusAreas": [
      "Governance",
      "Environment",
      "Livelihoods"
    ],
    "programmes": [
      "Policy studies",
      "District research",
      "Stakeholder consultations"
    ]
  },
  {
    "id": "muzaffarpur",
    "name": "Muzaffarpur",
    "description": "Placeholder district profile for public health, community studies and training work in Muzaffarpur.",
    "focusAreas": [
      "Public health",
      "Community research",
      "Training"
    ],
    "programmes": [
      "Health systems research",
      "Field studies",
      "Capacity-building programmes"
    ]
  },
  {
    "id": "nalanda",
    "name": "Nalanda",
    "description": "Placeholder district profile for education, public policy and development research in Nalanda.",
    "focusAreas": [
      "Education",
      "Governance",
      "Development programmes"
    ],
    "programmes": [
      "District research",
      "Policy engagement",
      "Field assessments"
    ]
  },
  {
    "id": "nawada",
    "name": "Nawada",
    "description": "Placeholder district profile for agriculture, livelihoods and social development research in Nawada.",
    "focusAreas": [
      "Agriculture",
      "Livelihoods",
      "Social policy"
    ],
    "programmes": [
      "Field studies",
      "Research documentation",
      "Policy briefs"
    ]
  },
  {
    "id": "patna",
    "name": "Patna",
    "description": "ADRI's central institutional base for research, public dialogue, policy engagement and knowledge dissemination.",
    "focusAreas": [
      "Governance",
      "Policy dialogue",
      "Institutional research"
    ],
    "programmes": [
      "Policy seminars",
      "Research coordination",
      "Public lectures"
    ]
  },
  {
    "id": "purnia",
    "name": "Purnia",
    "description": "Placeholder district profile for field engagement and development evidence in Purnia.",
    "focusAreas": [
      "Community research",
      "Development evidence",
      "Public services"
    ],
    "programmes": [
      "District studies",
      "Community engagement",
      "Policy notes"
    ]
  },
  {
    "id": "rohtas",
    "name": "Rohtas",
    "description": "Placeholder district profile for agriculture, livelihoods and development programmes in Rohtas.",
    "focusAreas": [
      "Agriculture",
      "Rural livelihoods",
      "Environment"
    ],
    "programmes": [
      "Field studies",
      "District research",
      "Policy documentation"
    ]
  },
  {
    "id": "saharsa",
    "name": "Saharsa",
    "description": "Placeholder district profile for flood resilience, public services and social development research in Saharsa.",
    "focusAreas": [
      "Flood resilience",
      "Health",
      "Social protection"
    ],
    "programmes": [
      "Climate vulnerability studies",
      "Field research",
      "Community consultations"
    ]
  },
  {
    "id": "samastipur",
    "name": "Samastipur",
    "description": "Placeholder district profile for livelihoods, agriculture and development research in Samastipur.",
    "focusAreas": [
      "Agriculture",
      "Livelihoods",
      "Public services"
    ],
    "programmes": [
      "District studies",
      "Research reports",
      "Policy engagement"
    ]
  },
  {
    "id": "saran",
    "name": "Saran",
    "description": "Placeholder district profile for governance, migration and development research in Saran.",
    "focusAreas": [
      "Governance",
      "Migration",
      "Livelihoods"
    ],
    "programmes": [
      "Field studies",
      "Policy notes",
      "District consultations"
    ]
  },
  {
    "id": "sheikhpura",
    "name": "Sheikhpura",
    "description": "Placeholder district profile for district-level policy and social research in Sheikhpura.",
    "focusAreas": [
      "Governance",
      "Public services",
      "Rural development"
    ],
    "programmes": [
      "District research",
      "Field engagement",
      "Policy documentation"
    ]
  },
  {
    "id": "sheohar",
    "name": "Sheohar",
    "description": "Placeholder district profile for community development and public policy engagement in Sheohar.",
    "focusAreas": [
      "Community development",
      "Health",
      "Education"
    ],
    "programmes": [
      "Field studies",
      "Policy briefs",
      "Community consultations"
    ]
  },
  {
    "id": "sitamarhi",
    "name": "Sitamarhi",
    "description": "Placeholder district profile for development research and policy engagement in Sitamarhi.",
    "focusAreas": [
      "Livelihoods",
      "Migration",
      "Public services"
    ],
    "programmes": [
      "District studies",
      "Research reports",
      "Field engagement"
    ]
  },
  {
    "id": "siwan",
    "name": "Siwan",
    "description": "Placeholder district profile for public policy, livelihoods and community research in Siwan.",
    "focusAreas": [
      "Migration",
      "Livelihoods",
      "Governance"
    ],
    "programmes": [
      "Policy notes",
      "Field research",
      "District studies"
    ]
  },
  {
    "id": "supaul",
    "name": "Supaul",
    "description": "Placeholder district profile for flood resilience and social development research in Supaul.",
    "focusAreas": [
      "Flood resilience",
      "Livelihoods",
      "Public services"
    ],
    "programmes": [
      "Climate studies",
      "Community research",
      "District engagement"
    ]
  },
  {
    "id": "vaishali",
    "name": "Vaishali",
    "description": "Placeholder district profile for governance, social development and policy studies in Vaishali.",
    "focusAreas": [
      "Governance",
      "Social policy",
      "Livelihoods"
    ],
    "programmes": [
      "District field studies",
      "Policy engagement",
      "Research documentation"
    ]
  },
  {
    "id": "west-champaran",
    "name": "West Champaran",
    "description": "Placeholder district profile for agriculture, livelihoods and development research in West Champaran.",
    "focusAreas": [
      "Agriculture",
      "Livelihoods",
      "Community institutions"
    ],
    "programmes": [
      "Field studies",
      "Policy documentation",
      "District consultations"
    ]
  }
];

export const DISTRICTS_BY_ID: Record<string, DistrictInfo> = Object.fromEntries(
  DISTRICTS.map((dd) => [dd.id, dd])
);
