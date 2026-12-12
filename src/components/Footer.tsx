import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/profile'

export default function Footer() {
  return (
    <footer className="page-shell footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href="#hero" className="text-link">
        Back to top <ArrowUp aria-hidden="true" />
      </a>
    </footer>
  )
}
