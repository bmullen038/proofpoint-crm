// ============================================================
// Proofpoint VC CRM — Mock Data
// ============================================================

// ---------- Types ----------

export type InvestorStatus = "Active" | "Prospective" | "Inactive";
export type InvestorType = "Individual" | "Family Office" | "Institutional" | "Endowment" | "Pension Fund" | "Fund of Funds";

export interface Investor {
  id: string;
  name: string;
  type: InvestorType;
  status: InvestorStatus;
  email: string;
  phone: string;
  committedCapital: number;
  calledCapital: number;
  distributedCapital: number;
  fundIds: string[];
  contactIds: string[];
  notes: string;
  joinDate: string;
  location: string;
}

export type DealStage = "Sourcing" | "Screening" | "Due Diligence" | "Term Sheet" | "Closed" | "Passed";

export interface Deal {
  id: string;
  companyName: string;
  sector: string;
  stage: DealStage;
  leadPartner: string;
  askAmount: number;
  valuation: number;
  source: string;
  dateAdded: string;
  lastActivity: string;
  notes: string;
  contactIds: string[];
}

export type InvestmentStatus = "Active" | "Exited" | "Written Off";

export interface Investment {
  id: string;
  companyName: string;
  sector: string;
  status: InvestmentStatus;
  fundId: string;
  initialInvestment: number;
  totalInvested: number;
  currentValuation: number;
  ownership: number;
  investmentDate: string;
  stage: string;
  leadPartner: string;
  boardSeat: boolean;
  website: string;
  contactIds: string[];
  notes: string;
  rounds: { date: string; amount: number; round: string }[];
}

export interface Fund {
  id: string;
  name: string;
  vintage: number;
  targetSize: number;
  totalCommitted: number;
  totalCalled: number;
  totalDistributed: number;
  nav: number;
  irr: number;
  tvpi: number;
  dpi: number;
  status: "Fundraising" | "Investing" | "Harvesting" | "Closed";
  investmentIds: string[];
  investorIds: string[];
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  type: "Founder" | "LP" | "Co-Investor" | "Advisor" | "Board Member" | "Other";
  linkedIn: string;
  notes: string;
  lastContactDate: string;
}

// ---------- Contacts ----------

export const contacts: Contact[] = [
  { id: "c1", firstName: "Sarah", lastName: "Chen", title: "CEO & Co-Founder", company: "NeuralPath AI", email: "sarah@neuralpath.ai", phone: "+1-415-555-0101", type: "Founder", linkedIn: "linkedin.com/in/sarahchen", notes: "Strong technical background, ex-Google Brain", lastContactDate: "2026-02-28" },
  { id: "c2", firstName: "Marcus", lastName: "Johnson", title: "Managing Director", company: "Apex Family Office", email: "mjohnson@apexfo.com", phone: "+1-212-555-0202", type: "LP", linkedIn: "linkedin.com/in/marcusjohnson", notes: "Key LP, interested in AI/ML fund allocations", lastContactDate: "2026-02-25" },
  { id: "c3", firstName: "Elena", lastName: "Rodriguez", title: "CTO", company: "QuantumSecure", email: "elena@quantumsecure.io", phone: "+1-650-555-0303", type: "Founder", linkedIn: "linkedin.com/in/elenarodriguez", notes: "PhD Quantum Computing, MIT", lastContactDate: "2026-02-20" },
  { id: "c4", firstName: "James", lastName: "Park", title: "Partner", company: "Sequoia Capital", email: "jpark@sequoia.com", phone: "+1-650-555-0404", type: "Co-Investor", linkedIn: "linkedin.com/in/jamespark", notes: "Co-invested in NeuralPath Series A", lastContactDate: "2026-02-15" },
  { id: "c5", firstName: "Diana", lastName: "Okafor", title: "CIO", company: "State Teachers Pension", email: "dokafor@stp.org", phone: "+1-312-555-0505", type: "LP", linkedIn: "linkedin.com/in/dianaokafor", notes: "Manages $2B alternatives portfolio", lastContactDate: "2026-02-22" },
  { id: "c6", firstName: "Alex", lastName: "Kim", title: "CEO", company: "CloudVault", email: "alex@cloudvault.com", phone: "+1-415-555-0606", type: "Founder", linkedIn: "linkedin.com/in/alexkim", notes: "Second-time founder, previously sold DataSync to AWS", lastContactDate: "2026-02-18" },
  { id: "c7", firstName: "Robert", lastName: "Stevens", title: "Principal", company: "Proofpoint Ventures", email: "rstevens@proofpoint.vc", phone: "+1-415-555-0707", type: "Other", linkedIn: "linkedin.com/in/robertstevens", notes: "Internal team – leads deal sourcing", lastContactDate: "2026-03-01" },
  { id: "c8", firstName: "Michelle", lastName: "Tang", title: "Founder & CEO", company: "GreenLoop", email: "michelle@greenloop.co", phone: "+1-310-555-0808", type: "Founder", linkedIn: "linkedin.com/in/michelletang", notes: "Climate tech, strong traction in EU market", lastContactDate: "2026-02-26" },
  { id: "c9", firstName: "David", lastName: "Whitfield", title: "Managing Partner", company: "Horizon Endowment", email: "dwhitfield@horizon.org", phone: "+1-617-555-0909", type: "LP", linkedIn: "linkedin.com/in/davidwhitfield", notes: "$500M endowment, 15% alt allocation target", lastContactDate: "2026-02-10" },
  { id: "c10", firstName: "Priya", lastName: "Sharma", title: "VP Engineering", company: "NeuralPath AI", email: "priya@neuralpath.ai", phone: "+1-415-555-1010", type: "Founder", linkedIn: "linkedin.com/in/priyasharma", notes: "Ex-Meta, ML infrastructure expert", lastContactDate: "2026-02-28" },
  { id: "c11", firstName: "Tom", lastName: "Nakamura", title: "CEO", company: "BioForge", email: "tom@bioforge.bio", phone: "+1-858-555-1111", type: "Founder", linkedIn: "linkedin.com/in/tomnakamura", notes: "Synthetic biology, recent Nature publication", lastContactDate: "2026-02-24" },
  { id: "c12", firstName: "Laura", lastName: "Henderson", title: "Board Member", company: "CloudVault", email: "lhenderson@proofpoint.vc", phone: "+1-415-555-1212", type: "Board Member", linkedIn: "linkedin.com/in/laurahenderson", notes: "Proofpoint board representative at CloudVault", lastContactDate: "2026-02-27" },
];

