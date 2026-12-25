export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'skill-nexis-intern',
    role: 'Data Analyst Intern',
    organization: 'Skill Nexis',
    duration: '6 Weeks',
    responsibilities: [
      'Analyzed datasets using Python and SQL.',
      'Identified patterns and extracted insights.',
      'Supported data-driven decision-making.',
      'Created data visualizations and dashboards using Power BI and Tableau.',
      'Developed practical data analytics skills.',
    ],
    technologies: ['Python', 'SQL', 'Power BI', 'Tableau', 'Data Analytics'],
  },
];
