import { Header, Footer } from "../components";
import { allResearchPosts, frozenAug10ResearchRank } from "../content-library";
import { site } from "../data";
const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
export const metadata = {
  title: 'Research',
  description:
    "Original research and source-backed analysis for planning Philippines-based support.",
  alternates: { canonical: '/research' },
};
export default function Research() {
  const clusters = [
    "All Research",
    "Hiring Controls",
    "Scope Benchmarks",
    "Workflow Design",
  ];
  const posts = [...allResearchPosts].sort((a, b) => {
    const dateOrder = b.published.localeCompare(a.published);
    if (dateOrder) return dateOrder;
    const aRank = frozenAug10ResearchRank.get(a.slug);
    const bRank = frozenAug10ResearchRank.get(b.slug);
    if (aRank !== undefined || bRank !== undefined) {
      if (aRank === undefined) return 1;
      if (bRank === undefined) return -1;
      return aRank - bRank;
    }
    return a.slug.localeCompare(b.slug);
  });
  if (!posts.length) return <><Header/><main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/delegating-admin-tasks-on-the-job-training-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 32, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/delegating-admin-tasks-on-the-job-training-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Virtual assistant training: 52.2% cite over 1 month of on-the-job training</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/assistant-scheduling-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 32, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/assistant-scheduling-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Assistant scheduling: 60.1% of office assistants have high control over priorities</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/which-assistant-role-fits-your-workload-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 32, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/which-assistant-role-fits-your-workload-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which assistant role fits your workload?</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/tasks-to-delegate-to-virtual-assistants\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 32, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/tasks-to-delegate-to-virtual-assistants.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Virtual assistant tasks: How do time zones affect bookings?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div style={{maxWidth:1080,margin:"0 auto",padding:"60px 5% 0"}}><h1 style={{fontSize:"clamp(34px,5vw,56px)",lineHeight:1.17}}>Research</h1><p style={{marginTop:18,fontSize:18,lineHeight:1.6}}>For 10 hours a month, Time etc listed $390 and TaskBullet US listed $270. We checked six plans to see how the cost changes with use.</p></div><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/virtual-assistant-pricing-comparison\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(24, 42, 39);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/virtual-assistant-pricing-comparison.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Virtual assistant pricing comparison for small teams</strong><span>Read the study &rarr;</span></span></a></div>"}} /></main><Footer/></>;
return (
    <>
      <Header />
      <main className="research-index-page"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/tasks-to-delegate-to-virtual-assistants\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 32, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/tasks-to-delegate-to-virtual-assistants.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Virtual assistant tasks: How do time zones affect bookings?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/delegating-admin-tasks-on-the-job-training-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 32, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/delegating-admin-tasks-on-the-job-training-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Virtual assistant training: 52.2% cite over 1 month of on-the-job training</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/virtual-assistant-pricing-comparison\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(24, 42, 39);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/virtual-assistant-pricing-comparison.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Virtual assistant pricing comparison for small teams</strong><span>Read the study &rarr;</span></span></a></div>"}} />
        <section className="research-hero">
          <div className="container research-hero-grid">
            <div>
              <p className="eyebrow">Research Library</p>
              <h1>Source-backed research for better staffing decisions</h1>
              <p className="lead">
                Use these reports to compare roles, costs, controls, and
                onboarding decisions before building a Philippines-based support
                team.
              </p>
              <div className="research-meta">
                <span>{posts.length || 0} reports</span>
                <span>Methodology notes</span>
                <span>Buyer controls</span>
              </div>
            </div>
            <aside className="research-hero-card"><img src="/photos/research.webp" alt="Research notes and a laptop on a working desk" width="1200" height="800"/></aside>
          </div>
        </section>
        <section className="section research-library-section">
          <div className="container">

            <div className="research-card-grid">
              {posts.length ? (
                posts.map((p, i) => (
                  <a
                    className="research-library-card"
                    href={`/research/${p.slug}`}
                    key={p.slug}
                  >
                    <img src={p.thumbnail || "/photos/research.webp"} alt={p.title} width="1200" height="675" loading="lazy"/><span className="research-card-badge">
                      Research
                    </span>
                    <h2>{p.title}</h2>
                    <p className="research-card-highlight">
                      Published{" "}
                      <time dateTime={p.published}>{formatDate(p.published)}</time> ·
                      Planning signal: compare the role, review owner, and
                      handoff risk before hiring.
                    </p>
                    <p className="research-card-excerpt">{p.excerpt}</p>
                    <div className="research-card-meta">
                      <span>{site.brand} Research</span>
                      <span>{p.readingMinutes} min read</span>
                      <span>Source-backed</span>
                    </div>
                  </a>
                ))
              ) : (
                <div className="research-library-card empty-state">
                  <span className="research-card-badge">Coming soon</span>
                  <h2>Research is being prepared</h2>
                  <p className="research-card-highlight">
                    The library will group reports by buyer controls,
                    benchmarks, and workflow design.
                  </p>
                  <p className="research-card-excerpt">
                    Visit the blog for practical planning guides while formal
                    research pages are prepared.
                  </p>
                  <a className="btn primary" href="/blog">
                    Visit the blog
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="section research-methodology">
          <div className="container">
            <h2>Methodology and use</h2>
            <p>
              Each research page should make assumptions visible, separate
              sourced facts from recommendations, and translate findings into a
              role brief your team can review.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
