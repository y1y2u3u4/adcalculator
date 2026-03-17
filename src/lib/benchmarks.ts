export interface PlatformBenchmark {
  platform: string;
  avgCPM: number;
  cpmRange: string;
  avgCPC: string;
  notes: string;
}

export const platformBenchmarks: PlatformBenchmark[] = [
  {
    platform: "Google Display",
    avgCPM: 3.5,
    cpmRange: "$2 – $5",
    avgCPC: "$0.50 – $2.00",
    notes: "Lowest CPM; great for brand awareness campaigns",
  },
  {
    platform: "Google Search",
    avgCPM: 11.12,
    cpmRange: "$8 – $15",
    avgCPC: "$1.00 – $5.00",
    notes: "Higher CPM but stronger purchase intent",
  },
  {
    platform: "Meta (Facebook)",
    avgCPM: 6.59,
    cpmRange: "$5 – $9",
    avgCPC: "$0.50 – $3.50",
    notes: "Most popular platform; varies by audience targeting",
  },
  {
    platform: "Instagram",
    avgCPM: 9.46,
    cpmRange: "$7 – $12",
    avgCPC: "$0.70 – $4.00",
    notes: "Premium visual placements; higher for Stories vs Feed",
  },
  {
    platform: "TikTok",
    avgCPM: 7.0,
    cpmRange: "$6 – $8",
    avgCPC: "$0.50 – $2.00",
    notes: "Growing platform; lower CPM for younger demographics",
  },
  {
    platform: "LinkedIn",
    avgCPM: 33.0,
    cpmRange: "$30 – $100",
    avgCPC: "$5.00 – $12.00",
    notes: "Highest CPM; justified by B2B targeting and lead quality",
  },
  {
    platform: "Snapchat",
    avgCPM: 9.5,
    cpmRange: "$7 – $13",
    avgCPC: "$1.00 – $3.00",
    notes: "Competitive CPM; strong for Gen Z reach",
  },
  {
    platform: "Pinterest",
    avgCPM: 30.0,
    cpmRange: "$20 – $40",
    avgCPC: "$0.10 – $1.50",
    notes: "High CPM but strong purchase intent; great for e-commerce",
  },
];

export interface IndustryBenchmark {
  industry: string;
  avgCPM: string;
  avgCPC: string;
  avgROAS: string;
}

export const industryBenchmarks: IndustryBenchmark[] = [
  { industry: "E-commerce", avgCPM: "$6 – $12", avgCPC: "$1.00 – $3.00", avgROAS: "4:1" },
  { industry: "SaaS / Technology", avgCPM: "$10 – $20", avgCPC: "$3.00 – $8.00", avgROAS: "5:1" },
  { industry: "Finance & Insurance", avgCPM: "$15 – $30", avgCPC: "$5.00 – $15.00", avgROAS: "6:1" },
  { industry: "Healthcare", avgCPM: "$8 – $15", avgCPC: "$2.00 – $6.00", avgROAS: "3:1" },
  { industry: "Education", avgCPM: "$5 – $10", avgCPC: "$1.50 – $4.00", avgROAS: "4:1" },
  { industry: "Travel & Hospitality", avgCPM: "$6 – $12", avgCPC: "$0.80 – $3.00", avgROAS: "5:1" },
  { industry: "Real Estate", avgCPM: "$10 – $25", avgCPC: "$2.00 – $8.00", avgROAS: "3:1" },
  { industry: "Retail", avgCPM: "$5 – $10", avgCPC: "$0.50 – $3.00", avgROAS: "4:1" },
];
