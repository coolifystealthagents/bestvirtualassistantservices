import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Header, Footer, CTA, JsonLd } from '../../components';
import { blogPosts, site } from '../../data';
import { allBlogPosts } from '../../content-library';
import { ArticleNavigation, type ArticleNavigationItem } from './ArticleNavigation';

export function generateStaticParams() {
  return allBlogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = allBlogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${site.url}/blog/${post.slug}` },
    ...(post.featuredImage ? {
      openGraph: {
        title: post.title,
        description: post.excerpt,
        url: `${site.url}/blog/${post.slug}`,
        siteName: site.brand,
        type: 'article' as const,
        publishedTime: post.published,
        modifiedTime: post.modified,
        images: [{ url: `${site.url}${post.featuredImage}`, alt: post.title }],
      },
      twitter: { card: 'summary_large_image' as const, title: post.title, description: post.excerpt, images: [`${site.url}${post.featuredImage}`] },
    } : {}),
  };
}

function escapeAttribute(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function escapeText(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderArticleLinks(html: string) {
  return html.replace(/\[([^\]\n]+)\]\((\/[^\s)]*|https?:\/\/[^\s)]+)\)/g, (markdown, label: string, href: string) => {
    const safeInternal = href.startsWith('/') && !href.startsWith('//');
    const safeExternal = /^https?:\/\//.test(href);
    if (!safeInternal && !safeExternal) return markdown;
    const externalAttributes = safeExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${escapeAttribute(href)}"${externalAttributes}>${escapeText(label)}</a>`;
  });
}

const october2RenderedLinkSlugs = new Set([
  'virtual-assistant-company',
  'virtual-assistant-total-cost-comparison',
  'virtual-assistant-onboarding-timeline-plan',
  'virtual-assistant-paid-work-sample-design',
  'virtual-assistant-scope-change-control',
  'virtual-assistant-communication-cadence-plan',
  'virtual-assistant-time-zone-coverage-design',
  'virtual-assistant-travel-planning-brief',
  'virtual-assistant-access-provisioning-checklist',
  'virtual-assistant-performance-review-scorecard',
  'virtual-assistant-invoice-verification-guide',
  'virtual-assistant-replacement-clause-review',
  'virtual-assistant-knowledge-transfer-package',
  'virtual-assistant-delegation-readiness-assessment',
  'property-management-virtual-assistant-tenant-communications',
  'construction-virtual-assistant-bid-coordination',
  'architecture-firm-virtual-assistant-submittal-tracking',
  'saas-virtual-assistant-customer-onboarding-scope',
  'online-course-virtual-assistant-student-operations',
  'membership-association-virtual-assistant-renewal-operations',
  'nonprofit-virtual-assistant-donor-records-workflow',
  'marketplace-seller-virtual-assistant-catalog-operations',
  'healthcare-virtual-assistant-referral-coordination',
  'accounting-firm-virtual-assistant-client-document-intake',
  'insurance-agency-virtual-assistant-policy-service-intake',
  'home-services-virtual-assistant-dispatch-intake',
]);

function headingSlug(label: string) {
  return label
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';
}

type MarkdownBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

function parseMarkdownBlocks(markdown: string): MarkdownBlock[] {
  return markdown
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
      if (lines.length >= 2 && lines[0].startsWith('|') && /^\|?\s*:?-{3,}/.test(lines[1])) {
        const cells = (line: string) => line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
        return { type: 'table', headers: cells(lines[0]), rows: lines.slice(2).map(cells) } as MarkdownBlock;
      }
      if (lines.length === 1 && lines[0].startsWith('### ')) {
        return { type: 'heading3', text: lines[0].slice(4).trim() } as MarkdownBlock;
      }
      if (lines.every((line) => line.startsWith('- '))) {
        return { type: 'list', items: lines.map((line) => line.slice(2).trim()) } as MarkdownBlock;
      }
      return { type: 'paragraph', text: lines.join(' ') } as MarkdownBlock;
    });
}

function renderInlineHtml(text: string, renderLinks: boolean) {
  return renderLinks ? renderArticleLinks(text) : text;
}

