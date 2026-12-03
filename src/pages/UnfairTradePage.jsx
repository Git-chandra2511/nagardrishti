import { useRef, useState } from 'react'
import { Camera, Check, ImagePlus, Scale, Send, ShieldCheck, X } from 'lucide-react'

const tradeIssueTypes = [
  'Overcharging above the displayed price',
  'Adulterated or unsafe product',
  'Fake or counterfeit product',
  'Misleading advertisement',
  'Refusal to provide a bill',
  'Other unfair trade practice',
]

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Unable to read the selected photo.'))
    reader.readAsDataURL(file)
  })
}

export default function UnfairTradePage({ onSubmit }) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState('')
  const [photoName, setPhotoName] = useState('')
  const [merchant, setMerchant] = useState('')
  const [issueType, setIssueType] = useState(tradeIssueTypes[0])
  const [details, setDetails] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function choosePhoto(file) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }
    setPreview(await readImage(file))
    setPhotoName(file.name)
    setError('')
  }

  function submit(event) {
    event.preventDefault()
    if (!merchant.trim()) return setError('Enter the shop or business name.')
    if (!consent) return setError('Confirm that you want to share this information with the consumer protection review authority.')

    onSubmit({
      title: issueType,
      description: details.trim() || `Citizen reported ${issueType.toLowerCase()} at ${merchant.trim()}.`,
      category: 'Other',
      department: 'Consumer Protection Authority',
      priority: 'High',
      severity: 7,
      status: 'Pending',
      unfairTrade: true,
      merchant: merchant.trim(),
      evidenceImage: preview,
      evidenceFileName: photoName,
      routingNote: 'Consumer protection review requested.',
      address: 'Location to be verified by the receiving authority',
      lat: 31.2548,
      lng: 75.7042,
      verified: false,
      createdAt: Date.now(),
    })
    setSubmitted(true)
  }

  if (submitted) {
    return <div className="page center-page"><div className="success-card misconduct-success"><div className="success-check"><Check size={35} /></div><div className="eyebrow"><ShieldCheck size={14} /> COMPLAINT ROUTED</div><h1>Report sent for review.</h1><p>Your unfair-trade complaint was routed to the <strong>Consumer Protection Authority</strong>. Keep your bill, product, and original evidence safe.</p><div className="success-stats"><span>{preview ? 'Photo attached' : 'Details recorded'}</span><span>Consumer review</span><span>High priority</span></div><button className="primary-btn" onClick={() => { setPreview(''); setPhotoName(''); setMerchant(''); setDetails(''); setConsent(false); setSubmitted(false) }}>Submit another report</button></div></div>
  }

  return <div className="page misconduct-page unfair-trade-page">
    <div className="section-heading unfair-trade-heading"><div className="eyebrow"><Scale size={14} /> CONSUMER PROTECTION</div><h1>Shop smart.<br /><em>Stand up for fair.</em></h1><p>Spotted overcharging, unsafe products, counterfeit goods, or a misleading claim? Raise a clear signal and help keep every local marketplace honest.</p><div className="unfair-trade-pills"><span>Protect your money</span><span>Keep evidence</span><span>Support fair sellers</span></div></div>
    <div className="misconduct-layout">
      <form className="panel misconduct-form" onSubmit={submit}>
        <div className="misconduct-warning"><ShieldCheck size={19} /><div><strong>Your receipt is your voice</strong><span>Do not confront a seller. Preserve your bill, packaging, and photos for the review team.</span></div></div>
        <div className="misconduct-fields">
          <label><span>Shop or business name</span><input value={merchant} onChange={event => setMerchant(event.target.value)} placeholder="Enter the business name" /></label>
          <label><span>Issue type</span><select value={issueType} onChange={event => setIssueType(event.target.value)}>{tradeIssueTypes.map(item => <option key={item}>{item}</option>)}</select></label>
        </div>
        <div className={`misconduct-dropzone ${preview ? 'has-preview' : ''}`}>
          {preview ? <><img src={preview} alt="Trade complaint evidence preview" /><button type="button" className="remove-photo" onClick={() => { setPreview(''); setPhotoName('') }}><X size={17} /></button><span className="misconduct-file-name">{photoName}</span></> : <button type="button" className="drop-content" onClick={() => inputRef.current?.click()}><div className="upload-icon"><ImagePlus size={28} /></div><strong>Add bill or product photo</strong><span>Use camera or choose a JPG/PNG image</span><div className="camera-btn"><Camera size={17} /> Use camera</div></button>}
          <input ref={inputRef} hidden type="file" accept="image/*" capture="environment" onChange={event => choosePhoto(event.target.files?.[0])} />
        </div>
        <label className="misconduct-details"><span>What happened? <small>(optional)</small></span><textarea value={details} onChange={event => setDetails(event.target.value)} placeholder="Share the date, price, product, and any relevant details." rows="5" /></label>
        <label className="misconduct-consent"><input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} /><span>I confirm that this information is accurate and can be shared with the consumer protection review authority.</span></label>
        {error && <p className="login-error" role="alert">{error}</p>}
        <button className="login-submit misconduct-submit" type="submit"><Send size={16} /> Raise a fair-trade signal</button>
      </form>
      <aside className="panel misconduct-side unfair-trade-side"><div className="unfair-trade-side-intro"><div className="unfair-trade-side-icon"><Scale size={21} /></div><div><div className="panel-kicker">HOW IT HELPS</div><strong>One report can protect a whole neighbourhood.</strong></div></div><div className="misconduct-route"><b>01</b><span>Capture the price, product, or claim</span></div><div className="misconduct-route"><b>02</b><span>Share the details without confrontation</span></div><div className="misconduct-route"><b>03</b><span>Send a clear signal to consumer protection</span></div><p>For urgent safety concerns, contact local emergency services and keep the product away from children or other people.</p></aside>
    </div>
  </div>
}
