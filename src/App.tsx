import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Braces, Compass, Github, Lightbulb,
  Linkedin, Menu, Moon, Music2, Send, Sparkles, Sun, X,
} from 'lucide-react'
import { education, siteConfig, skillGroups } from './config'

const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'],
  ['Projects', 'projects'], ['Beyond Tech', 'beyond'], ['Contact', 'contact'],
] as const

const interests = [
  { name: 'Technology', icon: Lightbulb },
  { name: 'Music', icon: Music2 },
  { name: 'Cricket', icon: Sparkles },
  { name: 'Travelling', icon: Compass },
  { name: 'Continuous learning', icon: Braces },
]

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
          <img
            src={siteConfig.profileImage}
            alt="Portrait of Rohit Dhungel"
            onError={() => setImageFailed(true)}
          />
        )}
        {imageFailed && <div className="profile-placeholder" aria-label="Portrait not provided"><span>RD</span></div>}
      </div>
    </div>
  )
}

function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <article className={`tilt-card ${className}`}>{children}</article>
}

function ProjectPreview({ image, name }: { image: string; name: string }) {
  const [imageFailed, setImageFailed] = useState(false)
  if (image && !imageFailed) {
    return <img className="project-screenshot" src={image} alt="" loading="lazy" onError={() => setImageFailed(true)} />
  }
  return <div className="project-preview">{name}</div>
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (
    window.localStorage.getItem('rohit-dev-theme') === 'light' ? 'light' : 'dark'
  ))
  const [formStatus, setFormStatus] = useState('')
  const [formError, setFormError] = useState('')
  const [formValues, setFormValues] = useState({ name: '', email: '', subject: '', message: '' })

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
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('rohit-dev-theme', theme)
  }, [theme])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')
    setFormStatus('')
    if (!siteConfig.email) {
      setFormError('Contact email is not configured yet. Please use the social links or add an email in src/config.ts.')
      return
    }
    const subject = encodeURIComponent(formValues.subject)
    const body = encodeURIComponent(`From: ${formValues.name} (${formValues.email})\n\n${formValues.message}`)
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setFormStatus('Your email app should open with the message ready to send.')
    setFormValues({ name: '', email: '', subject: '', message: '' })
  }

  const closeMenu = () => setMenuOpen(false)
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav-shell container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Rohit.dev home"><span className="brand-mark">R<span>.</span></span><span className="brand-name">{siteConfig.brand}</span></a>
          <div className={`nav-links${menuOpen ? ' nav-links--open' : ''}`}>
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'nav-link nav-link--active' : 'nav-link'} onClick={closeMenu}>
                {label}{activeSection === id && <motion.span layoutId="nav-indicator" className="nav-indicator" />}
              </a>
            ))}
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
              <Reveal>
                <div className="eyebrow">BSc IT student · Technology enthusiast</div>
                <h1>Rohit<br />Dhungel<span className="heading-period">.</span></h1>
                <p className="hero-tagline">I build things and learn how they work.</p>
                <p className="hero-description">I’m a BSc IT student and technology enthusiast passionate about software development, artificial intelligence, web technologies, and building meaningful digital experiences.</p>
                <div className="hero-actions">
                  <a className="button button--primary" href="#projects">Projects <ArrowDown size={15} /></a>
                  <a className="button button--quiet" href="#contact">Contact <ArrowUpRight size={15} /></a>
                </div>
                <div className="hero-bottom">
                  <div className="social-row" aria-label="Social profiles">
                    <SocialLink href={siteConfig.socials.github} label="GitHub"><Github size={17} /></SocialLink>
                    <SocialLink href={siteConfig.socials.linkedin} label="LinkedIn"><Linkedin size={17} /></SocialLink>
                  </div>
                </div>
              </Reveal>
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
                <p className="body-copy">I’m Rohit Dhungel, currently pursuing a Bachelor of Science in Information Technology at Medhavi College. I enjoy exploring technology, developing software, and understanding how intelligent systems work.</p>
                <p className="body-copy">My interests include web development, artificial intelligence, automation, Linux, and modern software engineering. I’m always looking for something new to understand—and a useful way to put it into practice.</p>
                <a className="text-link" href="#education">Education <ArrowRight size={15} /></a>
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
                    <div className="skill-card-top"><span className="skill-index">0{groupIndex + 1}</span></div>
                    <h3>{group.title}</h3>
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
                  <TiltCard className={`project-card${project.featured ? ' project-card--featured' : ''}`}>
                    <div className="project-art"><ProjectPreview name={project.name} image={project.previewImage} /></div>
                    <div className="project-details">
                      <div className="project-title-line"><div><p>{project.subtitle}</p><h3>{project.name}</h3></div><div className="project-links">{project.url && <a href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}><Github size={17} /></a>}{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}><ArrowUpRight size={17} /></a>}</div></div>
                      <p className="project-description">{project.description}</p>
                      <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                    </div>
                    <div className="card-sheen" />
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="beyond" className="section section-beyond section-anchor">
          <div className="container">
            <Reveal>
              <div className="beyond-header">
                <div><div className="section-kicker">04 / Outside work</div><h2 className="section-title">Beyond tech.</h2></div>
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
            <Reveal><div className="section-kicker">05 — THE LEARNING PATH</div><h2 className="section-title">A foundation<br />for <span>what’s next.</span></h2><p className="education-lede">Every step so far has added a new perspective and another reason to keep learning.</p></Reveal>
            <div className="timeline">
              {education.map((item, index) => <Reveal key={item.degree} delay={index * 0.08}><div className="timeline-item"><span className={`timeline-marker${index === 0 ? ' timeline-marker--active' : ''}`} /><div className="timeline-text"><span className="timeline-period">{item.period || 'Education'}</span><h3>{item.degree}</h3><p>{item.school}</p></div></div></Reveal>)}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact section-anchor">
          <div className="contact-orb contact-orb--one" /><div className="contact-orb contact-orb--two" />
          <div className="container">
            <Reveal><div className="section-kicker">06 / Contact</div></Reveal>
            <div className="contact-grid">
              <Reveal className="contact-copy">
                <h2>Get in touch.</h2>
                <p>I’m always interested in connecting with people, exploring new ideas, and discussing technology.</p>
                {siteConfig.email && <a href={`mailto:${siteConfig.email}`} className="contact-email">{siteConfig.email}<ArrowUpRight size={15} /></a>}
                <div className="contact-socials">
                  <SocialLink href={siteConfig.socials.github} label="GitHub"><Github size={17} /></SocialLink>
                  <SocialLink href={siteConfig.socials.linkedin} label="LinkedIn"><Linkedin size={17} /></SocialLink>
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
                  <button className="button button--primary form-submit" type="submit">Prepare message <Send size={15} /></button>
                  <AnimatePresence mode="wait">
                    {formError && <motion.p role="alert" className="form-feedback form-feedback--error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{formError}</motion.p>}
                    {formStatus && <motion.p role="status" className="form-feedback" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{formStatus}</motion.p>}
                  </AnimatePresence>
                  <p className="form-note">Your message opens in your email app—nothing is sent or stored on this site.</p>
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
          <div className="footer-socials"><SocialLink href={siteConfig.socials.github} label="GitHub"><Github size={16} /></SocialLink><SocialLink href={siteConfig.socials.linkedin} label="LinkedIn"><Linkedin size={16} /></SocialLink></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Rohit Dhungel</span><div>{navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}</div><a className="back-top" href="#home" aria-label="Back to top"><ArrowDown size={15} /></a></div>
      </footer>
    </>
  )
}

export default App
