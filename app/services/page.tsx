import { ConfirmedDirectory } from './confirmed-offerings';
import './directory-jumps.css';
import {Header,Footer,CTA} from '../components';
import {fleetServices} from '../fleet-data';
export const metadata={title:'Virtual Assistant Services',description:'Explore focused Philippines-based virtual assistant services, from executive calendars to customer support.',alternates:{canonical:'/services'}};
const categories = [
  [
    "executive",
    "Executive administration",
    [
      "executive-calendar-management",
      "inbox-and-correspondence-support",
      "travel-planning-assistance"
    ]
  ],
  [
    "revenue",
    "Sales and customer operations",
    [
      "crm-administration",
      "sales-pipeline-support",
      "customer-inbox-support",
      "ecommerce-operations-assistance"
    ]
  ],
  [
    "specialist",
    "Specialist coordination",
    [
      "podcast-production-coordination",
      "real-estate-transaction-support",
      "legal-administrative-assistance"
    ]
  ]
] as const;

export default function Services(){return <><Header/><main id="main-content" tabIndex={-1}><section className="bva-directory-hero container"><div><p className="bva-overline">Find your next right hand</p><h1>Support for the work<br/>behind your work.</h1><p className="lead">Ten focused services. Clear responsibilities, practical safeguards, and a thoughtful start with Philippines-based talent.</p><a className="btn primary" href="/contact-us">Discuss your role ↗</a></div><img src="/photos/services.webp" alt="Team collaborating on a project plan" width="1200" height="900" fetchPriority="high"/></section><section className="bva-section container" aria-labelledby="directory-title">
    <h2 id="directory-title">Find support by business function</h2>
    <nav className="bva-category-nav" aria-label="Service categories">
      {categories.map(([id,title]) => <a key={id} href={`#${id}`}>{title}</a>)}
    </nav>
    {categories.map(([id,title,slugs]) => <section className="bva-category" id={id} key={id} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{title}</h3>
      <div className="bva-directory-grid">{fleetServices.filter(({slug}) => slugs.some((item) => item === slug)).map(s=><a className="bva-service-card" href={`/services/${s.slug}`} key={s.slug}><div className="bva-thumb"><img src={s.heroImage} alt={s.heroAlt} width="900" height="600" loading="lazy"/></div><div><h4>{s.name}</h4><p>{s.desc}</p><b>Explore this service ↗</b></div></a>)}</div></section>)}</section><ConfirmedDirectory />
    <CTA/></main><Footer/></>}
