'use client'

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Braces, Compass, Facebook, Github, Instagram, Lightbulb,
  Linkedin, Menu, Moon, Music2, Send, Sparkles, Sun, X,
} from 'lucide-react'
import Image from 'next/image'
import { education, siteConfig, skillGroups } from '../config'
import type { BlogSummary } from '../lib/blog'

const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'],
  ['Projects', 'projects'], ['Blog', 'blog'], ['Beyond Tech', 'beyond'], ['Contact', 'contact'],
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
  { name: 'Music', icon: Music2 },
  { name: 'Cricket', icon: Sparkles },
  { name: 'Travelling', icon: Compass },
  { name: 'Continuous learning', icon: Braces },
]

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
            alt="Portrait of Rohit Dhungel"
            width={768}
            height={1024}
            sizes={compact ? '128px' : '(max-width: 680px) 180px, 266px'}
            loading={compact ? 'lazy' : 'eager'}
            fetchPriority={compact ? 'auto' : 'high'}
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
        {imageFailed && <div className="profile-placeholder" aria-label="Portrait not provided"><span>RD</span></div>}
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
          <h3>Key features</h3>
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

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 300)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] },
    )
    navigation.forEach(([, id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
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
          <a className="brand" href="#home" onClick={closeMenu} aria-label={`${siteConfig.name} home`}><span className="brand-mark">R<span>.</span></span><span className="brand-name">{siteConfig.brand}</span></a>
          <div className={`nav-links${menuOpen ? ' nav-links--open' : ''}`}>
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'nav-link nav-link--active' : 'nav-link'} onClick={closeMenu}>
                {label}{activeSection === id && <motion.span layoutId="nav-indicator" className="nav-indicator" />}
              </a>
            ))}
            <a className="nav-link" href="/about-rohit-dhungel/" onClick={closeMenu}>Profile</a>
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
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero-section section-anchor">
          <div className="hero-glow" />
          <div className="hero-grid container">
            <div className="hero-copy">
              <motion.div
                className="hero-intro"
                initial={reducedMotion ? false : 'hidden'}
                animate={reducedMotion ? undefined : 'visible'}
                variants={heroContainerVariants}
              >
                <motion.div className="eyebrow" variants={heroItemVariants}>Software Developer | IT Student | Tech Enthusiast</motion.div>
                <motion.h1 variants={heroItemVariants}>Rohit<br />Dhungel<span className="heading-period">.</span></motion.h1>
                <motion.p className="hero-tagline" variants={heroItemVariants}>I build software with JavaScript, Python, PHP, and SQL.</motion.p>
                <motion.p className="hero-description" variants={heroItemVariants}>I’m studying Information Technology at Medhavi College in Nepal and building frontend and backend software projects. My interests include artificial intelligence, automation, databases, Linux, and Ubuntu.</motion.p>
                <motion.div className="hero-actions" variants={heroItemVariants}>
                  <a className="button button--primary" href="#projects">Projects <ArrowDown size={15} /></a>
                  <a className="button button--quiet" href="/about-rohit-dhungel/">About Rohit <ArrowUpRight size={14} /></a>
                  <a className="button button--quiet" href="#contact">Contact <ArrowUpRight size={15} /></a>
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
                <ProfileVisual />
              </div>
            </Reveal>
          </div>
          <a className="scroll-cue" href="#about"><span>About</span><ArrowDown size={14} /></a>
        </section>

        <section id="about" className="section section-about section-anchor">
          <div className="container">
            <Reveal><div className="section-kicker">01 — A LITTLE ABOUT ME</div></Reveal>
            <div className="about-grid">
              <Reveal className="about-visual-wrap">
                <div className="about-visual">
                  <ProfileVisual compact />
                </div>
              </Reveal>
              <Reveal className="about-copy" delay={0.08}>
                <p className="section-overline">About</p>
                <h2>A little about me.</h2>
                <p className="body-copy">I’m Rohit Dhungel, an IT student in Nepal currently pursuing a Bachelor of Science in Information Technology at Medhavi College. I enjoy frontend and backend development and building practical software.</p>
                <p className="body-copy">My interests include Python and JavaScript development, artificial intelligence, automation, Linux and Ubuntu, API development, and database systems. I’m always looking for something new to understand—and a useful way to put it into practice.</p>
                <a className="text-link" href="#education">Education <ArrowRight size={15} /></a>
                <a className="text-link" href="/about-rohit-dhungel/">Read my full profile <ArrowUpRight size={15} /></a>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-skills section-anchor">
          <div className="container">
            <Reveal>
              <div className="section-heading-row">
                <div><div className="section-kicker">02 / Skills</div><h2 className="section-title">Tools I use<br /><span>and explore.</span></h2></div>
              </div>
            </Reveal>
            <div className="skills-grid">
              {skillGroups.map((group, groupIndex) => (
                <Reveal key={group.title} delay={groupIndex * 0.08}>
                  <TiltCard className="skill-card">
                    <div className="skill-card-top"><span className="skill-index">0{groupIndex + 1} —</span></div>
                    <h3>{group.title}</h3>
                    <p className="skill-description">{group.description}</p>
                    <div className="skill-tags">{group.items.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
                    <div className="card-sheen" />
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section section-projects section-anchor">
          <div className="container">
            <Reveal>
              <div className="section-heading-row projects-heading">
                <div><div className="section-kicker">03 / Projects</div><h2 className="section-title">Selected work.</h2></div>
              </div>
            </Reveal>
            <div className="projects-grid">
              {siteConfig.projects.map((project, index) => (
                <Reveal key={project.name} className={project.featured ? 'project-reveal project-reveal--featured' : 'project-reveal'} delay={index * 0.06}>
                  <TiltCard
                    id={`project-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className={`project-card${project.featured ? ' project-card--featured' : ''}`}
                  >
                    <div className="project-art"><ProjectPreview name={project.name} image={project.previewImage} /></div>
                    <div className="project-details">
                      <div className="project-title-line"><div><p>{project.subtitle}</p><h3>{project.name}</h3></div><div className="project-links">{project.url && <a href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}><Github size={17} /></a>}{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}><ArrowUpRight size={17} /></a>}</div></div>
                      {'status' in project && <p className="project-status">Status: {project.status}</p>}
                      <p className="project-description">{project.description}</p>
                      <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                      <button className="project-detail-button" type="button" onClick={() => setSelectedProject(project)}>
                        View project details <ArrowUpRight size={15} />
                      </button>
                    </div>
                    <div className="card-sheen" />
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="blog" className="section section-blog section-anchor">
          <div className="container">
            <Reveal>
              <div className="section-heading-row blog-heading">
                <div>
                  <div className="section-kicker">04 / Blog</div>
                  <h2 className="section-title">My <span>Blog.</span></h2>
                </div>
                <p className="section-intro">Thoughts, Tutorials &amp; Technical Insights</p>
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
              <div className="blog-articles">
                {blogArticles.length ? blogArticles.map((article, index) => (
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
                )) : <p className="blog-empty">No published articles yet. Check back soon.</p>}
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
              <div className="beyond-header">
                <div><div className="section-kicker">05 / Outside work</div><h2 className="section-title">Beyond tech.</h2></div>
              </div>
            </Reveal>
            <div className="interest-grid">
              {interests.map((interest, index) => {
                const InterestIcon = interest.icon
                return <Reveal key={interest.name} delay={index * 0.03}><TiltCard className="interest-card">
                  <div className="interest-icon"><InterestIcon size={18} strokeWidth={1.6} /></div><div className="interest-copy"><h3>{interest.name}</h3></div>
                </TiltCard></Reveal>
              })}
            </div>
          </div>
        </section>

        <section id="education" className="section section-education section-anchor">
          <div className="container education-grid">
            <Reveal><div className="section-kicker">06 — THE LEARNING PATH</div><h2 className="section-title">A foundation<br />for <span>what’s next.</span></h2><p className="education-lede">Every step so far has added a new perspective and another reason to keep learning.</p></Reveal>
            <div className="timeline">
              {education.map((item, index) => <Reveal key={item.degree} delay={index * 0.08}><div className="timeline-item"><span className={`timeline-marker${index === 0 ? ' timeline-marker--active' : ''}`} /><div className="timeline-text"><span className="timeline-period">{item.period || 'Education'}</span><h3>{item.degree}</h3><p>{item.school}</p></div></div></Reveal>)}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact section-anchor">
          <div className="contact-orb contact-orb--one" /><div className="contact-orb contact-orb--two" />
          <div className="container">
            <Reveal><div className="section-kicker">07 / Contact</div></Reveal>
            <div className="contact-grid">
              <Reveal className="contact-copy">
                <h2>Get in touch.</h2>
                <p>I’m always interested in connecting with people, exploring new ideas, and discussing technology.</p>
                {siteConfig.email && <a href={`mailto:${siteConfig.email}`} className="contact-email">{siteConfig.email}<ArrowUpRight size={15} /></a>}
                <div className="contact-socials">
                  <SocialLink href={siteConfig.socials.github} label="GitHub"><Github size={17} /></SocialLink>
                  <SocialLink href={siteConfig.socials.linkedin} label="LinkedIn"><Linkedin size={17} /></SocialLink>
                  <SocialLink href={siteConfig.socials.instagram} label="Instagram"><Instagram size={17} /></SocialLink>
                  <SocialLink href={siteConfig.socials.facebook} label="Facebook"><Facebook size={17} /></SocialLink>
                </div>
              </Reveal>
              <Reveal className="contact-form-wrap" delay={0.1}>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <label>Your name<input name="name" autoComplete="name" placeholder="How should I call you?" required minLength={2} maxLength={80} value={formValues.name} onChange={(event) => setFormValues({ ...formValues, name: event.target.value })} /></label>
                    <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} value={formValues.email} onChange={(event) => setFormValues({ ...formValues, email: event.target.value })} /></label>
                  </div>
                  <label>Subject<input name="subject" placeholder="What’s on your mind?" required minLength={2} maxLength={120} value={formValues.subject} onChange={(event) => setFormValues({ ...formValues, subject: event.target.value })} /></label>
                  <label>Message<textarea name="message" rows={4} placeholder="Tell me a little about it..." required minLength={10} maxLength={3000} value={formValues.message} onChange={(event) => setFormValues({ ...formValues, message: event.target.value })} /></label>
                  <button className="button button--primary form-submit" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send message'} <Send size={15} />
                  </button>
                  <AnimatePresence mode="wait">
                    {formError && <motion.p role="alert" className="form-feedback form-feedback--error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{formError}</motion.p>}
                    {formStatus && <motion.p role="status" className="form-feedback" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{formStatus}</motion.p>}
                  </AnimatePresence>
                  <p className="form-note">Messages are handled by Formspree and emailed to Rohit.</p>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">R<span>.</span></span><span className="brand-name">{siteConfig.brand}</span></a>
          <p>Designed &amp; built with curiosity by Rohit Dhungel.</p>
          <div className="footer-socials"><SocialLink href={siteConfig.socials.github} label="GitHub"><Github size={16} /></SocialLink><SocialLink href={siteConfig.socials.linkedin} label="LinkedIn"><Linkedin size={16} /></SocialLink><SocialLink href={siteConfig.socials.instagram} label="Instagram"><Instagram size={16} /></SocialLink><SocialLink href={siteConfig.socials.facebook} label="Facebook"><Facebook size={16} /></SocialLink></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Rohit Dhungel</span><div>{navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}<a href="/about-rohit-dhungel/">Profile</a></div><a className="back-top" href="#home" aria-label="Back to top"><ArrowDown size={15} /></a></div>
      </footer>
      <AnimatePresence>
        {selectedProject && <ProjectDetailsDialog key={selectedProject.name} project={selectedProject} onClose={closeProjectDetails} />}
      </AnimatePresence>
    </>
  )
}

export default App
