export const siteConfig = {
  name: 'Rohit Dhungel',
  brand: 'ROHIT.DEV',
  email: '',
  location: '',
  profileImage: '/images/profile.jpg',
  socials: {
    github: '',
    linkedin: '',
  },
  projects: [
    {
      name: 'JARVIS',
      subtitle: 'Personal AI Assistant',
      description:
        'A personal AI assistant designed to bring intelligent voice interaction, AI-powered conversations, desktop integration, and automation into one connected system.',
      technologies: ['Python', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'AI APIs'],
      url: '',
      demoUrl: '',
      previewImage: '',
      style: 'jarvis',
      featured: true,
    },
    {
      name: 'SkillPath',
      subtitle: 'Personalized Learning Roadmap Platform',
      description:
        'A web-based learning platform concept designed to help students create personalized learning roadmaps and track their educational progress.',
      technologies: ['React', 'Node.js', 'Python', 'PostgreSQL'],
      url: '',
      demoUrl: '',
      previewImage: '',
      style: 'skillpath',
      featured: false,
    },
    {
      name: 'Web Development Projects',
      subtitle: 'Experiments & explorations',
      description:
        'A collection of practical web development experiments and projects exploring frontend development, backend technologies, and database integration.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
      url: '',
      demoUrl: '',
      previewImage: '',
      style: 'web',
      featured: false,
    },
  ],
} as const

export const education = [
  { degree: 'BSc Information Technology', school: 'Medhavi College', period: 'Currently pursuing' },
  { degree: '+2 Business Studies', school: 'Liverpool International College', period: '' },
  { degree: 'SEE', school: 'Bhimeshwor Academy', period: '' },
] as const

export const skillGroups = [
  { title: 'Programming & Web', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'] },
  { title: 'Tools & Development', items: ['Git', 'GitHub', 'VS Code', 'Linux', 'Ubuntu'] },
  { title: 'Areas of Interest', items: ['Artificial Intelligence', 'Python', 'Automation', 'Backend Development', 'Database Systems'] },
] as const
