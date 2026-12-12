type BrandProps = {
  compact?: boolean
}

export default function Brand({ compact = false }: BrandProps) {
  return (
    <span className={compact ? 'brand-mark brand-mark-compact' : 'brand-mark'} aria-hidden="true">
      <span className="brand-prompt">&gt;</span>
      <span className="brand-name">nithin</span>
      <span className="brand-hex">0x</span>
      <span className="brand-tld">.space</span>
      <span className="brand-cursor" />
    </span>
  )
}
