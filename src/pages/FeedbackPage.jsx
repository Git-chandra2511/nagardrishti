import { CheckCircle2, MessageCircle, Send, Star } from 'lucide-react'
import { useState } from 'react'

export default function FeedbackPage({ onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', rating: '5', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function update(field, value) {
    setForm(current => ({ ...current, [field]: value }))
  }

  function submit(event) {
    event.preventDefault()
    if (!form.message.trim()) {
      setError('Please share your feedback before submitting.')
      return
    }
    onSubmit({ ...form, name: form.name.trim() || 'Anonymous citizen', message: form.message.trim(), rating: Number(form.rating) })
    setSubmitted(true)
  }

  if (submitted) {
    return <div className="page center-page"><div className="success-card feedback-success"><div className="success-check"><CheckCircle2 size={35} /></div><div className="eyebrow">FEEDBACK RECEIVED</div><h1>Thank you for helping us improve.</h1><p>Your feedback has been sent to the Nagar Drishti admin dashboard for review.</p></div></div>
  }

  return (
    <div className="page narrow-page feedback-page">
      <div className="section-heading">
        <div className="eyebrow"><MessageCircle size={14} /> COMMUNITY FEEDBACK</div>
        <h1>Tell us what you think.</h1>
        <p>Share an idea, report a confusing experience, or suggest a way to make civic reporting better.</p>
      </div>
      <form className="panel feedback-form" onSubmit={submit}>
        <div className="feedback-rating">
          <label htmlFor="feedback-rating"><Star size={16} /> How would you rate Nagar Drishti?</label>
          <select id="feedback-rating" value={form.rating} onChange={event => update('rating', event.target.value)}>
            <option value="5">5 — Excellent</option><option value="4">4 — Good</option><option value="3">3 — Okay</option><option value="2">2 — Needs improvement</option><option value="1">1 — Poor</option>
          </select>
        </div>
        <div className="feedback-fields">
          <label>Name<input value={form.name} onChange={event => update('name', event.target.value)} placeholder="Optional" /></label>
          <label>Email<input type="email" value={form.email} onChange={event => update('email', event.target.value)} placeholder="Optional" /></label>
        </div>
        <label>Feedback<textarea required rows="7" value={form.message} onChange={event => { update('message', event.target.value); setError('') }} placeholder="What should we improve?" /></label>
        {error && <p className="feedback-error" role="alert">{error}</p>}
        <button className="primary-btn feedback-submit" type="submit"><Send size={16} /> Submit feedback</button>
      </form>
    </div>
  )
}
