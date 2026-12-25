export interface EducationEntry {
  id: string;
  title: string;
  institution: string;
  metaLine: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  level: 'undergrad' | 'secondary' | 'highschool';
}

export const EDUCATION: EducationEntry[] = [
  {
    id: 'btech-rgpv',
    title: 'Bachelor of Technology',
    institution: 'Indore Institute of Science and Technology',
    metaLine: 'University — RGPV',
    period: '2024–2028',
    scoreLabel: 'CGPA',
    scoreValue: '7.76',
    level: 'undergrad',
  },
  {
    id: 'class-12-dav',
    title: 'Class 12',
    institution: 'DAV Public School',
    metaLine: 'Stream — PCM + IT',
    period: '2023',
    scoreLabel: 'Percentage',
    scoreValue: '81.4%',
    level: 'secondary',
  },
  {
    id: 'class-10-bps',
    title: 'Class 10',
    institution: 'Bokaro Public School',
    metaLine: 'Secondary Education',
    period: '2021',
    scoreLabel: 'Percentage',
    scoreValue: '89%',
    level: 'highschool',
  },
];
