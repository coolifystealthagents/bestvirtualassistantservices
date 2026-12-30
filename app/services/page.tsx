
import UnifiedServicesDirectory from './UnifiedServicesDirectory';
import { ConfirmedDirectory } from './confirmed-offerings';
import './directory-jumps.css';
import {Header,Footer,CTA} from '../components';
import {fleetServices} from '../fleet-data';
import TeamFilm from "../TeamFilm";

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

export default function Services(){return <><Header/><main id="main-content" tabIndex={-1}><section className="bva-directory-hero container"><div><p className="bva-overline">Find your next right hand</p><h1>Support for the work<br/>behind your work.</h1><p className="lead">Ten focused services. Clear responsibilities, practical safeguards, and a thoughtful start with Philippines-based talent.</p><a className="btn primary" href="/contact-us">Discuss your role ↗</a></div><img src="/photos/services.webp" alt="Team collaborating on a project plan" width="1200" height="900" fetchPriority="high"/></section><UnifiedServicesDirectory/><></>
    <CTA/><TeamFilm page="services" />
</main><Footer/></>}
