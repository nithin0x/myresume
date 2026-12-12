import { ArrowUp } from 'lucide-react'
import Brand from '@/components/Brand'
import { profile } from '@/data/profile'

export default function Footer() {
  return (
    <footer className="page-shell footer">
      <a href="#hero" className="wordmark" aria-label={`${profile.handle}.space, back to top`}>
        <Brand />
      </a>
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href="#hero" className="text-link">
        Back to top <ArrowUp aria-hidden="true" />
      </a>
    </footer>
  )
}
