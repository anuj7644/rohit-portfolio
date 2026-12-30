'use client'

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Braces, Compass, Facebook, FolderKanban,
  Github, GraduationCap, Home, Instagram, Lightbulb, Linkedin, Mail, Menu, Moon, Music2,
  Layers, MessageSquare, Play, Search, Send, Settings, Sparkles, Sun, UserRound, Wrench, X,
} from 'lucide-react'
import Image from 'next/image'
import { education, siteConfig, skillGroups } from '../config'
import type { BlogSummary } from '../lib/blog'

const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'],
  ['Projects', 'projects'], ['Blog', 'blog'], ['Interests', 'beyond'], ['Contact', 'contact'],
] as const

const navigationIcons = {
  home: Home,
  about: UserRound,
  projects: FolderKanban,
  skills: Braces,
  blog: BookOpen,
  beyond: Compass,
  education: GraduationCap,
  contact: Mail,
} as const

const mobileNavigation = [
  ['Education', 'education'],
] as const

const sectionRail = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'skills', label: 'Skills', icon: Braces },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'blog', label: 'Blog', icon: BookOpen },
  { id: 'beyond', label: 'Interests', icon: Compass },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
] as const

const featuredTopics = [
  ['Web Development', 'Exploring modern frontend and backend technologies, frameworks, and development practices.'],
  ['Artificial Intelligence', 'Learning about AI integration, intelligent applications, automation, and emerging technologies.'],
  ['Linux & Open Source', 'Sharing Linux experiences, Ubuntu configurations, terminal commands, and open-source tools.'],
  ['Programming & Problem Solving', 'Practical programming concepts, debugging techniques, and development tips.'],
  ['Project Development', 'Behind-the-scenes experiences, challenges, architecture, and lessons from building real-world applications.'],
] as const

const interests = [
  { name: 'Technology', icon: Lightbulb },
  { name: 'Cricket', icon: Sparkles },
  { name: 'Music', icon: Music2 },
  { name: 'Travel', icon: Compass },
  { name: 'Artificial Intelligence', icon: Sparkles },
  { name: 'Automation', icon: Braces },
  { name: 'Problem Solving', icon: Lightbulb },
  { name: 'Continuous learning', icon: Braces },
]

const learningMilestones = [
  { title: 'Web Development', description: 'Learning through practical projects and exploring frontend and backend development.' },
  { title: 'Linux & Open Source', description: 'Exploring Linux, Ubuntu, and open-source tools.' },
  { title: 'AI & Automation', description: 'Exploring artificial intelligence and automation.' },
  { title: 'Project Development', description: 'Turning ideas into practical software projects.' },
]

const skillIcons = [Layers, Wrench, Lightbulb] as const
const projectCategories = [
  { label: 'Web App', icon: '◎' },
  { label: 'AI Project', icon: '✦' },
  { label: 'Security Dashboard', icon: '⬡' },
  { label: 'Finance System', icon: '▥' },
] as const

