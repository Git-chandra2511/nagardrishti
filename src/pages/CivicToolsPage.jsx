import { ArrowRight, FileCheck2, MapPinned, ShieldCheck, Upload } from 'lucide-react'
import { Link } from 'react-router-dom'

const tools = [
  {
    title: 'Interactive Hazard Mapping',
    description: 'Drop pins for poor lighting, missing CCTV, and unsafe spots.',
    to: '/map',
    icon: MapPinned,
    className: 'map-tool',
  },
  {
    title: 'Anonymous Incident Reporting',
    description: 'Share a civic or safety concern without exposing your identity publicly.',
    to: '/misconduct-report',
    icon: ShieldCheck,
    className: 'safe-tool',
  },
  {
    title: 'Media Uploads',
    description: 'Add photos to verify a broken camera, streetlight, or other issue.',
    to: '/scan',
    icon: Upload,
    className: 'media-tool',
  },
  {
    title: 'Live Ticket Tracking',
    description: 'Follow reports from Reported to Under Review and Resolved.',
    to: '/my-reports',
    icon: FileCheck2,
    className: 'ticket-tool',
  },
]

export default function CivicToolsPage() {
  return (
    <div className="page civic-tools-page">
      <div className="section-heading civic-tools-title">
        <div className="eyebrow"><ShieldCheck size={14} /> GOVERNMENT OF YOUR CITY</div>
        <div className="civic-title-rule" aria-hidden="true"><i /><i /><i /></div>
        <h1>Civic Reporting <span>&amp;</span> Tracking Tools</h1>
        <p>Turn a concern into a clear signal, then follow what happens next. Choose a tool to report, verify, and track action across your neighbourhood.</p>
      </div>
      <section className="civic-tools-grid" aria-label="Civic reporting tools">
        {tools.map(({ title, description, to, icon: ToolIcon, className }) => (
          <Link className={`civic-tool-card ${className}`} to={to} key={title}>
            <div className="civic-tool-icon"><ToolIcon size={24} /></div>
            <div><strong>{title}</strong><span>{description}</span></div>
            <ArrowRight size={18} />
          </Link>
        ))}
      </section>
      <div className="civic-tools-note panel">
        <ShieldCheck size={20} />
        <div><strong>Your safety comes first.</strong><span>Only share details and media that are safe to provide. For emergencies, contact local emergency services.</span></div>
      </div>
    </div>
  )
}
