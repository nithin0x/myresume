import { profile } from '@/data/profile'

export default function Brand() {
  return (
    <span className="brand-mark" aria-hidden="true">
      {profile.handle}<span>.space</span>
    </span>
  )
}
