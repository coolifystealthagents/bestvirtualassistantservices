import { OperatingNotes } from "../OperatingNotes";
import { confirmedOfferings, type Offering } from '../confirmed-offerings';
import guidance from '../review-guidance.json';
import { editorial } from '../editorial';
import '../directory-jumps.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import { TestimonialsRail } from '../../booking-components';
import { ServiceMotion } from '../service-motion';
import '../service-landing.css';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTA, Footer, Header, JsonLd } from '../../components';
import { fleetServices, type FleetService } from '../../fleet-data';
import { site } from '../../data';

const base = `https://${site.domain.toLowerCase()}`;

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...fleetServices.map((service) => ({ slug: service.slug })), ...Object.keys(confirmedOfferings).map((slug) => ({ slug }))];
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const offering = confirmedOfferings[slug];
  if (offering) return { title: offering.title, description: offering.deliverable, alternates: { canonical: `/services/${slug}` }, openGraph: { images: [{ url: offering.photo, alt: offering.alt }] } };
  const service = fleetServices.find((item) => item.slug === slug);
  if (!service) return { title: 'Service not found' };

  return {
    title: editorial[slug]?.[0] ?? service.metaTitle,
    description: service.desc,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.desc,
      url: `/services/${service.slug}`,
      images: [{ url: service.heroImage, alt: service.heroAlt }]
    }
  };
}

function DetailList({ title, items }: { title: string; items: readonly string[] }) {
  return <details className="sv-detail"><summary>{title}<span aria-hidden="true">+</span></summary><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></details>;
}

