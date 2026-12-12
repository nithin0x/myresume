import type { ReactNode } from 'react'

type SectionHeadingProps = {
  id: string
  eyebrow?: string
  intro?: string
  children: ReactNode
}

export default function SectionHeading({ id, eyebrow, intro, children }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      {eyebrow && (
        <p className="section-eyebrow" aria-hidden="true">
          {eyebrow}
        </p>
      )}
      <h2 id={id}>{children}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  )
}
