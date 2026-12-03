import { ArrowRight, CarFront, Eye, Factory, MapPinned, Network, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const cleanGreenPrograms = [
  {
    name: 'FAME India',
    icon: CarFront,
    text: 'Smoother routes reduce detours and battery drain, making hazard-aware mobility increasingly relevant as EV adoption grows.',
    comingSoon: true,
  },
]

const governancePrograms = [
  {
    name: 'CPGRAMS',
    icon: ShieldCheck,
    text: 'The structured complaint lifecycle is designed to mirror national grievance workflows, with clear routing, status, and resolution tracking.',
    comingSoon: true,
  },
  {
    name: 'National Urban Digital Mission (NUDM)',
    icon: Network,
    text: 'Normalized hazard records can become an API-ready data feed for roads, utilities, and city digital-twin infrastructure.',
    comingSoon: true,
  },
]

export default function AboutPage() {
  return (
    <div className="page narrow-page">
      <div className="section-heading">
        <div className="eyebrow"><Eye size={14} /> ABOUT NAGAR DRISHTI</div>
        <h1>Report. Understand. Act.</h1>
        <p>Nagar Drishti is an AI-ready civic intelligence platform that connects citizen observations with municipal workflows.</p>
      </div>
      <div className="about-grid">
        <AboutCard icon={MapPinned} title="Capture context" text="Photo, location, category, priority, and description travel together as one issue record." />
        <AboutCard icon={ShieldCheck} title="Keep citizens in control" text="AI suggestions are visible and must be verified before a report is submitted." />
        <AboutCard icon={ArrowRight} title="Route to action" text="Department assignment, SLA tracking, duplicate detection, and resolution updates are designed into the issue lifecycle." />
      </div>

      <section className="policy-alignment">
        <div className="policy-heading">
          <div className="eyebrow"><Factory size={14} /> POLICY &amp; MISSION ALIGNMENT</div>
          <h2>Built for India’s clean, connected cities</h2>
          <p>These are alignment opportunities for future partnerships and integrations, not claims of official government affiliation.</p>
        </div>
        <PolicyGroup title="Clean & Green Technology" items={cleanGreenPrograms} />
        <PolicyGroup title="Governance & Citizen Services" items={governancePrograms} />
      </section>

      <div className="panel disclaimer">
        <strong>Integration note</strong>
        <p>Nagar Drishti is architected for integration with civic grievance and city-data ecosystems. Production integration requires applicable ULB onboarding, authorization, credentials, and the current technical API specifications.</p>
        <Link className="secondary-btn" to="/analytics">View platform analytics</Link>
      </div>
    </div>
  )
}

function AboutCard({ icon: Icon, title, text }) {
  return <article className="panel about-card"><div className="stat-icon"><Icon size={20} /></div><h2>{title}</h2><p>{text}</p></article>
}

function PolicyGroup({ title, items }) {
  return (
    <section className="policy-group">
      <h3>{title}</h3>
      <div className="policy-grid">
        {items.map(({ name, icon: Icon, text, comingSoon }) => (
          <article className="policy-card" key={name}>
            <div className="policy-card-icon"><Icon size={18} /></div>
            <div><div className="policy-card-title"><h4>{name}</h4>{comingSoon && <span>COMING SOON</span>}</div><p>{text}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
