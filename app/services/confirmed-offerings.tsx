import Image from 'next/image';
import Link from 'next/link';
import data from './confirmed-offerings.json';
import './confirmed-offerings.css';

type Offering = {
  title: string;
  group: string;
  workflow: string[];
  example: string;
  deliverable: string;
  owner: string;
  photo: string;
  alt: string;
  editorial?: {
    heading?: string;
    sections: { heading: string; paragraphs: string[] }[];
    questions: { question: string; answer: string }[];
  };
};

export const confirmedOfferings: Record<string, Offering> = data;
const groups = [
  [
    "sales",
    "Sales and marketing"
  ],
  [
    "merch",
    "Catalog and orders"
  ],
  [
    "care",
    "Customer support"
  ],
  [
    "admin",
    "Operations and specialist desks"
  ]
];

export function ConfirmedDirectory() {
  return <section className="confirmed-directory bva-specialist" id="additional-services" aria-labelledby="additional-services-title">
    <header>
      <h2 id="additional-services-title">Specialist services by team</h2>
      <nav aria-label="Specialist service categories">{groups.map(([id, title]) => <a key={id} href={`#specialist-${id}`}>{title}</a>)}</nav>
    </header>
    {groups.map(([id, title]) => <section className="confirmed-category" id={`specialist-${id}`} key={id} aria-labelledby={`specialist-${id}-title`}>
      <h3 id={`specialist-${id}-title`}>{title}</h3>
      <ul>{Object.entries(confirmedOfferings).filter(([, offering]) => offering.group === id).map(([slug, offering]) =>
        <li key={slug}><Link className="confirmed-card" href={`/services/${slug}`}>
          <span className="confirmed-card-photo"><Image src={offering.photo} alt="" fill sizes="(max-width: 700px) 90vw, 27vw" /></span>
          <span><strong>{offering.title}</strong><span>{offering.deliverable}</span></span>
        </Link></li>)}</ul>
    </section>)}
  </section>;
}

export function ConfirmedOffering({ offering }: { offering: Offering }) {
  return <article className="confirmed-offering">
    <header className="confirmed-hero">
      <div className="service-layout-title">
        <Link href="/services#additional-services">All services</Link>
        <h1>{offering.editorial?.heading ?? offering.title}</h1></div><div><p>{offering.deliverable}</p>
        <Link className="confirmed-action" href="/contact-us">Discuss this workflow</Link>
      </div>
      <figure><Image src={offering.photo} alt={offering.alt} fill priority sizes="(max-width: 800px) 90vw, 46vw" /></figure>
    </header>
    <div className="service-layout-body">
      <nav aria-label="On this page" className="confirmed-jumps"><a href="#offering-scope">Scope</a><a href="#offering-example">Example</a><a href="#offering-handoff">Handoff</a><a href="#offering-faq">FAQ</a></nav>
      <div className="service-layout-reading">
        <section id="offering-scope" className="confirmed-band">
          <h2>Work within the agreed scope</h2>
          <ol>{offering.workflow.map((step) => <li key={step}>{step}</li>)}</ol>
          {offering.editorial?.sections.slice(0, 2).map((section) => (
            <div key={section.heading}>
              <h3>{section.heading}</h3>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          ))}
        </section>
        <section id="offering-example" className="confirmed-band confirmed-example">
          <h2>How a real exception reaches the right owner</h2><p>{offering.example}</p>
          {offering.editorial?.sections.slice(2).map((section) => (
            <div key={section.heading}>
              <h3>{section.heading}</h3>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          ))}
        </section>
        <section id="offering-handoff" className="confirmed-band">
          <h2>The handoff your team can review</h2><p>{offering.deliverable}</p><h3>Who owns the decision</h3><p>{offering.owner}</p>
        </section>
        <ScopeExample id={offering.editorial?.heading ?? offering.title}/><section id="offering-faq" className="confirmed-band confirmed-faq">
          <h2>Questions before starting</h2>
          <details><summary>What should be included in the first example?</summary><p>{offering.deliverable} Use fictional or redacted records when scoping the work.</p></details>
          <details><summary>Where do exceptions go?</summary><p>{offering.owner}</p></details>
          {offering.editorial?.questions.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <footer className="confirmed-band confirmed-close">
          <h2>Plan the first handoff</h2><p>Bring a representative task, its approved source and the name of the reviewer.</p><Link className="confirmed-action" href="/contact-us">Schedule a consultation</Link>
        </footer>
      </div>
    </div>
  </article>;
}
import ScopeExample from "./ScopeExample";
