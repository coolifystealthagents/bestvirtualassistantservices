import Image from 'next/image';
import Link from 'next/link';
import data from './confirmed-offerings.json';
import './confirmed-offerings.css';

export type Offering = {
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
