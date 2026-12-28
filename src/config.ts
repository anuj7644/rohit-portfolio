export const siteConfig = {
  name: 'Anuj Dhungel',
  brand: 'Anuj Dhungel',
  email: 'rohitdhungel9741@gmail.com',
  contactEndpoint: 'https://formspree.io/f/mvkrvrll',
  location: '',
  profileImage: '/images/profile.webp',
  socials: {
    github: 'https://github.com/anuj7644',
    linkedin: '',
    instagram: 'https://www.instagram.com/rohit_dhungel_/',
    facebook: 'https://www.facebook.com/dhungelrohit',
  },
  projects: [
    {
      name: 'JARVIS',
      subtitle: 'Your Personal AI Assistant',
      description:
        'A personal AI-powered assistant designed to bring intelligent automation, voice interaction and device control into one unified experience.',
      tagline:
        'JARVIS — Your Personal AI Assistant',
      overview:
        'A personal AI-powered assistant designed to bring intelligent automation, voice interaction and device control into one unified experience.',
      details:
        'The project brings AI conversations, voice interaction, wake-word detection, desktop application control, system controls, media playback and remote device communication into a unified assistant.',
      features: [
        'AI-powered conversations and assistance',
        'Voice interaction and wake-word detection',
        'Desktop application control',
        'System volume and brightness control',
        'Media playback integration',
        'Remote device communication',
      ],
      technologies: ['Python', 'FastAPI', 'TypeScript', 'React', 'WebSockets', 'Gemini AI'],
      role: 'Full-Stack Development, AI Integration & System Architecture',
      status: 'In development',
      url: '',
      demoUrl: '',
      previewImage: '/images/Jarvis-img.webp',
      style: 'jarvis',
      featured: true,
    },
    {
      name: 'SkillPath',
      subtitle: 'Personalized Learning Roadmap Platform',
      description:
        'An intelligent learning platform designed to help students build personalized learning roadmaps based on their career goals, interests and available time.',
      tagline:
        'SkillPath — Personalized Learning Roadmap Platform',
      overview:
        'A learning platform concept focused on helping students organize their learning journey around their goals, interests and available time.',
      details:
        'The planned roadmap includes a daily learning planner, progress tracking, an AI mentor, quiz generation and resume skill analysis.',
      featuresLabel: 'Planned features',
      features: [
        'Personalized learning roadmaps',
        'Daily learning planner',
        'Progress tracking',
        'AI mentor',
        'Quiz generation',
        'Resume skill analysis',
      ],
      technologies: ['React', 'Node.js', 'Python', 'AI', 'PostgreSQL'],
      role: 'Full-Stack Development & Project Design',
      status: 'Concept',
      url: '',
      demoUrl: '',
      previewImage: '/images/Skillpath.webp',
      style: 'skillpath',
      featured: false,
    },
    {
      name: 'NetGuard',
      subtitle: 'Network Monitoring & Security Dashboard',
      description:
        'A network monitoring and security dashboard concept designed to visualize network activity, monitor system health and present security-related information.',
      tagline:
        'NetGuard — Network Monitoring & Security Dashboard',
      overview:
        'NetGuard is a network monitoring and security dashboard designed to provide users with better visibility and control over their network infrastructure. The platform collects and analyzes network information, allowing users to monitor connected devices, inspect network activity, and identify unusual connection patterns through an intuitive interface.',
      details:
        'It combines real-time monitoring, network analytics, device discovery, and security notifications into a centralized dashboard. The goal is to simplify network administration and help users understand the health and security of their network.',
      features: [
        'Real-time network status monitoring',
        'Connected device discovery and management',
        'IP and MAC address information',
        'Network traffic visualization',
        'Bandwidth and connection monitoring',
        'Security alerts for suspicious activity',
        'Network activity logs and reports',
        'Interactive analytics dashboard',
      ],
      technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Linux', 'REST APIs'],
      role: 'Full-Stack Development, Network Monitoring & Security Integration',
      url: '',
      demoUrl: '',
      previewImage: '/images/net.webp',
      style: 'netguard',
      featured: false,
    },
    {
      name: 'FinTrack',
      subtitle: 'Personal Finance Management System',
      description:
        'A personal finance management project focused on organizing transactions, tracking expenses and visualizing financial activity.',
      tagline:
        'FinTrack — Personal Finance Management System',
      overview:
        'FinTrack is a personal finance management system that provides users with a centralized platform to organize and monitor their financial activities. It helps users understand their spending habits, manage monthly budgets, and track savings through interactive financial reports and visual analytics.',
      details:
        'The platform focuses on simplifying personal financial management by bringing income tracking, expense categorization, budget planning, and transaction management together in one application.',
      features: [
        'Income and expense tracking',
        'Monthly and yearly financial summaries',
        'Custom expense categories',
        'Budget creation and management',
        'Interactive financial charts and analytics',
        'Transaction history and filtering',
        'Savings goals and progress tracking',
        'Financial reports and insights',
        'NPR currency support',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs', 'Chart.js'],
      role: 'Full-Stack Development, Database Design & Financial Data Visualization',
      url: '',
      demoUrl: '',
      previewImage: '/images/Finance.webp',
      style: 'fintrack',
      featured: false,
    },
  ],
} as const

export const education = [
  { degree: 'BSc IT', school: 'Medhavi College', period: 'Currently pursuing' },
  { degree: '+2 Business Studies', school: 'Liverpool International College', period: '' },
  { degree: 'SEE', school: 'Bhimeshwor Academy', period: '' },
] as const

export const skillGroups = [
  {
    title: 'Programming & Web Development',
    description: 'Languages and technologies',
    items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
  },
  {
    title: 'Development Tools',
    description: 'Tools and platforms used for development',
    items: ['Git', 'GitHub', 'Visual Studio Code', 'Linux', 'Ubuntu'],
  },
  {
    title: 'Interests & Exploring',
    description: 'Your areas of focus and professional interests',
    items: ['Artificial Intelligence', 'Python', 'Automation', 'Backend Development', 'Database Systems'],
  },
] as const