function ArticleHtml({ html, renderLinks }: { html: string; renderLinks: boolean }) {
  const blocks = parseMarkdownBlocks(html);
  return (
    <div className="article-prose">
      {blocks.map((block, index) => {
        if (block.type === 'heading3') {
          return <h3 key={index} id={headingSlug(block.text)} dangerouslySetInnerHTML={{ __html: renderInlineHtml(block.text, renderLinks) }} />;
        }
        if (block.type === 'list') {
          return <ul key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex} dangerouslySetInnerHTML={{ __html: renderInlineHtml(item, renderLinks) }} />)}</ul>;
        }
        if (block.type === 'table') {
          return (
            <div className="article-table-wrap" key={index}>
              <table className="article-table">
                <thead>
                  <tr>{block.headers.map((header, cellIndex) => <th key={cellIndex} scope="col" dangerouslySetInnerHTML={{ __html: renderInlineHtml(header, renderLinks) }} />)}</tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex} dangerouslySetInnerHTML={{ __html: renderInlineHtml(cell, renderLinks) }} />)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return <p key={index} dangerouslySetInnerHTML={{ __html: renderInlineHtml(block.text, renderLinks) }} />;
      })}
    </div>
  );
}

const publicationDateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

function formatPublicationDate(value: string) {
  return publicationDateFormatter.format(new Date(`${value}T00:00:00Z`));
}

