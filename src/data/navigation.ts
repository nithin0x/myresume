export type NavIconKey =
  | 'overview'
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'writing'
  | 'contact'

export type NavItem = {
  href: string
  id: string
  label: string
  icon: NavIconKey
}

export const navigation: NavItem[] = [
  { href: '#hero', id: 'hero', label: 'Overview', icon: 'overview' },
  { href: '#about', id: 'about', label: 'About', icon: 'about' },
  { href: '#experience', id: 'experience', label: 'Experience', icon: 'experience' },
  { href: '#projects', id: 'projects', label: 'Projects', icon: 'projects' },
  { href: '#skills', id: 'skills', label: 'Skills', icon: 'skills' },
  { href: '#certifications', id: 'certifications', label: 'Certifications', icon: 'certifications' },
  { href: '#writing', id: 'writing', label: 'Writing', icon: 'writing' },
  { href: '#contact', id: 'contact', label: 'Contact', icon: 'contact' },
]
