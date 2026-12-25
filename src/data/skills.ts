export type SkillCategory =
  | 'All'
  | 'Programming Languages'
  | 'Data Science Libraries'
  | 'Data Analytics & Visualization'
  | 'Databases & Development Tools'
  | 'Machine Learning'
  | 'Computer Science';

export type SkillIconKey =
  | 'code'
  | 'database'
  | 'cpu'
  | 'terminal'
  | 'table'
  | 'sigma'
  | 'brain'
  | 'line'
  | 'scatter'
  | 'bar'
  | 'pie'
  | 'search'
  | 'flask'
  | 'trending'
  | 'git'
  | 'github'
  | 'layers'
  | 'sliders'
  | 'network'
  | 'binary';

export interface SkillGroup {
  category: Exclude<SkillCategory, 'All'>;
  shortLabel: string;
  icon: SkillIconKey;
  skills: {
    name: string;
    icon: SkillIconKey;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming Languages',
  'Data Science Libraries',
  'Data Analytics & Visualization',
  'Databases & Development Tools',
  'Machine Learning',
  'Computer Science',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    shortLabel: 'Programming',
    icon: 'code',
    skills: [
      {name: 'Python', icon: 'code'},
      {name: 'SQL', icon: 'database'},
      {name: 'C++', icon: 'cpu'},
      {name: 'C', icon: 'terminal'},
    ],
  },
  {
    category: 'Data Science Libraries',
    shortLabel: 'DS Libraries',
    icon: 'sigma',
    skills: [
      {name: 'Pandas', icon: 'table'},
      {name: 'NumPy', icon: 'sigma'},
      {name: 'Scikit-learn', icon: 'brain'},
      {name: 'Matplotlib', icon: 'line'},
      {name: 'Seaborn', icon: 'scatter'},
    ],
  },
  {
    category: 'Data Analytics & Visualization',
    shortLabel: 'Analytics & BI',
    icon: 'bar',
    skills: [
      {name: 'Power BI', icon: 'bar'},
      {name: 'Tableau', icon: 'pie'},
      {name: 'Data Analysis', icon: 'search'},
      {name: 'Exploratory Data Analysis (EDA)', icon: 'flask'},
      {name: 'Statistical Analysis', icon: 'sigma'},
      {name: 'Data Visualization', icon: 'trending'},
    ],
  },
  {
    category: 'Databases & Development Tools',
    shortLabel: 'Tools & DB',
    icon: 'database',
    skills: [
      {name: 'MySQL', icon: 'database'},
      {name: 'Git', icon: 'git'},
      {name: 'GitHub', icon: 'github'},
    ],
  },
  {
    category: 'Machine Learning',
    shortLabel: 'ML',
    icon: 'brain',
    skills: [
      {name: 'Machine Learning', icon: 'brain'},
      {name: 'Data Preprocessing', icon: 'layers'},
      {name: 'Feature Engineering', icon: 'sliders'},
      {name: 'Predictive Modeling', icon: 'network'},
    ],
  },
  {
    category: 'Computer Science',
    shortLabel: 'CS Core',
    icon: 'binary',
    skills: [
      {name: 'Data Structures and Algorithms (DSA)', icon: 'binary'},
    ],
  },
];
