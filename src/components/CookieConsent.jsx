import { Cookie, ShieldCheck } from 'lucide-react'
import { useState } from 'react'

const COOKIE_CONSENT_KEY = 'nagar_drishti_cookie_consent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(() => {
    try {
      return !localStorage.getItem(COOKIE_CONSENT_KEY)
    } catch {
      return true
    }
  })

  function choose(value) {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, value)
    } catch {
      // The popup should still close when browser storage is unavailable.
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside className="cookie-consent" role="dialog" aria-modal="false" aria-labelledby="cookie-consent-title">
      <div className="cookie-consent-icon"><Cookie size={20} /></div>
      <div className="cookie-consent-copy">
        <span className="cookie-consent-kicker"><ShieldCheck size={12} /> PRIVACY CONTROL</span>
        <h2 id="cookie-consent-title">Allow cookies?</h2>
        <p>We use essential cookies and local storage to remember your theme, sign-in session, and report preferences.</p>
        <div className="cookie-consent-actions">
          <button type="button" className="cookie-reject" onClick={() => choose('rejected')}>Reject</button>
          <button type="button" className="cookie-accept" onClick={() => choose('accepted')}>Accept cookies</button>
        </div>
      </div>
    </aside>
  )
}
