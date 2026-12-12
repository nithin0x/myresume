'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { profile } from '@/data/profile'

export default function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus('idle'), 3200)
  }

  return (
    <span className="copy-email-wrap">
      <button
        type="button"
        className="btn btn-secondary copy-email-trigger"
        onClick={copy}
        data-copied={status === 'copied' ? 'true' : undefined}
        aria-label={`Copy email address ${profile.email}`}
      >
        {status === 'copied' ? (
          <>
            <Check aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy aria-hidden="true" />
            <span>Copy email</span>
          </>
        )}
      </button>
      <span className={status === 'error' ? 'copy-error' : 'sr-only'} role="status" aria-live="polite">
        {status === 'copied'
          ? 'Email address copied to clipboard.'
          : status === 'error'
            ? `Copy unavailable. Select the email address to copy it.`
            : ''}
      </span>
    </span>
  )
}