function createArticleHeadingIds() {
  const usedIds = new Map<string, number>();

  return (label: string) => {
    const baseId = label
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section';
    const occurrence = (usedIds.get(baseId) || 0) + 1;
    usedIds.set(baseId, occurrence);
    return occurrence === 1 ? baseId : `${baseId}-${occurrence}`;
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = allBlogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const relatedPosts = (post.relatedArticles || []).flatMap((relatedSlug) => {
    const related = allBlogPosts.find((candidate) => candidate.slug === relatedSlug);
    return related ? [related] : [];
  });
  const nextHeadingId = createArticleHeadingIds();
  const articleNavigationItems: ArticleNavigationItem[] = [];
  const addNavigationHeading = (label: string) => {
    const id = nextHeadingId(label);
    articleNavigationItems.push({ id, label });
    return id;
  };
  const topBannerHeading = 'Turn this guide into a clear role brief';
  const topBannerHeadingId = nextHeadingId(topBannerHeading);
  const keyTakeawaysHeadingId = nextHeadingId('Key takeaways');
  let middleBannerHeadingId: string | undefined;
  const sectionWeight = (section: { heading: string; body: string; bullets?: string[] }) =>
    section.heading.length + section.body.length + (section.bullets?.join(' ').length ?? 0);
  const totalSectionWeight = post.sections.reduce((sum, section) => sum + sectionWeight(section), 0) || 1;
  let runningSectionWeight = 0;
  let middleBannerIndex = 0;
  let middleBannerDistance = Number.POSITIVE_INFINITY;
  post.sections.forEach((section, index) => {
    runningSectionWeight += sectionWeight(section);
    if (/^references$/i.test(section.heading.trim())) return;
    const distance = Math.abs(runningSectionWeight / totalSectionWeight - 0.5);
    if (distance < middleBannerDistance) {
      middleBannerDistance = distance;
      middleBannerIndex = index;
    }
  });
  const sectionsWithHeadingIds = post.sections.map((section, index) => {
    const isReferences = /^references$/i.test(section.heading.trim());
    const headingId = isReferences ? nextHeadingId(section.heading) : addNavigationHeading(section.heading);
    if (index === middleBannerIndex) middleBannerHeadingId = nextHeadingId('Compare every provider against the same workflow');
    return { section, headingId, isReferences };
  });
  const bottomBannerHeadingId = nextHeadingId('Turn your task list into a clear role brief');
  const faqHeadingId = post.faq.length ? nextHeadingId('FAQ') : undefined;
  const relatedHeadingId = relatedPosts.length ? nextHeadingId('Continue the service review') : undefined;

  return (
    <>
      <Header />
      <main>
        <article className="section">
          <div className="container article-shell">
            <header className="article-header owner-split-hero">
              {post.published ? <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: post.title, datePublished: post.published, dateModified: post.modified || post.published, mainEntityOfPage: `${site.url}/blog/${post.slug}`, publisher: { '@type': 'Organization', name: site.brand } }} /> : null}
              <div className="article-hero-copy">
                <p className="eyebrow">{site.brand} blog</p>
                <h1>{post.title}</h1>
                <p className="lead">{post.excerpt}</p>
                {post.published ? <time className="article-date" dateTime={post.published}>Published {formatPublicationDate(post.published)}</time> : null}
                <p className="article-meta">{post.minutes} minute read</p>
              </div>
              {post.featuredImage ? <img className="article-hero-image" data-article-hero="true" src={post.featuredImage} alt={post.title} width="1200" height="630" loading="eager" /> : null}
            </header>

            <div className="article-content-layout">
              <ArticleNavigation items={articleNavigationItems} />
              <div className="article-body">
                <aside className="article-rotation-banner article-rotation-banner-top" data-article-banner="true" data-owner-banner="true">
                  <div className="owner-banner-panel">
                    <div className="owner-banner-copy">
                      <p className="eyebrow">Role planning checkpoint</p>
                      <h2 id={topBannerHeadingId}>{topBannerHeading}</h2>
                      <p>Share the work queue, tools, review owner, and approval limits before adding outside support.</p>
                    </div>
                    <a className="btn owner-sheet-banner-button" data-banner-cta="true" href="/contact-us">Contact Us</a>
                  </div>
                </aside>

                <section className="card article-card">
                  <h2 id={keyTakeawaysHeadingId}>Key takeaways</h2>
                  <ul>
                    {post.keyTakeaways.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>

                {sectionsWithHeadingIds.map(({ section, headingId, isReferences }, index) => (
                  <section className={`card article-card${isReferences ? ' article-references' : ''}`} key={headingId}>
                    <h2 id={headingId}>{section.heading}</h2>
                    <ArticleHtml html={section.body} renderLinks={october2RenderedLinkSlugs.has(post.slug)} />
                    {section.bullets ? (
                      <ul>
                        {section.bullets.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    ) : null}
                    {index === middleBannerIndex ? (
                      <aside className="article-rotation-banner article-rotation-banner-middle" data-article-banner="true" data-owner-banner="true">
                        <div className="owner-banner-panel">
                          <div className="owner-banner-copy">
                            <p className="eyebrow">Midpoint planning check</p>
                            <h2 id={middleBannerHeadingId}>Compare every provider against the same workflow</h2>
                            <p>Use one task lane, one reviewer, and one quality check so each provider conversation is easier to judge.</p>
                          </div>
                          <a className="btn owner-sheet-banner-button" data-banner-cta="true" href="/contact-us">Contact Us</a>
                        </div>
                      </aside>
                    ) : null}
                  </section>
                ))}

                {post.faq.length ? (
                  <section className="card article-card">
                    <h2 id={faqHeadingId}>FAQ</h2>
                    {post.faq.map((item) => (
                      <div className="faq-item" key={item.q}>
                        <h3>{item.q}</h3>
                        <p>{item.a}</p>
                      </div>
                    ))}
                  </section>
                ) : null}

                {relatedPosts.length ? (
                  <aside className="card article-card" aria-label="Related Blog guides">
                    <p className="eyebrow">Related Blog guides</p>
                    <h2 id={relatedHeadingId}>Continue the service review</h2>
                    <ul>
                      {relatedPosts.map((related) => <li key={related.slug}><a href={`/blog/${related.slug}`}>{related.title}</a></li>)}
                    </ul>
                  </aside>
                ) : null}

                <aside className="article-rotation-banner article-rotation-banner-bottom" data-article-banner="true" data-owner-banner="true">
                  <div className="owner-banner-panel">
                    <div className="owner-banner-copy">
                      <p className="eyebrow">Next step</p>
                      <h2 id={bottomBannerHeadingId}>Turn your task list into a clear role brief</h2>
                      <p>Tell us what fills your week. We will help you shape a practical starting role and a safe handoff plan.</p>
                    </div>
                    <a className="btn owner-sheet-banner-button" data-banner-cta="true" href="/contact-us">Contact Us</a>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </article>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