function specialistService(slug: string, offering: Offering): FleetService {
  const title = offering.editorial?.heading ?? offering.title;
  const scope = offering.editorial?.sections[0];
  return {
    slug, name: title, title: offering.title, metaTitle: offering.title, desc: offering.deliverable,
    heroImage: offering.photo, heroAlt: offering.alt,
    problem: scope?.paragraphs[0] ?? offering.example,
    audience: ['Teams with a recurring queue and an assigned owner who can review it'],
    painPoints: [], risks: [], body: [], metrics: [],
    responsibilities: offering.workflow, tasks: offering.workflow,
    tools: ['Approved workspace', 'Source records', 'Review queue'],
    controls: ['Keep each action tied to its source and approval.'],
    firstWeek: ['Agree on the starting queue and its reviewer', 'Review a representative task', 'Check the handoff and record what still needs approval'],
    inputs: ['Approved task instructions', 'A representative source record', 'Named owner and escalation rules'],
    workflow: offering.workflow,
    deliverables: [offering.deliverable, 'Dated work status and source references', 'Assigned next actions for unresolved items'],
    boundaries: [offering.owner],
    qualityControls: ['Review the output against the approved request', 'Verify the source date and current version', 'Confirm who owns any pending decision'],
    scenarios: [offering.example],
    faq: [
      { q: 'What should be included in the first example?', a: `${offering.deliverable} Use fictional or redacted records when scoping the work.` },
      { q: 'Where do exceptions go?', a: offering.owner },
      ...(offering.editorial?.questions ?? []).map(({ question, answer }) => ({ q: question, a: answer })),
    ],
    relatedServices: Object.entries(confirmedOfferings).filter(([id, item]) => id !== slug && item.group === offering.group).slice(0, 3).map(([id]) => id),
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const offering = confirmedOfferings[slug];
  const service = offering ? specialistService(slug, offering) : fleetServices.find((item) => item.slug === slug);
  if (!service) notFound();
  const handoff = offering ? undefined : editorial[slug];
  const review = guidance[slug as keyof typeof guidance];

  const url = `${base}/services/${service.slug}`;
  const related = service.relatedServices
    .map((relatedSlug) => offering ? specialistService(relatedSlug, confirmedOfferings[relatedSlug]) : fleetServices.find(item => item.slug === relatedSlug))
    .filter((item): item is (typeof fleetServices)[number] => Boolean(item));
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Services', item: `${base}/services` },
      { '@type': 'ListItem', position: 2, name: service.name, item: url }
    ]
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };

  return (
    <>
      <Header />
      <main id="main-content" className="service-landing">
        {!offering && <>
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.desc,
          url,
          image: `${base}${service.heroImage}`,
          provider: { '@type': 'Organization', '@id': 'https://stealthagents.com/#organization', name: 'Stealth Agents', url: 'https://stealthagents.com/' },
          serviceType: service.title
        }} />
        <JsonLd data={breadcrumbSchema} />
        <JsonLd data={faqSchema} />
        </>}

        <ServiceMotion />
        <header className="container sv-hero">
          <div className="sv-hero-copy">
            <Link className="sv-back" href={offering ? "/services#additional-services" : "/services"}>{offering ? "All services" : "← All services"}</Link>
            <h1>{handoff?.[0] ?? service.name}</h1>
            <p className="sv-intro">{service.desc}</p>
            <div className="sv-actions"><Link className="btn primary" href="/contact-us">{offering ? "Discuss this workflow" : "Find my support ↗"}</Link><a className="btn secondary" href="#what-you-can-delegate">Explore the service</a>{handoff && <a className="sv-text-link" href="#owner-handoff">Owner handoff</a>}</div>
          </div>
          <figure className="sv-hero-image"><Image src={service.heroImage} alt={service.heroAlt} width={1800} height={1000} priority sizes="(max-width: 900px) 92vw, (max-width: 1408px) 44vw, 620px"/>{!offering && <figcaption>{service.deliverables.join(' · ')}</figcaption>}</figure>
        </header>
        <nav className="container service-layout-nav" aria-label="On this page"><a href="#what-you-can-delegate">Scope</a><a href="#workflow">Workflow</a><a href="#working-example">Worked example</a><a href="#faq">FAQ</a></nav>

        <section className="container sv-section sv-intro-grid">
          <h2>Where this support helps</h2>
          <div><p className="sv-reveal">{service.problem}</p>{!offering && <ul className="sv-context-points">{service.painPoints.map(point => <li key={point}>{point}</li>)}</ul>}</div>
        </section>

        <section className="sv-section sv-scope" id="what-you-can-delegate"><div className="container">
          {offering && <span id="offering-scope" className="sv-legacy-anchor" />}
          <div className="sv-section-heading"><h2>What you can delegate</h2></div>
          <div className="sv-responsibilities">{service.responsibilities.map((item,i)=><details key={item} className="sv-responsibility" open={i===0}><summary><span>{item}</span><b aria-hidden="true">+</b></summary><div><p>{service.tasks[i] || service.desc}</p></div></details>)}</div>
          <div className="sv-tools"><span>Built around your workflow</span>{service.tools.map(tool=><strong key={tool}>{tool}</strong>)}</div>
        </div></section>

        <section className="container sv-section sv-outcomes"><div className="sv-section-heading"><h2>What you’ll receive</h2></div><div className="sv-deliverables">{service.deliverables.map((item,i)=><div key={item}><span className="sv-outcome-symbol" aria-hidden="true">{['↗','✓','↔'][i%3]}</span><h3>{item}</h3><p>{service.qualityControls[i % service.qualityControls.length]}</p></div>)}</div></section>

        <section className="sv-process sv-section" id="workflow"><div className="container sv-process-grid"><div className="sv-process-title"><p className="eyebrow">A thoughtful start</p><h2>How the work starts</h2></div><div className="sv-steps">{service.firstWeek.map((step,i)=><div className="sv-step" key={step}><span>{['Define the role','Put it into practice','Review together'][i] || 'Keep improving'}</span><h3>{step}</h3><p>{service.workflow[i % service.workflow.length]}</p></div>)}</div></div></section>

        <section className="container sv-section sv-fit"><div><p className="eyebrow">The right fit matters</p><h2>Built for teams<br/>like yours.</h2></div><div>{service.audience.map(item=><p className="sv-fit-line" key={item}><span aria-hidden="true">↗</span>{item}</p>)}</div></section>

        <section className="sv-proof"><div className="container"><TestimonialsRail /></div></section>

        <section className="container sv-section sv-details-grid"><div><p className="eyebrow">Clear expectations, from day one</p><h2>The details that<br/>make it work.</h2><p>Explore the scope and safeguards before choosing your support.</p></div><div>
          <DetailList title="What we’ll need from you" items={service.inputs}/>
          <DetailList title="Decisions you keep" items={service.boundaries}/>
          <DetailList title="What to track" items={service.metrics}/>
          <DetailList title="Risks and safeguards" items={[...service.risks,...service.controls]}/>
          <DetailList title="Situations we’ll plan for" items={[...service.painPoints,...service.scenarios]}/>
          <details className="sv-detail sv-context"><summary>More about this service<span aria-hidden="true">+</span></summary><div>{offering ? offering.editorial?.sections.slice(0, 2).map(({heading,paragraphs},index)=><section key={heading}><h3>{heading}</h3>{paragraphs.slice(index===0?1:0).map(paragraph=><p key={paragraph}>{paragraph}</p>)}</section>) : service.body.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div></details>
        </div></section>

        {handoff && <section className="container sv-owner-handoff" id="owner-handoff">
          <h2>{handoff[1]}</h2><p>{handoff[2]}</p><Link className="sv-text-link" href="/contact-us">Discuss the handoff</Link>
        </section>}
        {offering ? (
          <section id="working-example" className="container sv-section">
            <span id="offering-example" className="sv-legacy-anchor" />
            <h2>How a real exception reaches the right owner</h2><p>{offering.example}</p>
            {offering.editorial?.sections.slice(2).map(({heading,paragraphs})=><div key={heading}><h3>{heading}</h3>{paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div>)}
            <span id="offering-handoff" className="sv-legacy-anchor" />
            <h3>Who owns the decision</h3><p>{offering.owner}</p>
          </section>
        ) : <OperatingNotes slug={slug} className="container sv-section" />}
        <section id="faq" className={handoff ? "sv-faq sv-section sv-mapped-faq" : "sv-faq sv-section"}><div className="container sv-details-grid"><h2>Frequently asked questions</h2><div>{service.faq.map(item=><details className="sv-detail" key={item.q}><summary>{item.q}<span aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}{offering && <span id="offering-faq" className="sv-legacy-anchor" />}<details className="sv-detail"><summary>What should the reviewer check next?<span aria-hidden="true">+</span></summary><p data-redo-review="">{review}</p></details></div></div></section>

        <section className="container sv-section"><div className="sv-section-heading"><h2>A little more support.</h2><Link className="sv-text-link" href="/services">Explore every service ↗</Link></div><div className="sv-related">{related.map(item=><Link key={item.slug} href={`/services/${item.slug}`}><div><Image src={item.heroImage} alt={item.heroAlt} width={900} height={540} sizes="(max-width:700px) 100vw, 50vw"/></div><h3>{item.name}<span aria-hidden="true">↗</span></h3><p>{item.desc}</p></Link>)}</div></section>
        {offering ? <CTA title="Plan the first handoff" description="Bring a representative task, its approved source and the name of the reviewer." label="Schedule a consultation" /> : <CTA />}
      </main>
      <Footer />
    </>
  );
}
