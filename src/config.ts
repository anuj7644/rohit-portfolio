export const siteConfig = {
  name: 'Rohit Dhungel',
  brand: 'Rohit Dhungel',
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
      subtitle: 'Personal AI Assistant',
      description:
        'A personal AI assistant designed to bring intelligent voice interaction, AI-powered conversations, desktop integration, and automation into one connected system.',
      tagline:
        'An intelligent, voice-controlled personal assistant designed to make everyday computer interactions smarter, faster, and more convenient.',
      overview:
        'JARVIS is a personal AI assistant that combines artificial intelligence, voice recognition, and system automation to create a more natural way of interacting with a computer. It is designed to understand user commands, respond intelligently, and perform useful tasks through a unified interface.',
      details:
        'The system includes an interactive web dashboard, AI-powered conversations, voice interaction, wake-word detection, media controls, application launching, and system information tools. Its hybrid architecture connects a modern web frontend with backend services and local Linux automation.',
      features: [
        'AI-powered conversations and assistance',
        'Voice interaction and wake-word detection',
        'Desktop application control and automation',
        'Local music and media controls',
        'System information and utility tools',
        'Conversation history and user settings',
      ],
      technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'Fastify', 'PostgreSQL', 'Supabase', 'WebSockets', 'Linux'],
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
        'A web-based learning platform concept designed to help students create personalized learning roadmaps and track their educational progress.',
      tagline:
        'A web-based learning platform designed to help students discover skills, organize their learning journey, and work towards their career goals.',
      overview:
        'SkillPath is a personalized learning roadmap platform designed to make learning more structured and accessible. The platform focuses on helping students identify their interests, explore relevant technologies, and follow organized learning paths based on their goals.',
      details:
        'It aims to bring learning resources, skill development, and progress tracking together in one platform. By providing a structured roadmap, SkillPath helps learners understand what to study, what skills to develop next, and how to progress towards their desired career.',
      features: [
        'Personalized learning roadmaps',
        'Skill and technology exploration',
        'Learning progress tracking',
        'Course and learning resource organization',
        'Student dashboard',
        'Career-oriented learning paths',
      ],
      technologies: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AI Integration'],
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
        'A centralized network monitoring platform designed to visualize network activity, monitor connected devices, and identify potential security threats.',
      tagline:
        'A centralized network monitoring platform designed to visualize network activity, monitor connected devices, and identify potential security threats.',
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
        'A smart personal finance management platform designed to help users track income, manage expenses, monitor budgets, and achieve financial goals.',
      tagline:
        'A smart personal finance management platform designed to help users track income, manage expenses, monitor budgets, and achieve financial goals.',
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
  { degree: 'BSc Information Technology', school: 'Medhavi College', period: 'Currently pursuing' },
  { degree: '+2 Business Studies', school: 'Liverpool International College', period: '' },
  { degree: 'SEE', school: 'Bhimeshwor Academy', period: '' },
] as const

export const skillGroups = [
  {
    title: 'Programming & Web Technologies',
    description: 'Languages and technologies',
    items: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'SQL', 'Python'],
  },
  {
    title: 'Tools & Development Environment',
    description: 'Tools and platforms used for development',
    items: ['Git', 'GitHub', 'VS Code', 'Linux', 'Ubuntu', 'Terminal'],
  },
  {
    title: 'Technical Interests & Specializations',
    description: 'Your areas of focus and professional interests',
    items: ['Artificial Intelligence', 'Backend Development', 'Python Automation', 'Database Management', 'API Development', 'System Development'],
  },
] as const
