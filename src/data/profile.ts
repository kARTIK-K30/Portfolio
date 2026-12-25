export const HERO_BACKDROP_SRC = '/src/assets/images/hero_command_backdrop_1798208890290.jpg';
export const ARMOR_EMBLEM_SRC = '/src/assets/images/about_armor_emblem_1798208890117.jpg';
export const PROFILE_PHOTO_SRC = '/assets/aistudio/profile_91308231.png';

export const PROFILE = {
  name: 'Kartik Kumar',
  shortMark: 'KK',
  headlineTitle: 'Aspiring Data Scientist',
  fullTitle: 'Aspiring Data Scientist | Data Analyst | AI & Machine Learning Enthusiast',
  location: 'Indore, Madhya Pradesh, India',
  availability: 'Open to internships & Data Science opportunities',
  email: 'kakartikkumar916@gmail.com',
  phone: '+91 6202449848',
  // Set to true if you want your phone number displayed publicly on the Contact Terminal
  showPhonePublicly: false,
  githubUsername: 'kARTIK-K30',
  githubUrl: 'https://github.com/kARTIK-K30',
  githubReposPageUrl: 'https://github.com/kARTIK-K30?tab=repositories',
  githubReposApi: 'https://api.github.com/users/kARTIK-K30/repos?per_page=100',
  linkedinUrl: 'https://www.linkedin.com/in/kartik-kumar-42b449324/',
  resumePdfPath: '/Kartik_Kumar_Resume.pdf',
  aboutParagraphs: [
    'I am a B.Tech undergraduate at Indore Institute of Science and Technology with a strong interest in Data Science, Data Analytics, Artificial Intelligence, and Machine Learning.',
    'I have hands-on experience with Python, SQL, data visualization, predictive modeling, and AI-powered applications. During my Data Analyst internship at Skill Nexis, I analyzed datasets and created dashboards using Power BI and Tableau.',
    'I enjoy building practical AI solutions, participating in hackathons, and using data to solve real-world problems.',
  ],
  subtitleCycle: [
    'Data Analyst',
    'Python Developer',
    'AI & ML Enthusiast',
    'Data Science Student',
  ],
} as const;

export const NAV_LINKS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'education', label: 'Education'},
  {id: 'skills', label: 'Skills'},
  {id: 'projects', label: 'Projects'},
  {id: 'experience', label: 'Experience'},
  {id: 'certifications', label: 'Certifications'},
] as const;

export const ALL_SECTIONS = [...NAV_LINKS, {id: 'contact', label: 'Contact'}] as const;
