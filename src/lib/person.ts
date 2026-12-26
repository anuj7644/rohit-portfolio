import { siteConfig } from '../config'
import { absoluteUrl, personId } from './site'

export const personSchema = {
  '@type': 'Person',
  '@id': personId,
  name: 'Rohit Dhungel',
  url: absoluteUrl('/'),
  image: absoluteUrl(siteConfig.profileImage),
  email: `mailto:${siteConfig.email}`,
  jobTitle: 'Software Developer',
  description:
    'Software Developer and Technology Enthusiast studying Information Technology at Medhavi College in Nepal.',
  affiliation: { '@type': 'EducationalOrganization', name: 'Medhavi College' },
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'Liverpool International College' },
    { '@type': 'EducationalOrganization', name: 'Bhimeshwor Academy' },
  ],
  knowsAbout: [
    'Web Development',
    'HTML',
    'CSS',
    'JavaScript',
    'PHP',
    'SQL',
    'Python',
    'Git',
    'GitHub',
    'Linux',
    'Ubuntu',
    'Artificial Intelligence',
    'Automation',
    'Backend Development',
    'Database Systems',
    'Software Development',
  ],
  sameAs: Object.values(siteConfig.socials).filter((url) => url.length > 0),
  mainEntityOfPage: absoluteUrl('/about-rohit-dhungel/'),
}