// ---------- Funds ----------

export const funds: Fund[] = [
  {
    id: "f1",
    name: "Proofpoint Fund I",
    vintage: 2019,
    targetSize: 150_000_000,
    totalCommitted: 150_000_000,
    totalCalled: 142_500_000,
    totalDistributed: 45_000_000,
    nav: 285_000_000,
    irr: 28.5,
    tvpi: 2.31,
    dpi: 0.32,
    status: "Harvesting",
    investmentIds: ["inv1", "inv2", "inv3", "inv4"],
    investorIds: ["lp1", "lp2", "lp3", "lp4"],
  },
  {
    id: "f2",
    name: "Proofpoint Fund II",
    vintage: 2022,
    targetSize: 300_000_000,
    totalCommitted: 275_000_000,
    totalCalled: 165_000_000,
    totalDistributed: 0,
    nav: 210_000_000,
    irr: 18.2,
    tvpi: 1.27,
    dpi: 0.0,
    status: "Investing",
    investmentIds: ["inv5", "inv6", "inv7", "inv8"],
    investorIds: ["lp1", "lp2", "lp3", "lp5", "lp6"],
  },
  {
    id: "f3",
    name: "Proofpoint Growth Fund",
    vintage: 2024,
    targetSize: 500_000_000,
    totalCommitted: 320_000_000,
    totalCalled: 80_000_000,
    totalDistributed: 0,
    nav: 88_000_000,
    irr: 12.0,
    tvpi: 1.10,
    dpi: 0.0,
    status: "Investing",
    investmentIds: ["inv9", "inv10"],
    investorIds: ["lp1", "lp3", "lp5", "lp6", "lp7"],
  },
  {
    id: "f4",
    name: "Proofpoint Fund III",
    vintage: 2025,
    targetSize: 400_000_000,
    totalCommitted: 185_000_000,
    totalCalled: 0,
    totalDistributed: 0,
    nav: 0,
    irr: 0,
    tvpi: 0,
    dpi: 0,
    status: "Fundraising",
    investmentIds: [],
    investorIds: ["lp2", "lp4", "lp7"],
  },
];

// ---------- Investors (LPs) ----------

