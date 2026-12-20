import { useState, useEffect } from 'react'

// Email is assembled client-side only — never in HTML source — to avoid harvesters.
export default function SupportContact() {
  const [href, setHref] = useState<string>('#')
  const [label, setLabel] = useState<string>('Loading...')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const u = 'support'
    const d = 'absoluteear' + '.' + 'com'
    const email = `${u}@${d}`
    setHref(`mailto:${email}`)
    setLabel(email)
    setReady(true)
  }, [])

  return (
    <div>
      <a
        href={href}
        className="pill bg-accent text-white hover:bg-ink aria-disabled:pointer-events-none aria-disabled:opacity-50"
        aria-disabled={!ready}
      >
        {/* Mail icon */}
        <svg width="17" height="13" viewBox="0 0 17 13" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="16" height="12" rx="1.5" stroke="currentColor" strokeOpacity="0.7"/>
          <path d="M1 1.5L8.5 7.5L16 1.5" stroke="currentColor" strokeOpacity="0.7" strokeLinecap="round"/>
        </svg>
        Email support
      </a>

      {ready && <p className="mt-3 text-sm text-muted">{label}</p>}
    </div>
  )
}