function SkillsIllustration() {
  return (
    <div className="skills-visual" aria-hidden="true">
      <svg className="skills-orbit" viewBox="0 0 620 400" fill="none">
        <defs>
          <linearGradient id="screen" x1="260" y1="102" x2="462" y2="255" gradientUnits="userSpaceOnUse"><stop stopColor="#123d91"/><stop offset="1" stopColor="#020817"/></linearGradient>
          <linearGradient id="blueMetal" x1="220" y1="260" x2="420" y2="325" gradientUnits="userSpaceOnUse"><stop stopColor="#127aff"/><stop offset=".5" stopColor="#071b45"/><stop offset="1" stopColor="#218aff"/></linearGradient>
          <filter id="blueGlow" x="70" y="20" width="500" height="370" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="13"/></filter>
        </defs>
        <ellipse cx="334" cy="205" rx="241" ry="150" stroke="#0c3d9c" strokeOpacity=".38" />
        <ellipse cx="334" cy="205" rx="207" ry="126" stroke="#0f54d6" strokeOpacity=".28" />
        <ellipse cx="334" cy="205" rx="169" ry="102" stroke="#1470ff" strokeOpacity=".3" />
        <path d="M122 207c-45 20-49 48-9 67l109 44" stroke="#168aff" strokeWidth="2" />
        <path d="M451 281c107-27 140-87 114-159" stroke="#168aff" strokeWidth="2" />
        <path d="M215 274 246 101q2-12 14-14l190-28q11-2 10 10l-25 190-220 15Z" fill="#05132f" stroke="#246df4" strokeWidth="5" filter="url(#blueGlow)" />
        <path d="M215 274 246 101q2-12 14-14l190-28q11-2 10 10l-25 190-220 15Z" fill="url(#screen)" stroke="#3787ff" strokeWidth="3" />
        <path d="m286 172 24-17-24-17M365 135l-25 45M376 138l22 18-24 17" stroke="#1591ff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m199 279 238-20 30 16-258 23-10-19Z" fill="#2779ed" stroke="#4d9bff" strokeWidth="2" />
        <path d="m209 298 258-23 41 15q6 3-1 5l-238 24q-8 1-14-2l-46-16Z" fill="url(#blueMetal)" stroke="#2478fa" strokeWidth="2" />
        <path d="m290 294 76-7 11 5-80 8-7-6Z" fill="#45a4ff" opacity=".8" />
        <ellipse cx="337" cy="327" rx="173" ry="24" fill="#0869ff" fillOpacity=".2" filter="url(#blueGlow)" />
        <ellipse cx="337" cy="327" rx="157" ry="18" stroke="#0d5cde" strokeWidth="2" />
        <ellipse cx="337" cy="318" rx="135" ry="16" fill="#07142b" stroke="#164eae" strokeWidth="3" />
        <circle cx="93" cy="99" r="2" fill="#148cff"/><circle cx="527" cy="79" r="2" fill="#148cff"/><circle cx="511" cy="310" r="2" fill="#148cff"/>
      </svg>
      <span className="skill-tech-badge badge-python">
        <svg viewBox="0 0 32 32" focusable="false">
          <path fill="#3776ab" d="M15.8 2.1c-7.1 0-6.7 3.1-6.7 3.1v3.2h6.8v1H6.4S2 8.9 2 16.1s3.8 6.9 3.8 6.9h2.3v-3.3s-.1-3.8 3.8-3.8h6.5s3.6.1 3.6-3.5V6.1s.5-4-6.2-4Zm-3.7 2.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
          <path fill="#ffd343" d="M16.2 29.9c7.1 0 6.7-3.1 6.7-3.1v-3.2h-6.8v-1h9.5s4.4.5 4.4-6.7-3.8-6.9-3.8-6.9h-2.3v3.3s.1 3.8-3.8 3.8h-6.5s-3.6-.1-3.6 3.5v6.3s-.5 4 6.2 4Zm3.7-2.2a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z" />
        </svg>
      </span>
      <span className="skill-tech-badge badge-linux"><b>🐧</b></span>
      <span className="skill-tech-badge badge-js"><b>JS</b></span>
      <span className="skill-tech-badge badge-terminal"><b>›_</b></span>
    </div>
  )
}

const heroContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.12 } },
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  if (!href) return null
  return <a className="social-link" href={href} aria-label={label} target="_blank" rel="noreferrer">{children}</a>
}

function ProfileVisual({ compact = false }: { compact?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <div className={`profile-visual${compact ? ' profile-visual--compact' : ''}`}>
      <div className="profile-ring">
        {!imageFailed && (
          <Image
            src={siteConfig.profileImage}
            alt="Portrait of Anuj Dhungel"
            width={768}
            height={1024}
            sizes={compact ? '128px' : '(max-width: 680px) 180px, 266px'}
            loading={compact ? 'lazy' : 'eager'}
            fetchPriority={compact ? 'auto' : 'high'}
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
        {imageFailed && <div className="profile-placeholder" aria-label="Portrait not provided"><span>AD</span></div>}
      </div>
    </div>
  )
}

function TiltCard({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement | null>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5])
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 6])
  const z = useTransform(scrollYProgress, [0, 0.5, 1], [0, 24, 0])

  return (
    <motion.article
      ref={ref}
      id={id}
      className={`tilt-card ${className}`}
      style={reducedMotion ? undefined : { rotateX, rotateY, z, transformPerspective: 900 }}
    >
      {children}
    </motion.article>
  )
}

function ProjectPreview({ image, name }: { image: string; name: string }) {
  const [imageFailed, setImageFailed] = useState(false)
  if (image && !imageFailed) {
    return <img className="project-screenshot" src={image} alt={`${name} project interface preview`} width={840} height={560} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />
  }
  return <div className="project-preview">{name}</div>
}

type Project = (typeof siteConfig.projects)[number]

function ProjectDetailsDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [onClose])

  const closeDialog = () => onClose()

  return (
    <motion.div
      className="project-dialog-backdrop"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeDialog()
      }}
    >
      <motion.div
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        tabIndex={-1}
        initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onKeyDown={(event) => {
          if (event.key === 'Tab') {
            event.preventDefault()
            closeButtonRef.current?.focus()
          }
        }}
      >
        <div className="project-dialog-inner">
          <button ref={closeButtonRef} className="project-dialog-close" type="button" onClick={closeDialog} aria-label={`Close ${project.name} details`}>
            <X size={18} />
          </button>
          <p className="section-kicker">{project.subtitle}</p>
          <h2 id="project-details-title">{project.name}</h2>
          <p className="project-dialog-tagline">{project.tagline}</p>
          <p className="project-dialog-copy">{project.overview}</p>
          <p className="project-dialog-copy">{project.details}</p>
          <h3>{'featuresLabel' in project ? project.featuresLabel : 'Key features'}</h3>
          <ul className="project-feature-list">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <h3>Technologies</h3>
          <div className="project-tech project-dialog-tech">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="project-role"><span>My role</span><p>{project.role}</p></div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function App({ blogArticles }: { blogArticles: BlogSummary[] }) {
  const reducedMotion = useReducedMotion()
  const [isLoading, setIsLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const [formError, setFormError] = useState('')
  const [formValues, setFormValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [blogSearch, setBlogSearch] = useState('')
  const [blogCategory, setBlogCategory] = useState('All')
  const blogCategories = ['All', ...new Set(blogArticles.map((article) => article.category).filter(Boolean))]
  const filteredBlogArticles = blogArticles.filter((article) => {
    const matchesCategory = blogCategory === 'All' || article.category === blogCategory
    const searchText = `${article.title} ${article.excerpt} ${article.category}`.toLowerCase()
    return matchesCategory && searchText.includes(blogSearch.trim().toLowerCase())
  })

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 300)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    let frame = 0
    const updateActiveSection = () => {
      frame = 0
      const activationPoint = window.innerHeight * 0.38
      const sections = sectionRail.flatMap(({ id }) => {
        const element = document.getElementById(id)
        if (!element) return []
        const bounds = element.getBoundingClientRect()
        return [{ id, top: bounds.top, bottom: bounds.bottom }]
      })
      const active = sections.find(({ top, bottom }) => top <= activationPoint && bottom > activationPoint)
        ?? [...sections].sort((a, b) => Math.abs(a.top - activationPoint) - Math.abs(b.top - activationPoint))[0]
      const id = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
        ? 'contact'
        : active?.id ?? 'home'
      setActiveSection((current) => current === id ? current : id)
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }
    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('rohit-dev-theme')
    if (savedTheme === 'light') setTheme('light')
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('rohit-dev-theme', theme)
  }, [theme])

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--parallax-portal-x', `${x * 18}px`)
    event.currentTarget.style.setProperty('--parallax-portal-y', `${y * 14}px`)
    event.currentTarget.style.setProperty('--parallax-portrait-x', `${x * -10}px`)
    event.currentTarget.style.setProperty('--parallax-portrait-y', `${y * -7}px`)
  }

  const resetHeroPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--parallax-portal-x', '0px')
    event.currentTarget.style.setProperty('--parallax-portal-y', '0px')
    event.currentTarget.style.setProperty('--parallax-portrait-x', '0px')
    event.currentTarget.style.setProperty('--parallax-portrait-y', '0px')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')
    setFormStatus('')
    setIsSubmitting(true)
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: 'POST',
        body: new FormData(event.currentTarget),
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) {
        setFormError('Your message could not be sent. Please try again or email me directly.')
        return
      }
      setFormStatus('Thanks, your message has been sent.')
      setFormValues({ name: '', email: '', subject: '', message: '' })
    } catch {
      setFormError('Unable to send your message. Check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const closeMenu = () => setMenuOpen(false)
  const closeProjectDetails = useCallback(() => setSelectedProject(null), [])
  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="loading-screen"
            role="status"
            aria-label="Loading portfolio"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="loading-content">
              <div className="loading-status">
                <span className="loading-spinner" aria-hidden="true" />
                <span className="loading-label">Loading portfolio</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav-shell container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label={`${siteConfig.name} home`}><span className="brand-mark">A<span>D</span></span><span className="brand-name">{siteConfig.brand}</span></a>
          <div className={`nav-links${menuOpen ? ' nav-links--open' : ''}`}>
            {navigation.map(([label, id]) => {
              const NavigationIcon = navigationIcons[id]
              return (
                <a key={id} href={`#${id}`} className={activeSection === id ? 'nav-link nav-link--active' : 'nav-link'} aria-label={label} aria-current={activeSection === id ? 'location' : undefined} title={label} onClick={() => { setActiveSection(id); closeMenu() }}>
                  <NavigationIcon size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                  {activeSection === id && <motion.span layoutId="nav-indicator" className="nav-indicator" />}
                </a>
              )
            })}
            {mobileNavigation.map(([label, id]) => {
              const NavigationIcon = navigationIcons[id]
              return (
                <a key={id} href={`#${id}`} className={`nav-link nav-link--mobile-only${activeSection === id ? ' nav-link--active' : ''}`} aria-label={label} aria-current={activeSection === id ? 'location' : undefined} title={label} onClick={() => { setActiveSection(id); closeMenu() }}>
                  <NavigationIcon size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                </a>
              )
            })}
          </div>
          <div className="nav-utilities">
            <span className="availability-pill"><span aria-hidden="true" />Available for opportunities</span>
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-pressed={theme === 'light'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      <nav className="section-rail" aria-label="Portfolio sections">
        {sectionRail.map(({ id, label, icon: SectionIcon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeSection === id ? 'section-rail-link section-rail-link--active' : 'section-rail-link'}
            aria-label={label}
            aria-current={activeSection === id ? 'location' : undefined}
            title={label}
            onClick={() => { setActiveSection(id); closeMenu() }}
          >
            <SectionIcon size={17} strokeWidth={1.7} />
          </a>
        ))}
      </nav>

      <main id="main">
        <section id="home" className="hero-section section-anchor" onPointerMove={handleHeroPointerMove} onPointerLeave={resetHeroPointer}>
          <div className="hero-glow" />
          <div className="hero-grid container">
            <div className="hero-copy">
              <motion.div
                className="hero-intro"
                initial={reducedMotion ? false : 'hidden'}
                animate={reducedMotion ? undefined : 'visible'}
                variants={heroContainerVariants}
              >
                <motion.div className="eyebrow" variants={heroItemVariants}>👋 Hello, I’m</motion.div>
                <motion.h1 variants={heroItemVariants}><span className="hero-name-first">Anuj</span><span className="hero-name-last">Dhungel<span className="heading-period">.</span></span></motion.h1>
                <motion.p className="hero-tagline" variants={heroItemVariants}>Developer <span>·</span> Creator <span>·</span> Problem Solver</motion.p>
                <motion.p className="hero-description" variants={heroItemVariants}>I build innovative solutions and explore new technologies to make an impact.</motion.p>
                <motion.div className="hero-actions" variants={heroItemVariants}>
                  <a className="button button--primary" href="#projects">Explore My Work <ArrowRight size={15} /></a>
                  <a className="button button--quiet" href="#about"><Play size={15} /> About Me</a>
                </motion.div>
                <motion.div className="hero-bottom" variants={heroItemVariants}>
                  <div className="social-row" aria-label="Social profiles">
                    <SocialLink href={siteConfig.socials.github} label="GitHub"><Github size={17} /></SocialLink>
                    <SocialLink href={siteConfig.socials.linkedin} label="LinkedIn"><Linkedin size={17} /></SocialLink>
                    <SocialLink href={siteConfig.socials.instagram} label="Instagram"><Instagram size={17} /></SocialLink>
                    <SocialLink href={siteConfig.socials.facebook} label="Facebook"><Facebook size={17} /></SocialLink>
                  </div>
                </motion.div>
              </motion.div>
            </div>
            <Reveal className="hero-portrait" delay={0.14}>
              <div className="portrait-stage">
                <Image
                  className="hero-reference-image"
                  src="/images/home-portal.webp"
                  alt="Anuj Dhungel in a blue-lit portal and mountain scene"
                  fill
                  sizes="(max-width: 680px) 65vw, (max-width: 1000px) 45vw, 540px"
                  priority
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </Reveal>
          </div>
          <aside className="hero-float-panels container" aria-label="Profile highlights">
            <div className="hero-quote-card">
              <span className="hero-quote-mark" aria-hidden="true">“</span>
              <p>Dream Big<br />Code Better</p>
              <cite>— Anuj Dhungel</cite>
            </div>
            <div className="hero-stats-card">
              <div><FolderKanban size={18} /><p><strong>{siteConfig.projects.length}+</strong><span>Projects</span></p></div>
              <div><GraduationCap size={19} /><p><strong>1+</strong><span>Years Learning</span></p></div>
              <div><span className="curiosity-heart" aria-hidden="true">∞</span><p><strong>∞</strong><span>Curiosity</span></p></div>
            </div>
            <div className="hero-availability-card"><span aria-hidden="true" />Available for opportunities</div>
          </aside>
          <div className="hero-featured-projects container" aria-label="Featured projects">
            <div className="hero-featured-heading">
              <span className="hero-featured-mark" aria-hidden="true" />
              <h2>Featured Projects</h2>
            </div>
            <div className="hero-featured-grid">
              {siteConfig.projects.map((project) => {
                const projectId = `project-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
                return (
                  <a className="hero-featured-card" href={`#${projectId}`} key={project.name}>
                    <span className="hero-featured-image"><ProjectPreview name={project.name} image={project.previewImage} /></span>
                    <span className="hero-featured-info"><strong>{project.name}</strong><span>{project.subtitle}</span></span>
                    <span className="hero-featured-arrow" aria-hidden="true"><ArrowRight size={15} /></span>
                  </a>
                )
              })}
            </div>
          </div>
          <a className="scroll-cue" href="#about"><span>About</span><ArrowDown size={14} /></a>
        </section>

        <section id="about" className="section section-about section-anchor">
          <div className="container">
            <Reveal><div className="section-kicker">01 — A LITTLE ABOUT ME</div></Reveal>
            <div className="about-grid">
              <Reveal className="about-visual-wrap">
                <div className="about-visual">
                  <div className="about-orbital" aria-hidden="true"><span /><i /><b /></div>
                  <ProfileVisual compact />
                </div>
              </Reveal>
              <Reveal className="about-copy" delay={0.08}>
                <p className="section-overline">Get to know the person behind the projects.</p>
                <h2>Beyond The Code.</h2>
                <p className="body-copy">Hello! I’m Anuj Dhungel, an IT student, developer and technology enthusiast passionate about building meaningful digital experiences.</p>
                <p className="body-copy">I enjoy exploring new technologies, solving real-world problems and transforming ideas into practical solutions.</p>
                <p className="body-copy">My interests include web development, artificial intelligence, automation, backend systems and database technologies.</p>
                <p className="body-copy">I believe that learning never stops, and every project is an opportunity to improve, experiment and create something meaningful.</p>
                <a className="text-link" href="#education">Education <ArrowRight size={15} /></a>
              </Reveal>
            </div>
            <div className="about-info-grid">
              <article><GraduationCap size={20} /><h3>Education</h3><p>BSc IT at Medhavi College</p></article>
              <article><Braces size={20} /><h3>Development</h3><p>Web development, AI, automation, backend systems and databases.</p></article>
              <article><Compass size={20} /><h3>Interests</h3><p>Technology, cricket, music, travel, problem solving.</p></article>
              <article><Lightbulb size={20} /><h3>Personal Philosophy</h3><p>Learning never stops; every project is an opportunity to grow.</p></article>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-skills section-anchor">
          <div className="container">
            <Reveal>
              <div className="section-heading-row skills-heading-row">
                <div>
                  <div className="section-kicker">02 / Skills</div>
                  <h2 className="section-title">My Digital <span>Toolkit.</span></h2>
                  <p className="section-intro">Technologies and tools I use to transform ideas into reality.</p>
                </div>
                <SkillsIllustration />
              </div>
            </Reveal>
            <div className="skills-grid">
              {skillGroups.map((group, groupIndex) => {
                const SkillIcon = skillIcons[groupIndex] ?? Sparkles
                return (
                  <Reveal key={group.title} delay={groupIndex * 0.08}>
                    <TiltCard className="skill-card">
                      <div className="skill-card-top"><span className="skill-index">0{groupIndex + 1}</span></div>
                      <div className={`skill-art skill-art--${groupIndex + 1}`}>
                        {groupIndex === 0 && <><i /><i /><i /></>}
                        <SkillIcon size={68} strokeWidth={1.8} />
                        {groupIndex === 1 && <Settings className="skill-gear" size={36} strokeWidth={2.2} />}
                      </div>
                      <h3>{group.title}</h3>
                      <p className="skill-description">{group.description}</p>
                      <div className="skill-tags">{group.items.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
                      <div className="card-sheen" />
                    </TiltCard>
                  </Reveal>
                )
              })}
            </div>
            <div className="skills-footnote" aria-label="Keep learning, keep building, keep growing">
              <span>Keep learning</span><i /><span>Keep building</span><i /><span>Keep growing</span>
              <b aria-hidden="true" />
            </div>
          </div>
        </section>

        <section id="projects" className="section section-projects section-anchor">
          <div className="container">
            <Reveal>
              <div className="section-heading-row projects-heading">
                <div><div className="section-kicker">03 / Projects</div><h2 className="section-title">Things I’ve <span>Built.</span></h2><p className="section-intro">A collection of ideas, experiments and real-world solutions I’ve built.</p></div>
              </div>
            </Reveal>
            <div className="projects-grid">
              {siteConfig.projects.map((project, index) => (
                <Reveal key={project.name} className={project.featured ? 'project-reveal project-reveal--featured' : 'project-reveal'} delay={index * 0.06}>
                  <TiltCard
                    id={`project-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className={`project-card${project.featured ? ' project-card--featured' : ''}`}
                  >
                    <div className="project-details">
                      <div className="project-card-heading-row">
                        <span className="project-category"><i aria-hidden="true">{projectCategories[index % projectCategories.length].icon}</i>{projectCategories[index % projectCategories.length].label}</span>
                        <button className="project-open-button" type="button" onClick={() => setSelectedProject(project)} aria-label={`View ${project.name} details`}><ArrowUpRight size={19} /></button>
                      </div>
                      <h3 className="project-card-name">{project.name}</h3>
                      {'status' in project && <p className="project-status">Status: {project.status}</p>}
                      <p className="project-description">{project.description}</p>
                      <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                      <div className="project-art"><ProjectPreview name={project.name} image={project.previewImage} /></div>
                    </div>
                    <div className="card-sheen" />
                  </TiltCard>
                </Reveal>
              ))}
            </div>
            <div className="projects-footer">
              <span aria-hidden="true" />
              <a href={siteConfig.socials.github} target="_blank" rel="noreferrer">View All Projects <ArrowRight size={18} /></a>
              <span aria-hidden="true" />
            </div>
          </div>
        </section>

        <section id="blog" className="section section-blog section-anchor">
          <div className="container">
            <Reveal>
              <div className="section-heading-row blog-heading">
                <div>
                  <div className="section-kicker">04 / Blog</div>
                  <h2 className="section-title">Thoughts, Experiments<br /><span>&amp; Insights.</span></h2>
                </div>
                <p className="section-intro">Sharing what I learn along the way.</p>
              </div>
              <p className="blog-intro">Welcome to my blog! This is where I share my journey as a developer, explore new technologies, document my learning experiences, and write about the things I build.</p>
              <p className="blog-intro">From web development and artificial intelligence to Linux, automation, and software engineering, I share practical knowledge, technical discoveries, and lessons learned along the way.</p>
            </Reveal>

            <Reveal className="blog-topics-wrap" delay={0.06}>
              <h3 className="blog-subheading">Featured Topics</h3>
              <div className="blog-topic-grid">
                {featuredTopics.map(([title, description], index) => (
                  <div className="blog-topic" key={title}>
                    <span className="blog-topic-number">0{index + 1}</span>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="blog-articles-wrap" delay={0.08}>
              <h3 className="blog-subheading">Latest Articles</h3>
              <div className="blog-controls">
                <label className="blog-search">
                  <Search size={16} aria-hidden="true" />
                  <input type="search" value={blogSearch} onChange={(event) => setBlogSearch(event.target.value)} placeholder="Search published articles" aria-label="Search published articles" />
                </label>
                <div className="blog-filters" aria-label="Filter articles by category">
                  {blogCategories.map((category) => (
                    <button key={category} type="button" className={blogCategory === category ? 'blog-filter blog-filter--active' : 'blog-filter'} aria-pressed={blogCategory === category} onClick={() => setBlogCategory(category)}>
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <div className="blog-articles">
                {filteredBlogArticles.length ? filteredBlogArticles.map((article, index) => (
                  <article className="blog-card" key={article.slug}>
                    <span className="blog-article-number">{String(index + 1).padStart(2, '0')}</span>
                    {article.image && (
                      <a className="blog-card-image-link" href={`/blog/${article.slug}/`} aria-label={article.title}>
                        <Image
                          className="blog-card-image"
                          src={article.image}
                          alt={article.imageAlt || article.title}
                          fill
                          sizes="(max-width: 600px) 104px, 150px"
                        />
                      </a>
                    )}
                    <div>
                      <h4><a href={`/blog/${article.slug}/`}>{article.title}</a></h4>
                      <p>{article.excerpt}</p>
                      <span className="blog-category">
                        {article.category && `${article.category} · `}
                        {new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.date))}
                      </span>
                    </div>
                    <ArrowUpRight className="blog-card-arrow" size={18} aria-hidden="true" />
                  </article>
                )) : <p className="blog-empty">{blogArticles.length ? 'No articles match your search.' : 'No published articles yet. Check back soon.'}</p>}
              </div>
              <a className="text-link blog-all-link" href="/blog/">Browse all articles <ArrowRight size={15} /></a>
            </Reveal>

            <Reveal className="blog-next" delay={0.1}>
              <h3>What’s Next?</h3>
              <p>Technology never stops evolving, and neither does learning. I’ll continue sharing my experiments, projects, discoveries, and experiences as I grow as a developer.</p>
              <strong>Keep learning. Keep building. Keep exploring.</strong>
            </Reveal>
          </div>
        </section>

        <section id="beyond" className="section section-beyond section-anchor">
          <div className="container">
            <Reveal>
              <div className="interests-heading">
                <div className="section-kicker"><Sparkles size={15} /> 05 / Interests</div>
                <h2 className="section-title">Curious by <span>nature.</span></h2>
                <i aria-hidden="true" />
              </div>
            </Reveal>
            <div className="interests-explorer">
              <div className="interests-column">
                {interests.slice(0, 4).map((interest, index) => {
                  const InterestIcon = interest.icon
                  return <Reveal key={interest.name} delay={index * 0.04}><TiltCard className="interest-card">
                    <div className="interest-icon"><InterestIcon size={31} strokeWidth={1.8} /></div><div className="interest-copy"><h3>{interest.name}</h3></div><ArrowRight className="interest-arrow" size={20} />
                  </TiltCard></Reveal>
                })}
              </div>
              <div className="interests-orbit" aria-hidden="true">
                <div className="interests-orbit-ring"><span>Things<br />I Love</span><i /></div>
              </div>
              <div className="interests-column">
                {interests.slice(4).map((interest, index) => {
                  const InterestIcon = interest.icon
                  return <Reveal key={interest.name} delay={(index + 4) * 0.04}><TiltCard className="interest-card">
                    <div className="interest-icon"><InterestIcon size={31} strokeWidth={1.8} /></div><div className="interest-copy"><h3>{interest.name}</h3></div><ArrowRight className="interest-arrow" size={20} />
                  </TiltCard></Reveal>
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="section section-education section-anchor">
          <div className="container education-grid">
            <Reveal><div className="section-kicker">06 — EXPERIENCE &amp; LEARNING JOURNEY</div><h2 className="section-title">Always<br /><span>Evolving.</span></h2><p className="education-lede">My journey is built around continuous learning and practical experimentation.</p></Reveal>
            <div className="timeline">
              {[...education].reverse().map((item, index) => <Reveal key={item.degree} delay={index * 0.06}><div className="timeline-item"><span className={`timeline-marker${index === education.length - 1 ? ' timeline-marker--active' : ''}`} /><div className="timeline-text"><span className="timeline-period">{item.period || 'Academic journey'}</span><h3>{item.degree}</h3><p>{item.school}</p></div></div></Reveal>)}
              {learningMilestones.map((item, index) => <Reveal key={item.title} delay={(education.length + index) * 0.06}><div className="timeline-item"><span className="timeline-marker" /><div className="timeline-text"><span className="timeline-period">Learning &amp; exploration</span><h3>{item.title}</h3><p>{item.description}</p></div></div></Reveal>)}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact section-anchor">
          <div className="contact-orb contact-orb--one" /><div className="contact-orb contact-orb--two" />
          <div className="container">
            <Reveal>
              <div className="contact-section-heading">
                <div className="section-kicker contact-kicker"><span className="contact-kicker-dot" />07 / Contact</div>
                <h2>Get In <span>Touch</span></h2>
                <p>Have a project in mind? Let’s connect and make it happen together.</p>
                <i aria-hidden="true" />
              </div>
            </Reveal>
            <div className="contact-grid">
              <Reveal className="contact-copy contact-information-panel">
                <div className="contact-information-chip">Contact Information</div>
                <h3>Let’s Talk</h3>
                <p>Whether you have a project idea, collaboration opportunity or simply want to connect, my inbox is always open.</p>
                <div className="contact-info-list">
                  {siteConfig.email && <a href={`mailto:${siteConfig.email}`} className="contact-info-card"><Mail size={25} /><span><strong>Email Me</strong><small>{siteConfig.email}</small></span><ArrowRight size={17} /></a>}
                  <div className="contact-info-card"><MessageSquare size={25} /><span><strong>Let’s Connect</strong><small>Follow me on social media</small></span><ArrowRight size={17} /></div>
                </div>
                <div className="contact-socials">
                  <SocialLink href={siteConfig.socials.github} label="GitHub"><Github size={17} /></SocialLink>
                  <SocialLink href={siteConfig.socials.linkedin} label="LinkedIn"><Linkedin size={17} /></SocialLink>
                  <SocialLink href={siteConfig.socials.instagram} label="Instagram"><Instagram size={17} /></SocialLink>
                  <SocialLink href={siteConfig.socials.facebook} label="Facebook"><Facebook size={17} /></SocialLink>
                </div>
              </Reveal>
              <Reveal className="contact-form-wrap" delay={0.1}>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form-heading"><MessageSquare size={35} /><div><h3>Send a Message</h3><p>I’d love to hear from you. Let’s build something great together!</p></div></div>
                  <div className="form-honeypot" aria-hidden="true">
                    <label htmlFor="website">Leave this field empty</label>
                    <input id="website" name="_gotcha" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="form-row">
                    <label className="contact-field"><UserRound size={22} /><span>Your name</span><input name="name" autoComplete="name" placeholder="How should I call you?" required minLength={2} maxLength={80} value={formValues.name} onChange={(event) => setFormValues({ ...formValues, name: event.target.value })} /></label>
                    <label className="contact-field"><Mail size={22} /><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} value={formValues.email} onChange={(event) => setFormValues({ ...formValues, email: event.target.value })} /></label>
                  </div>
                  <label className="contact-field"><Braces size={22} /><span>Subject</span><input name="subject" placeholder="What’s on your mind?" required minLength={2} maxLength={120} value={formValues.subject} onChange={(event) => setFormValues({ ...formValues, subject: event.target.value })} /></label>
                  <label className="contact-field contact-field--message"><MessageSquare size={22} /><span>Message</span><textarea name="message" rows={4} placeholder="Tell me a little about it..." required minLength={10} maxLength={3000} value={formValues.message} onChange={(event) => setFormValues({ ...formValues, message: event.target.value })} /></label>
                  <button className="button button--primary form-submit" type="submit" disabled={isSubmitting}>
                    <Send size={18} /> {isSubmitting ? 'Sending...' : 'Send Message'} <ArrowRight size={18} />
                  </button>
                  <AnimatePresence mode="wait">
                    {formError && <motion.p role="alert" className="form-feedback form-feedback--error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{formError}</motion.p>}
                    {formStatus && <motion.p role="status" className="form-feedback" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{formStatus}</motion.p>}
                  </AnimatePresence>
                  <p className="form-note">Messages are handled by Formspree and emailed to the portfolio owner.</p>
                </form>
              </Reveal>
            </div>
            <div className="contact-social-footer"><span /><p>Or simply reach out through my social media</p><span /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">A<span>D</span></span><span className="brand-name">{siteConfig.brand}</span></a>
          <p>Building ideas. Exploring possibilities. Creating impact.</p>
          <div className="footer-socials"><SocialLink href={siteConfig.socials.github} label="GitHub"><Github size={16} /></SocialLink><SocialLink href={siteConfig.socials.linkedin} label="LinkedIn"><Linkedin size={16} /></SocialLink><SocialLink href={siteConfig.socials.instagram} label="Instagram"><Instagram size={16} /></SocialLink><SocialLink href={siteConfig.socials.facebook} label="Facebook"><Facebook size={16} /></SocialLink></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Anuj Dhungel. All rights reserved.</span><div>{navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}</div><a className="back-top" href="#home" aria-label="Back to top"><ArrowDown size={15} /></a></div>
      </footer>
      <AnimatePresence>
        {selectedProject && <ProjectDetailsDialog key={selectedProject.name} project={selectedProject} onClose={closeProjectDetails} />}
      </AnimatePresence>
    </>
  )
}

export default App
