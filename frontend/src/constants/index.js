export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/KishorGharti/',
  linkedin: 'https://www.linkedin.com/in/kishor-gharti-b58880258?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  email: 'https://www.gmail.com',

};

export const SKILLS = {
  frontend: [
    { name: 'React.js', level: 95, icon: '⚛️' },
    { name: 'Next.js', level: 88, icon: '▲' },
    { name: 'TypeScript', level: 85, icon: '🔷' },
    { name: 'Tailwind CSS', level: 92, icon: '🎨' },
    { name: 'Three.js', level: 75, icon: '🌐' },
    { name: 'Framer Motion', level: 80, icon: '✨' },
  ],
  backend: [
    { name: 'Node.js', level: 92, icon: '🟢' },
    { name: 'Express.js', level: 90, icon: '⚡' },
    { name: 'Python', level: 78, icon: '🐍' },
    { name: 'REST APIs', level: 94, icon: '🔗' },
    { name: 'GraphQL', level: 72, icon: '◈' },
    { name: 'WebSocket', level: 80, icon: '🔄' },
  ],
  database: [
    { name: 'MongoDB', level: 90, icon: '🍃' },
    { name: 'PostgreSQL', level: 85, icon: '🐘' },
    { name: 'Redis', level: 78, icon: '🔴' },
    { name: 'MySQL', level: 80, icon: '🐬' },
    { name: 'Firebase', level: 75, icon: '🔥' },
  ],
  tools: [
    { name: 'Docker', level: 82, icon: '🐳' },
    { name: 'AWS', level: 75, icon: '☁️' },
    { name: 'Nginx', level: 70, icon: '🌐' },
    { name: 'Webpack', level: 78, icon: '📦' },
    { name: 'Jest', level: 80, icon: '🃏' },
  ],
  vcs: [
    { name: 'Git', level: 94, icon: '🌿' },
    { name: 'GitHub', level: 92, icon: '🐙' },
    { name: 'GitLab CI/CD', level: 78, icon: '🦊' },
    { name: 'GitHub Actions', level: 80, icon: '⚙️' },
  ],
};

export const STATS = [
  { value: '10+', label: 'Projects Completed', suffix: '' },
  { value: '1', label: 'Years Experience', suffix: '+' },
  { value: '10+', label: 'Happy Clients', suffix: '' },
  { value: '25', label: 'GitHub Commits', suffix: 'K+' },
];

export const EXPERIENCE = [
  {
    company: 'Print Ghar',
    role: 'Full Stack Developer',
    period: '2025 — Present',
    tech: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
  },
];

export const EDUCATION = [
  {
    institution: 'Everest Engineering College',
    degree: 'Bachelor of Engineering in Information Technology',
  },
];

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
