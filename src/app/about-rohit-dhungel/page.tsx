import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { siteConfig } from '../../config'
import { personSchema } from '../../lib/person'
import { absoluteUrl, personId, websiteId } from '../../lib/site'

const canonical = absoluteUrl('/about-rohit-dhungel/')
const description =
  'Rohit Dhungel is a software developer and technology enthusiast pursuing BSc Information Technology at Medhavi College in Nepal. Explore his education, skills, projects, and interests.'
const profileProjects = siteConfig.projects.filter((project) => project.name === 'JARVIS' || project.name === 'SkillPath')
const educationHistory = [
  { degree: 'BSc Information Technology', school: 'Medhavi College', status: 'Currently pursuing' },
  { degree: '+2 Business Studies', school: 'Liverpool International College', status: 'Completed' },
  { degree: 'SEE', school: 'Bhimeshwor Academy', status: 'Completed' },
]
const socialProfiles = [
  { name: 'GitHub', url: siteConfig.socials.github },
  { name: 'Instagram', url: siteConfig.socials.instagram },
  { name: 'Facebook', url: siteConfig.socials.facebook },
].filter((profile) => profile.url.length > 0)

export const metadata: Metadata = {
  title: 'Rohit Dhungel – Software Developer, IT Student & Tech Enthusiast',
  description,
  alternates: { canonical },
  authors: [{ name: 'Rohit Dhungel', url: canonical }],
  openGraph: {
    type: 'website',
    url: canonical,
    siteName: 'ROHIT.DEV',
    title: 'Rohit Dhungel – Software Developer, IT Student & Tech Enthusiast',
    description,
    images: [{
      url: absoluteUrl(siteConfig.profileImage),
      width: 768,
      height: 1024,
      alt: 'Portrait of Rohit Dhungel',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rohit Dhungel – Software Developer, IT Student & Tech Enthusiast',
    description,
    images: [absoluteUrl(siteConfig.profileImage)],
  },
}

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    personSchema,
    {
      '@type': 'ProfilePage',
      '@id': `${canonical}#profilepage`,
      url: canonical,
      name: 'Who Is Rohit Dhungel?',
      description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'About Rohit Dhungel', item: canonical },
      ],
    },
  ],
}

export default function AboutRohitDhungelPage() {
  return (
    <main className="blog-page section section-blog profile-page">
      <article className="container">
        <header className="blog-page-header">
          <Link className="brand" href="/">
            <span className="brand-mark">R<span>.</span></span>
            <span className="brand-name">ROHIT.DEV</span>
          </Link>
          <nav aria-label="Profile navigation">
            <Link href="/">Home</Link>
            <Link href="/#projects">Projects</Link>
            <Link href="/blog/">Blog</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </header>

        <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">About Rohit Dhungel</li>
          </ol>
        </nav>

        <section className="profile-hero" aria-labelledby="profile-title">
          <div>
            <p className="section-kicker">ABOUT / ROHIT.DEV</p>
            <h1 id="profile-title">Who Is Rohit Dhungel?</h1>
            <p className="profile-role">Software Developer | IT Student | Tech Enthusiast</p>
            <p className="profile-lead">
              I’m Rohit Dhungel, a software developer and technology enthusiast currently pursuing a BSc in Information Technology at Medhavi College in Nepal. I build and explore frontend and backend software using web technologies and Python.
            </p>
            <p className="profile-lead">
              My technical interests include artificial intelligence, automation, backend development, database systems, Linux, and Ubuntu. This profile brings together my education, skills, projects, and writing.
            </p>
            <div className="profile-actions">
              <Link className="button button--primary" href="/#projects">Explore projects</Link>
              <Link className="button button--quiet" href="/#contact">Contact me</Link>
            </div>
          </div>
          <div className="profile-page-image">
            <Image
              src={siteConfig.profileImage}
              alt="Portrait of Rohit Dhungel"
              width={768}
              height={1024}
              sizes="(max-width: 700px) 55vw, 280px"
              priority
            />
          </div>
        </section>

        <section className="profile-section" aria-labelledby="profile-education">
          <p className="section-kicker">EDUCATION</p>
          <h2 id="profile-education">Education</h2>
          <ul className="profile-education-list">
            {educationHistory.map((item) => (
              <li key={item.degree}>
                <h3>{item.degree}</h3>
                <p>{item.school} · {item.status}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="profile-section" aria-labelledby="profile-skills">
          <p className="section-kicker">TECHNICAL SKILLS</p>
          <h2 id="profile-skills">Technologies I work with</h2>
          <ul className="profile-chip-list" aria-label="Technical skills">
            {['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL', 'Python', 'Git', 'GitHub', 'Linux', 'Ubuntu'].map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section className="profile-section" aria-labelledby="profile-interests">
          <p className="section-kicker">TECHNICAL INTERESTS</p>
          <h2 id="profile-interests">What I’m learning about</h2>
          <ul className="profile-chip-list" aria-label="Technical interests">
            {[
              'Artificial Intelligence',
              'Python Programming',
              'Automation',
              'Backend Development',
              'Database Systems',
              'Linux',
              'Software Development',
            ].map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </section>

        <section className="profile-section" aria-labelledby="profile-projects">
          <p className="section-kicker">PROJECTS</p>
          <h2 id="profile-projects">Selected project work</h2>
          <div className="profile-project-list">
            {profileProjects.map((project) => {
              const projectSlug = project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
              return (
                <article className="profile-project-card" key={project.name}>
                  <p className="profile-project-status">{project.status}</p>
                  <h3>{project.name} — {project.subtitle}</h3>
                  <p>{project.description}</p>
                  <Link href={`/#project-${projectSlug}`}>View {project.name} in the portfolio</Link>
                </article>
              )
            })}
          </div>
          <p className="profile-note">These projects are presented with their current status. No public repository or live-demo URLs are available at this time.</p>
        </section>

        <section className="profile-section" aria-labelledby="profile-social">
          <p className="section-kicker">FIND ME ONLINE</p>
          <h2 id="profile-social">Social profiles</h2>
          <ul className="profile-social-list">
            {socialProfiles.map((profile) => (
              <li key={profile.name}>
                <a href={profile.url} target="_blank" rel="me noreferrer">{profile.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="profile-author-bio" aria-labelledby="author-bio-heading">
          <h2 id="author-bio-heading">Author bio</h2>
          <p>Rohit Dhungel is a software developer and IT student pursuing a BSc in Information Technology at Medhavi College in Nepal. He writes about Linux, artificial intelligence, cybersecurity, software development, and technology.</p>
          <div className="profile-actions">
            <Link href="/blog/">Read the blog</Link>
            <Link href="/#contact">Get in touch</Link>
          </div>
        </section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema).replace(/</g, '\\u003c') }}
        />
      </article>
    </main>
  )
}
