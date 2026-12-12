export type DomainTone = 'red' | 'blue' | 'purple' | 'neutral'

export type FocusGroup = {
  title: string
  tone: DomainTone
  items: string[]
}

export type Certification = {
  name: string
  shortCode: string
  issuer: string
  year: string
  expires?: string
  domain: 'red' | 'blue'
  href: string | null
}

export const profile = {
  name: 'Nithin Kumar M',
  handle: 'nithin0x',
  role: 'Cybersecurity Analyst',
  specialty: 'Purple Teamer',
  email: 'nithinkumar.m@protonmail.com',
  url: 'https://portfolio.nithin0x.space/',
  blog: 'https://nithin0x.space',
  location: 'Gudalur, Tamil Nadu, India',
  shortLocation: 'Gudalur, IN (IST)',
  employer: 'TiQHUB, LLC',
  currentStudy: 'Microsoft SC-500',
  title: 'Nithin Kumar M | Purple Teamer & Cybersecurity Analyst',
  description: 'Nithin Kumar M, purple teamer and cybersecurity analyst. AI, web, API and cloud security testing, incident response, vendor risk, and security automation.',
  headline: 'I lead penetration testing and help teams validate their defenses.',
  resumeUrl: '/Nithin-Kumar-M-Resume.pdf',
  availability: ['Full-time', 'Contract', 'Remote', 'IST'],
  focusAreas: [
    'Purple Teaming',
    'AI Security Testing',
    'Web Application Penetration Testing',
    'API Security Testing',
    'Cloud Security',
    'Vendor Risk Assessment',
    'Microsoft 365 Security Automation',
    'Security Tool Development',
    'Open-source Tool Integration',
    'NIST SP 800-171 r2 Control Implementation',
    'Incident Response',
    'Active Directory Security',
  ],
}

export const focusGroups: FocusGroup[] = [
  {
    title: 'Offensive & Red',
    tone: 'red',
    items: [
      'Web Application Penetration Testing',
      'API Security Testing',
      'Active Directory Security',
      'AI Security Testing',
    ],
  },
  {
    title: 'Defensive & Cloud',
    tone: 'blue',
    items: [
      'Cloud Security',
      'Incident Response',
      'NIST SP 800-171 r2 Control Implementation',
      'Vendor Risk Assessment',
    ],
  },
  {
    title: 'Purple & Automation',
    tone: 'purple',
    items: [
      'Purple Teaming',
      'Microsoft 365 Security Automation',
      'Security Tool Development',
      'Open-source Tool Integration',
    ],
  },
]

export const socials = [
  { href: 'https://linkedin.com/in/cybernithin', label: 'LinkedIn', handle: 'in/cybernithin' },
  { href: 'https://github.com/nithin0x', label: 'GitHub', handle: 'nithin0x' },
  { href: profile.blog, label: 'Blog', handle: 'nithin0x.space' },
]

export const certifications: Certification[] = [
  {
    name: 'Certified Red Team Professional (CRTP)',
    shortCode: 'CRTP',
    issuer: 'Altered Security',
    year: 'May 2026',
    domain: 'red',
    href: 'https://credential.net/f000cfbf-2d02-4918-9cb8-7130ebb67518',
  },
  {
    name: 'Certified Web Exploitation Specialist (CWES)',
    shortCode: 'CWES',
    issuer: 'HTB Academy',
    year: '2026',
    domain: 'red',
    href: null,
  },
  {
    name: 'Microsoft Certified: Azure Administrator Associate (AZ-104)',
    shortCode: 'AZ-104',
    issuer: 'Microsoft',
    year: 'Oct 2026',
    expires: 'Oct 18, 2027',
    domain: 'blue',
    href: 'https://learn.microsoft.com/en-us/users/nithin0x/credentials/421ba67c5874fa2a?ref=https%3A%2F%2Fwww.linkedin.com%2F',
  },
  {
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    shortCode: 'AZ-900',
    issuer: 'Microsoft',
    year: 'Aug 2026',
    domain: 'blue',
    href: 'https://credly.com/badges/90d26a40-5ffa-46dd-92da-3d7f27bdee92',
  },
  {
    name: 'Certified Multi-Cloud Red Team Analyst (MCRTA)',
    shortCode: 'MCRTA',
    issuer: 'CyberWarFare Labs',
    year: 'Nov 2025',
    domain: 'red',
    href: 'https://labs.cyberwarfare.live/credential/achievement/6914f8b25553ffad427ce100',
  },
  {
    name: 'Practical Junior Penetration Tester (PJPT)',
    shortCode: 'PJPT',
    issuer: 'TCM Security',
    year: 'Mar 2025',
    domain: 'red',
    href: 'https://certified.tcm-sec.com/b0d095c7-0e8a-4d56-b010-c2d20844022c',
  },
  {
    name: 'Google Cybersecurity Professional Certificate',
    shortCode: 'Google',
    issuer: 'Google / Coursera',
    year: 'Oct 2023',
    domain: 'blue',
    href: 'https://credly.com/badges/3bac9cab-236b-4b9d-820e-cba27f0ef1d8',
  },
]

export const practicePlatforms = [
  'Hack The Box',
  'PortSwigger Web Security Academy',
  'Vulnlab',
  'TryHackMe',
  'Pwned Labs',
  'HackingHub',
  'HackSmarter Labs',
]

export const languages = [
  { name: 'English', proficiency: 'Professional working proficiency' },
  { name: 'Tamil', proficiency: 'Native or bilingual proficiency' },
  { name: 'Malayalam', proficiency: 'Native or bilingual proficiency' },
]
