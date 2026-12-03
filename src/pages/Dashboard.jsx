import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Bookmark, Building2, Camera, CarFront, Clock3, Lightbulb, Link as LinkIcon, MapPinned, MessageCircle, Plus, ShieldCheck, TrendingUp, Users, Wind, Zap } from 'lucide-react'
import StatCard from '../components/StatCard'
import IssueCard from '../components/IssueCard'
import MapView from '../components/MapView'
import VexHero from '../components/VexHero'
import CityModel from '../components/CityModel'

const WEEKLY_ACTIVITY = [
  { label: 'S', value: 1 },
  { label: 'M', value: 1 },
  { label: 'T', value: 1 },
  { label: 'W', value: 1 },
  { label: 'T', value: 7 },
  { label: 'F', value: 1 },
  { label: 'S', value: 2 },
]

const DEPARTMENT_WORKLOAD = [
  { name: 'PWD', value: 100, tone: 'amber' },
  { name: 'Municipal Corporation', value: 65, tone: 'green' },
  { name: 'Electricity Board', value: 28, tone: 'violet' },
  { name: 'Fire Department', value: 18, tone: 'amber' },
  { name: 'Hospital Department', value: 12, tone: 'cyan' },
  { name: 'Traffic Control Room', value: 8, tone: 'green' },
  { name: 'Drainage Department', value: 40, tone: 'cyan' },
]

const CIVIC_PARTNERS = [
  { name: 'Traffic Police', label: 'Move smarter', image: '/logos/traffic-police.png', tone: 'violet' },
  { name: 'Fire & Rescue', label: 'Always ready', image: '/logos/fire-rescue.png', tone: 'red' },
  { name: 'Public Works', label: 'Roads & streets', image: '/logos/public-works.png', tone: 'blue' },
  { name: 'Water Services', label: 'Stronger communities', image: '/logos/water-services.png', tone: 'green' },
  { name: 'Electricity Board', label: 'Powering the city', image: '/logos/electricity.png', tone: 'orange' },
  { name: 'Narcotics Control', label: 'Safer neighbourhoods', image: '/logos/narcotics-control.png', tone: 'brown' },
]

const CIVIC_BLOGS = [
  {
    category: "WOMEN'S SAFETY",
    title: 'Everyday habits for safer journeys',
    excerpt: 'Plan your route, keep trusted contacts informed, and stay aware of your surroundings without panic.',
    image: '/women-empowerment-india.png',
    readTime: '3 min read',
    url: 'https://www.unwomen.org/en/what-we-do/ending-violence-against-women',
    icon: ShieldCheck,
    tone: 'blue',
  },
  {
    category: 'PANIC RESPONSE',
    title: 'What to do when you feel unsafe',
    excerpt: 'Move toward a busy, well-lit place, call someone you trust, and contact local emergency services when needed.',
    image: '/body-safety-guide.png',
    readTime: '4 min read',
    url: 'https://112.gov.in/',
    icon: Lightbulb,
    tone: 'green',
  },
  {
    category: 'AFTER AN INCIDENT',
    title: 'How to report and preserve important details',
    excerpt: 'Reach a safe place first, note what you remember, save evidence, and report through a trusted channel.',
    image: '/intro-city.png',
    readTime: '5 min read',
    url: 'https://www.ncw.gov.in/',
    icon: BookOpen,
    tone: 'orange',
  },
]

const NATIONAL_PROGRAMS = [
  {
    name: 'National Clean Air Programme',
    shortName: 'NCAP',
    description: 'Explore India’s city-level clean-air mission and see how smarter routes can support lower-emission travel.',
    image: '/smartcity-civic-illustration.jpeg',
    url: 'https://prana.cpcb.gov.in/#/home',
    icon: Wind,
    tone: 'saffron',
  },
  {
    name: 'PM Gati Shakti',
    shortName: 'National Master Plan',
    description: 'Discover the national platform for integrated infrastructure and multi-modal connectivity planning.',
    image: '/pm-gati-shakti.png',
    url: 'https://pmgatishakti.gov.in/pmgatishakti/login',
    icon: CarFront,
    tone: 'green',
  },
  {
    name: 'Smart Cities Mission',
    shortName: 'Smart Cities',
    description: 'See how citizen-side issue data can support smarter urban services and Integrated Command and Control Centres.',
    image: '/smart-cities-mission.png',
    url: 'https://en.wikipedia.org/wiki/Smart_Cities_Mission',
    icon: Building2,
    tone: 'navy',
  },
]