export const investors: Investor[] = [
  { id: "lp1", name: "Apex Family Office", type: "Family Office", status: "Active", email: "invest@apexfo.com", phone: "+1-212-555-2001", committedCapital: 75_000_000, calledCapital: 52_500_000, distributedCapital: 12_000_000, fundIds: ["f1", "f2", "f3"], contactIds: ["c2"], notes: "Anchor LP since Fund I. Strong relationship.", joinDate: "2019-03-15", location: "New York, NY" },
  { id: "lp2", name: "State Teachers Pension Fund", type: "Pension Fund", status: "Active", email: "alternatives@stp.org", phone: "+1-312-555-2002", committedCapital: 60_000_000, calledCapital: 45_000_000, distributedCapital: 10_000_000, fundIds: ["f1", "f2", "f4"], contactIds: ["c5"], notes: "CIO very engaged. Annual meeting required.", joinDate: "2019-06-01", location: "Chicago, IL" },
  { id: "lp3", name: "Meridian Capital Partners", type: "Fund of Funds", status: "Active", email: "allocations@meridian.com", phone: "+1-415-555-2003", committedCapital: 50_000_000, calledCapital: 37_500_000, distributedCapital: 8_000_000, fundIds: ["f1", "f2", "f3"], contactIds: [], notes: "Prefers co-investment opportunities.", joinDate: "2019-04-20", location: "San Francisco, CA" },
  { id: "lp4", name: "Wellington Endowment", type: "Endowment", status: "Active", email: "invest@wellington-endow.org", phone: "+1-617-555-2004", committedCapital: 40_000_000, calledCapital: 28_000_000, distributedCapital: 7_500_000, fundIds: ["f1", "f4"], contactIds: ["c9"], notes: "Conservative approach; focus on top-quartile returns.", joinDate: "2019-09-10", location: "Boston, MA" },
  { id: "lp5", name: "Richard Huang", type: "Individual", status: "Active", email: "rhuang@gmail.com", phone: "+1-650-555-2005", committedCapital: 25_000_000, calledCapital: 15_000_000, distributedCapital: 0, fundIds: ["f2", "f3"], contactIds: [], notes: "Tech entrepreneur. Exited SaaS company in 2021.", joinDate: "2022-01-15", location: "Palo Alto, CA" },
  { id: "lp6", name: "Oaktree Institutional Advisors", type: "Institutional", status: "Active", email: "pe@oaktree-ia.com", phone: "+1-310-555-2006", committedCapital: 100_000_000, calledCapital: 55_000_000, distributedCapital: 0, fundIds: ["f2", "f3"], contactIds: [], notes: "Large institutional allocation. Quarterly reporting required.", joinDate: "2022-06-01", location: "Los Angeles, CA" },
  { id: "lp7", name: "Nordic Sovereign Fund", type: "Institutional", status: "Prospective", email: "alternatives@nordsov.fi", phone: "+358-9-555-2007", committedCapital: 50_000_000, calledCapital: 10_000_000, distributedCapital: 0, fundIds: ["f3", "f4"], contactIds: [], notes: "New relationship. Very interested in climate-tech thesis.", joinDate: "2024-09-01", location: "Helsinki, Finland" },
  { id: "lp8", name: "Pacific Ventures Family Trust", type: "Family Office", status: "Inactive", email: "office@pacificvft.com", phone: "+1-808-555-2008", committedCapital: 10_000_000, calledCapital: 10_000_000, distributedCapital: 15_000_000, fundIds: ["f1"], contactIds: [], notes: "Fund I only. Good returns; may re-engage for Fund IV.", joinDate: "2019-05-01", location: "Honolulu, HI" },
];

// ---------- Investments (Portfolio Companies) ----------

