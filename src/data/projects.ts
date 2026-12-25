export interface FeaturedProject {
  id: 'news-sentiment' | 'virex-ai';
  index: string;
  title: string;
  techStack: string[];
  descriptions: string[];
  achievement?: string;
  // Populate only with verified repository / demo URLs
  repoUrl?: string;
  liveUrl?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'news-sentiment',
    index: '01',
    title: 'AI News Sentiment Impact Analyzer',
    techStack: [
      'Python',
      'NLP',
      'Streamlit',
      'Pandas',
      'Plotly',
      'yfinance',
      'REST APIs',
    ],
    descriptions: [
      'Developed an interactive dashboard for news sentiment analysis, topic classification, and stock market trend visualization.',
      'Implemented heuristic-based fake news probability estimation and interactive visualizations to analyze sentiment-market relationships.',
    ],
  },
  {
    id: 'virex-ai',
    index: '02',
    title: 'Virex AI: AI-Powered Recruitment System',
    techStack: [
      'Python',
      'FastAPI',
      'Next.js',
      'LangChain',
      'ElevenLabs',
      'SQLite',
    ],
    descriptions: [
      'Role-based candidate scoring system using weighted resume evaluation (40%) and AI interview performance (60%), integrating voice-based interviews.',
      'Contributed as part of the team developing the project.',
    ],
    achievement:
      'The team reached the finalist stage among 431 teams at Manthan 1.0, held at MANIT Bhopal.',
  },
];