export default function Dashboard({ reports }) {
  const [activePartner, setActivePartner] = useState(0)
  const [bookmarked, setBookmarked] = useState(false)
  useEffect(() => {
    const timer = window.setInterval(() => setActivePartner(current => (current + 1) % CIVIC_PARTNERS.length), 1400)
    return () => window.clearInterval(timer)
  }, [])
  const verified = reports.filter(r => r.verified).length
  const active = reports.filter(r => ['Pending', 'In Progress'].includes(r.status)).length
  const resolved = reports.filter(r => r.status === 'Resolved').length
  const highPriority = reports.filter(r => r.priority === 'High').length
  const score = reports.length
    ? Math.round((verified / reports.length) * 70 + (resolved / reports.length) * 30)
    : 0
  const citizens = new Set(reports.map(r => r.reporter).filter(Boolean)).size
  const topCategory = reports.reduce((counts, report) => {
    counts[report.category] = (counts[report.category] || 0) + 1
    return counts
  }, {})
  const leadingCategory = Object.entries(topCategory).sort((a, b) => b[1] - a[1])[0]

  return (
    <>
      <VexHero />
      <div className="page dashboard-page">
        <section className="hero dashboard-hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> LIVE CIVIC NETWORK <span className="live-pill">● ONLINE</span></div>
            <h1>Make your area <em>visible.</em></h1>
            <p>Nagar Drishti turns citizens into a real-time sensing network. Scan a civic problem, verify with AI, and send it to the right department.</p>
            <div className="hero-actions">
              <Link className="primary-btn" to="/scan"><Camera size={18} /> Report an issue <ArrowRight size={17} /></Link>
              <Link className="secondary-btn" to="/map"><MapPinned size={17} /> Explore map</Link>
            </div>
          </div>
          <div className="dashboard-hero-image">
            <img src="/smartcity-civic-illustration.jpeg" alt="Smart city services connected to citizens" />
          </div>
        </section>

        <section className="civic-score-row">
          <div className="civic-score-card panel"><div className="score-ring"><strong>{score}</strong><span>/100</span></div><div><span className="panel-kicker">AREA PULSE</span><h2>Civic Health Score</h2><p>Calculated from verified and resolved reports.</p></div><div className="score-trend"><TrendingUp size={15} /> LIVE</div></div>
          <div className="mini-insight panel"><div className="insight-icon"><Zap size={17} /></div><div><span className="panel-kicker">AI INSIGHT</span><strong>{leadingCategory ? `Most reports are ${leadingCategory[0].toLowerCase()}.` : 'Your live report insights will appear here.'}</strong><p>{leadingCategory ? `${leadingCategory[1]} report${leadingCategory[1] === 1 ? '' : 's'} currently recorded.` : 'Submit a civic issue to start building area intelligence.'}</p></div></div>
        </section>

        <section className="stats-grid">
          <StatCard icon="AlertTriangle" label="Live issues" value={active} detail="From submitted reports" />
          <StatCard icon="CheckCircle2" label="Resolved issues" value={resolved} detail="From submitted reports" tone="green" />
          <StatCard icon="Users" label="Active citizens" value={citizens} detail="Reporting this week" tone="cyan" />
          <StatCard icon="ShieldCheck" label="Priority issues" value={highPriority} detail="Need faster action" tone="violet" />
        </section>

        <section className="partner-showcase panel" aria-label="Civic partners">
          <div className="partner-logo-stage">
            {CIVIC_PARTNERS.map(({ name, label, image, tone }, index) => (
              <div className={`partner-logo ${tone} ${index === activePartner ? 'is-active' : ''}`} key={name} aria-label={name} aria-hidden={index !== activePartner}>
                <img src={image} alt="" />
              </div>
            ))}
          </div>
          <div className="partner-dots" aria-label="Civic partner slideshow controls">
            {CIVIC_PARTNERS.map((partner, index) => <button key={partner.name} className={index === activePartner ? 'active' : ''} onClick={() => setActivePartner(index)} aria-label={`Show ${partner.name}`} />)}
          </div>
        </section>

        <section className="dashboard-grid">
          <div className="panel map-panel"><div className="panel-head"><div><span className="panel-kicker">LIVE INTELLIGENCE</span><h2>Civic activity map</h2></div><Link to="/map">Open full map <ArrowRight size={15} /></Link></div><div className="dashboard-map"><MapView reports={reports} /></div></div>
          <div className="panel recent-panel"><div className="panel-head"><div><span className="panel-kicker">LATEST SIGNALS</span><h2>Recent issues</h2></div><Link to="/issues">View all issues <ArrowRight size={15} /></Link></div><div className="issue-list">{reports.slice(0, 4).map(r => <IssueCard key={r.id} report={r} compact />)}</div><Link className="quick-report" to="/scan"><Plus size={17} /> Report a new civic issue</Link></div>
        </section>

        <CityModel />

        <section className="analytics-grid">
          <div className="panel activity-panel"><div className="panel-head"><div><span className="panel-kicker">LIVE NETWORK ACTIVITY</span><h2>Reports this week</h2></div><span className="live-number">14 total</span></div><div className="bar-chart" aria-label="Reports activity chart">{WEEKLY_ACTIVITY.map(({ value, label }, index) => <div className="bar-wrap" key={`${label}-${index}`}><div className="bar" style={{ height: `${Math.max(12, value / 7 * 100)}%` }} /><span>{label}</span></div>)}</div></div>
          <div className="panel department-panel"><div className="panel-head"><div><span className="panel-kicker">SMART ROUTING</span><h2>Department workload</h2></div></div>{DEPARTMENT_WORKLOAD.map(department => <DepartmentRow key={department.name} {...department} />)}</div>
        </section>

        <section className="how-strip"><div><Clock3 size={18} /><span><strong>30 sec</strong> average report</span></div><div><ShieldCheck size={18} /><span><strong>AI verified</strong> before submission</span></div><div><MapPinned size={18} /><span><strong>GPS tagged</strong> for action</span></div></section>

        <section className="civic-blog-section" aria-labelledby="civic-blog-heading">
          <div className="civic-blog-heading">
            <div>
              <span className="panel-kicker">WOMEN'S SAFETY &amp; SUPPORT</span>
              <h2 id="civic-blog-heading">Be aware. Be prepared. Stay safe.</h2>
              <p>Practical guidance for safer journeys, confident decisions, and support when it matters most.</p>
            </div>
            <div className="civic-blog-heading-mark" aria-hidden="true"><ShieldCheck size={24} /><span>SAFETY FIRST</span></div>
          </div>
          <div className="civic-blog-grid">
            {CIVIC_BLOGS.map(blog => {
              const { category, title, excerpt, image, readTime, url, icon: BlogIcon, tone } = blog
              return (
              <article className={`civic-blog-card ${tone}`} key={title}>
                <div className="civic-blog-thumbnail">
                  <img src={image} alt="" />
                  <span>{category}</span>
                </div>
                <div className="civic-blog-card-top"><BlogIcon size={20} /></div>
                <h3>{title}</h3>
                <p>{excerpt}</p>
                <div className="civic-blog-card-footer"><small>{readTime}</small><a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open guide for ${title}`}>Open guide <ArrowRight size={14} /></a></div>
              </article>
              )
            })}
          </div>
        </section>

        <section className="national-programs-section" aria-labelledby="national-programs-heading">
          <div className="national-programs-heading">
            <div>
              <span className="panel-kicker">NATIONAL CIVIC ALIGNMENT</span>
              <h2 id="national-programs-heading">Connected to India’s urban mission</h2>
              <p>Explore national platforms that relate to cleaner air, safer routes, and better-connected infrastructure.</p>
            </div>
            <div className="national-tricolor-rule" aria-hidden="true"><i /><i /><i /></div>
          </div>
          <div className="national-programs-grid">
            {NATIONAL_PROGRAMS.map(({ name, shortName, description, image, url, icon: ProgramIcon, tone }) => (
              <a className={`national-program-card ${tone}`} href={url} target="_blank" rel="noopener noreferrer" key={name}>
                <div className="national-program-image"><img src={image} alt="" /><span>{shortName}</span></div>
                <div className="national-program-content">
                  <div className="national-program-icon"><ProgramIcon size={19} /></div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <span className="national-program-link">Open official platform <ArrowRight size={14} /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="dashboard-community-cta" aria-labelledby="community-cta-heading">
          <div className="dashboard-community-icon" aria-hidden="true"><Users size={26} /></div>
          <span className="panel-kicker">YOUR VOICE BUILDS YOUR CITY</span>
          <h2 id="community-cta-heading">Help us make it better</h2>
          <p>Suggest a civic improvement or share feedback that can make Nagar Drishti more useful for everyone.</p>
          <div className="dashboard-community-actions">
            <Link className="community-action primary" to="/map"><MapPinned size={17} /> Suggest a site</Link>
            <Link className="community-action" to="/feedback"><MessageCircle size={17} /> Share feedback</Link>
          </div>
          <div className="dashboard-connect">
            <span>CONNECT WITH US</span>
            <Link to="/about"><LinkIcon size={17} /><strong>LINK<small>To us</small></strong></Link>
            <button type="button" className={bookmarked ? 'is-bookmarked' : ''} onClick={() => setBookmarked(value => !value)}><Bookmark size={17} /><strong>{bookmarked ? 'SAVED' : 'BOOKMARK'}<small>{bookmarked ? 'This page' : 'Save this page'}</small></strong></button>
          </div>
        </section>
      </div>
    </>
  )
}

function DepartmentRow({ name, value, tone }) {
  return <div className="department-row"><div><span>{name}</span><b>{value}%</b></div><div className={`load-track ${tone}`}><i style={{ width: `${value}%` }} /></div></div>
}