export const investments: Investment[] = [
  {
    id: "inv1", companyName: "NeuralPath AI", sector: "Artificial Intelligence", status: "Active", fundId: "f1",
    initialInvestment: 8_000_000, totalInvested: 15_000_000, currentValuation: 120_000_000, ownership: 12.5,
    investmentDate: "2020-03-15", stage: "Series B", leadPartner: "Robert Stevens", boardSeat: true,
    website: "neuralpath.ai", contactIds: ["c1", "c10"], notes: "Flagship AI investment. Strong growth trajectory.",
    rounds: [{ date: "2020-03-15", amount: 8_000_000, round: "Series A" }, { date: "2022-06-01", amount: 7_000_000, round: "Series B" }],
  },
  {
    id: "inv2", companyName: "CloudVault", sector: "Cloud Infrastructure", status: "Active", fundId: "f1",
    initialInvestment: 5_000_000, totalInvested: 12_000_000, currentValuation: 85_000_000, ownership: 9.8,
    investmentDate: "2020-07-20", stage: "Series B", leadPartner: "Laura Henderson", boardSeat: true,
    website: "cloudvault.com", contactIds: ["c6", "c12"], notes: "Enterprise cloud security. ARR $18M.",
    rounds: [{ date: "2020-07-20", amount: 5_000_000, round: "Seed" }, { date: "2021-11-01", amount: 4_000_000, round: "Series A" }, { date: "2023-08-15", amount: 3_000_000, round: "Series B" }],
  },
  {
    id: "inv3", companyName: "MediConnect", sector: "HealthTech", status: "Exited", fundId: "f1",
    initialInvestment: 6_000_000, totalInvested: 6_000_000, currentValuation: 0, ownership: 0,
    investmentDate: "2019-11-05", stage: "Exited", leadPartner: "Robert Stevens", boardSeat: false,
    website: "mediconnect.health", contactIds: [], notes: "Acquired by UnitedHealth Group for $180M. 5x return.",
    rounds: [{ date: "2019-11-05", amount: 6_000_000, round: "Series A" }],
  },
  {
    id: "inv4", companyName: "DataMesh", sector: "Data Infrastructure", status: "Written Off", fundId: "f1",
    initialInvestment: 4_000_000, totalInvested: 4_000_000, currentValuation: 0, ownership: 0,
    investmentDate: "2020-01-10", stage: "Written Off", leadPartner: "Laura Henderson", boardSeat: false,
    website: "datamesh.io", contactIds: [], notes: "Shut down Q3 2023. Market timing issues.",
    rounds: [{ date: "2020-01-10", amount: 4_000_000, round: "Seed" }],
  },
  {
    id: "inv5", companyName: "QuantumSecure", sector: "Cybersecurity", status: "Active", fundId: "f2",
    initialInvestment: 12_000_000, totalInvested: 12_000_000, currentValuation: 65_000_000, ownership: 15.0,
    investmentDate: "2022-09-01", stage: "Series A", leadPartner: "Robert Stevens", boardSeat: true,
    website: "quantumsecure.io", contactIds: ["c3"], notes: "Quantum-resistant encryption. DOD contract pipeline.",
    rounds: [{ date: "2022-09-01", amount: 12_000_000, round: "Series A" }],
  },
  {
    id: "inv6", companyName: "GreenLoop", sector: "Climate Tech", status: "Active", fundId: "f2",
    initialInvestment: 10_000_000, totalInvested: 10_000_000, currentValuation: 48_000_000, ownership: 11.2,
    investmentDate: "2023-02-14", stage: "Series A", leadPartner: "Laura Henderson", boardSeat: true,
    website: "greenloop.co", contactIds: ["c8"], notes: "Circular economy platform. Expanding to EU.",
    rounds: [{ date: "2023-02-14", amount: 10_000_000, round: "Series A" }],
  },
  {
    id: "inv7", companyName: "FinEdge", sector: "FinTech", status: "Active", fundId: "f2",
    initialInvestment: 8_000_000, totalInvested: 8_000_000, currentValuation: 35_000_000, ownership: 10.5,
    investmentDate: "2023-06-20", stage: "Seed", leadPartner: "Robert Stevens", boardSeat: false,
    website: "finedge.com", contactIds: [], notes: "Embedded finance APIs. Strong developer adoption.",
    rounds: [{ date: "2023-06-20", amount: 8_000_000, round: "Seed" }],
  },
  {
    id: "inv8", companyName: "RoboLogix", sector: "Robotics", status: "Active", fundId: "f2",
    initialInvestment: 15_000_000, totalInvested: 15_000_000, currentValuation: 62_000_000, ownership: 13.8,
    investmentDate: "2023-10-01", stage: "Series A", leadPartner: "Laura Henderson", boardSeat: true,
    website: "robologix.ai", contactIds: [], notes: "Warehouse automation. Partnership with major 3PL.",
    rounds: [{ date: "2023-10-01", amount: 15_000_000, round: "Series A" }],
  },
  {
    id: "inv9", companyName: "BioForge", sector: "Biotech", status: "Active", fundId: "f3",
    initialInvestment: 25_000_000, totalInvested: 25_000_000, currentValuation: 50_000_000, ownership: 8.5,
    investmentDate: "2024-04-15", stage: "Series B", leadPartner: "Robert Stevens", boardSeat: true,
    website: "bioforge.bio", contactIds: ["c11"], notes: "Synthetic biology platform. FDA fast-track designation.",
    rounds: [{ date: "2024-04-15", amount: 25_000_000, round: "Series B" }],
  },
  {
    id: "inv10", companyName: "SpaceLink", sector: "Space Tech", status: "Active", fundId: "f3",
    initialInvestment: 30_000_000, totalInvested: 30_000_000, currentValuation: 38_000_000, ownership: 6.0,
    investmentDate: "2025-01-10", stage: "Series C", leadPartner: "Laura Henderson", boardSeat: false,
    website: "spacelink.io", contactIds: [], notes: "Satellite mesh networking. Early revenue stage.",
    rounds: [{ date: "2025-01-10", amount: 30_000_000, round: "Series C" }],
  },
];

