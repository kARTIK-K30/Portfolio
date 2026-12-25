export type CertificationBadgeVariant =
  | 'tata-forage'
  | 'deloitte-forage'
  | 'skill-nexis'
  | 'letsupgrade'
  | 'cisco'
  | 'manthan'
  | 'hack-vento'
  | 'internal-hack';

export interface CertificationEntry {
  id: string;
  index: string;
  title: string;
  issuer: string;
  issuerLabel: string;
  year: string;
  category:
    | 'Job Simulation'
    | 'Internship'
    | 'Bootcamp'
    | 'Certification/Badge'
    | 'Hackathon Recognition'
    | 'Hackathon';
  recognition?: string;
  badgeVariant: CertificationBadgeVariant;
  // Add an actual certificate image or PDF path here later (e.g. "/certificates/tata.pdf")
  fileUrl?: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'tata-genai-forage',
    index: '01',
    title: 'Tata — GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage',
    issuerLabel: 'Platform',
    year: '2026',
    category: 'Job Simulation',
    badgeVariant: 'tata-forage',
  },
  {
    id: 'deloitte-australia-forage',
    index: '02',
    title: 'Deloitte Australia — Data Analytics Job Simulation',
    issuer: 'Forage',
    issuerLabel: 'Platform',
    year: '2026',
    category: 'Job Simulation',
    badgeVariant: 'deloitte-forage',
  },
  {
    id: 'skill-nexis-internship-cert',
    index: '03',
    title: 'Data Analyst Internship',
    issuer: 'Skill Nexis',
    issuerLabel: 'Organization',
    year: '2026',
    category: 'Internship',
    badgeVariant: 'skill-nexis',
  },
  {
    id: 'prompt-engineering-letsupgrade',
    index: '04',
    title: 'Prompt Engineering Bootcamp',
    issuer: 'LetsUpgrade',
    issuerLabel: 'Organization',
    year: '2025',
    category: 'Bootcamp',
    badgeVariant: 'letsupgrade',
  },
  {
    id: 'cisco-networking-academy',
    index: '05',
    title: 'Cisco Networking Academy',
    issuer: 'Cisco Networking Academy',
    issuerLabel: 'Organization',
    year: '2026',
    category: 'Certification/Badge',
    badgeVariant: 'cisco',
  },
  {
    id: 'manthan-1-manit',
    index: '06',
    title: 'Manthan 1.0',
    issuer: 'MANIT Bhopal',
    issuerLabel: 'Institution',
    year: '2026',
    category: 'Hackathon Recognition',
    recognition: 'Team finalist among 431 teams',
    badgeVariant: 'manthan',
  },
  {
    id: 'hack-vento-gdgoc',
    index: '07',
    title: 'Hack Vento 2026',
    issuer: 'GDGOC',
    issuerLabel: 'Organization',
    year: '2026',
    category: 'Hackathon Recognition',
    recognition: 'TOP-X-CP/DSA',
    badgeVariant: 'hack-vento',
  },
  {
    id: 'internal-hackathon-iist',
    index: '08',
    title: 'Internal Hackathon',
    issuer: 'Indore Institute of Science and Technology',
    issuerLabel: 'Institution',
    year: '2025',
    category: 'Hackathon',
    badgeVariant: 'internal-hack',
  },
];