// ---------- Deals (Pipeline) ----------

export const deals: Deal[] = [
  { id: "d1", companyName: "SynthOS", sector: "Developer Tools", stage: "Term Sheet", leadPartner: "Robert Stevens", askAmount: 20_000_000, valuation: 100_000_000, source: "Partner Referral", dateAdded: "2025-12-01", lastActivity: "2026-02-28", notes: "OS-level AI assistant. Very hot deal.", contactIds: [] },
  { id: "d2", companyName: "AgroAI", sector: "AgTech", stage: "Due Diligence", leadPartner: "Laura Henderson", askAmount: 15_000_000, valuation: 60_000_000, source: "Conference", dateAdded: "2026-01-10", lastActivity: "2026-02-25", notes: "Precision agriculture using satellite + ML.", contactIds: [] },
  { id: "d3", companyName: "PayNova", sector: "FinTech", stage: "Due Diligence", leadPartner: "Robert Stevens", askAmount: 12_000_000, valuation: 50_000_000, source: "Inbound", dateAdded: "2026-01-15", lastActivity: "2026-02-20", notes: "Cross-border payments for SMBs.", contactIds: [] },
  { id: "d4", companyName: "NeuroLink Health", sector: "HealthTech", stage: "Screening", leadPartner: "Laura Henderson", askAmount: 8_000_000, valuation: 30_000_000, source: "Founder Network", dateAdded: "2026-02-01", lastActivity: "2026-02-18", notes: "Brain-computer interface for rehabilitation.", contactIds: [] },
  { id: "d5", companyName: "EcoCharge", sector: "Climate Tech", stage: "Screening", leadPartner: "Robert Stevens", askAmount: 10_000_000, valuation: 40_000_000, source: "Co-Investor", dateAdded: "2026-02-05", lastActivity: "2026-02-22", notes: "Next-gen EV charging infrastructure.", contactIds: [] },
  { id: "d6", companyName: "CryptoShield", sector: "Cybersecurity", stage: "Sourcing", leadPartner: "Robert Stevens", askAmount: 5_000_000, valuation: 20_000_000, source: "Inbound", dateAdded: "2026-02-15", lastActivity: "2026-02-15", notes: "Post-quantum encryption for enterprise.", contactIds: [] },
  { id: "d7", companyName: "TalentForge", sector: "HR Tech", stage: "Sourcing", leadPartner: "Laura Henderson", askAmount: 7_000_000, valuation: 25_000_000, source: "LinkedIn", dateAdded: "2026-02-20", lastActivity: "2026-02-20", notes: "AI-driven talent matching platform.", contactIds: [] },
  { id: "d8", companyName: "LogiFlow", sector: "Supply Chain", stage: "Sourcing", leadPartner: "Robert Stevens", askAmount: 18_000_000, valuation: 75_000_000, source: "Partner Referral", dateAdded: "2026-02-25", lastActivity: "2026-02-25", notes: "Real-time supply chain orchestration.", contactIds: [] },
  { id: "d9", companyName: "VeriChain", sector: "Blockchain", stage: "Passed", leadPartner: "Laura Henderson", askAmount: 10_000_000, valuation: 45_000_000, source: "Inbound", dateAdded: "2025-11-10", lastActivity: "2026-01-15", notes: "Passed — regulatory risk too high.", contactIds: [] },
  { id: "d10", companyName: "QuickShip", sector: "Logistics", stage: "Closed", leadPartner: "Robert Stevens", askAmount: 12_000_000, valuation: 55_000_000, source: "Conference", dateAdded: "2025-10-01", lastActivity: "2026-02-01", notes: "Closed — invested via Fund II.", contactIds: [] },
];

// ---------- Helper: format currency ----------

export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`;
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
    return `$${value}`;
  }
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatMultiple(value: number): string {
  return `${value.toFixed(2)}x`;
}
