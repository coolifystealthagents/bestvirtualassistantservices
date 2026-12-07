export const site = {
  domain: 'BestVirtualAssistantServices.com',
  url: 'https://bestvirtualassistantservices.com',
  slug: 'bestvirtualassistantservices',
  brand: 'Best Virtual Assistant Services',
  primary: 'best virtual assistant services',
  audience: 'buyers comparing VA service companies, plans, role scope, and use cases',
  angle: 'plain-English comparisons and checklists for picking the best VA service for each role',
  color: '#0891b2',
  accent: '#4d7c0f'
} as const;

export const roles = ['Executive assistant', 'Customer support assistant', 'Lead follow-up assistant', 'Operations assistant', 'Bookkeeping support assistant', 'CRM assistant'] as const;
export const industries = ['real estate', 'healthcare offices', 'legal teams', 'ecommerce stores', 'coaches and agencies', 'home services'] as const;


export const comparisonRows = [
  { option: 'Freelance VA', bestFor: 'Low-risk admin tasks, short projects, and teams that can train directly.', ask: 'Who covers sick days, missed shifts, and quality checks?' },
  { option: 'Managed virtual assistant service', bestFor: 'Recurring support where screening, backup, and replacement help matter.', ask: 'Who manages the assistant each week, and what does replacement support include?' },
  { option: 'Specialist VA agency', bestFor: 'Customer support, real estate, legal admin, healthcare admin, ecommerce, or sales ops.', ask: 'Show examples of the exact role, tools, and scripts you have supported.' },
  { option: 'Local employee', bestFor: 'In-person tasks, sensitive judgment calls, or roles needing deep company context.', ask: 'Is the workload steady enough to justify payroll, benefits, and management time?' },
];

export const vettingSteps = [
  { title: 'Write the job in plain words', text: 'List the tools, task volume, hours, and the decisions the assistant cannot make.' },
  { title: 'Ask for role examples', text: 'A good provider can explain similar work, training steps, and common failure points.' },
  { title: 'Run a small paid test', text: 'Use 3 to 5 real tasks. Check accuracy, speed, notes, and when they ask for help.' },
  { title: 'Score the first week', text: 'Review missed items, customer impact, response time, and whether the handoff got easier.' },
];

export const providerQuestions = [
  'Who screens the assistant and what do you test?',
  'Who trains the assistant on our tools and examples?',
  'What happens if the assistant is sick, quits, or is not a fit?',
  'How are passwords, customer data, refunds, and approvals handled?',
  'Can we start with a small pilot before adding more hours?',
  'What reports or scorecards do we see each week?',
];

export const reviewCriteria = [
  { label: 'Screening', score: '25%', note: 'Role tests, writing samples, reference checks, and tool comfort.' },
  { label: 'Management help', score: '25%', note: 'Who checks the work, handles misses, and replaces a poor fit.' },
  { label: 'Security basics', score: '20%', note: 'Password sharing rules, least-access setup, and customer-data boundaries.' },
  { label: 'Role match', score: '20%', note: 'Proof the provider has staffed the same kind of assistant before.' },
  { label: 'Pilot terms', score: '10%', note: 'A small paid test before a long contract or bigger hour block.' },
] as const;

export const homepageImages = {
  hero: {
    url: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=900&q=80',
    alt: 'Business owner reviewing virtual assistant service notes on a laptop',
  },
  scorecard: {
    url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80',
    alt: 'Editorial team comparing provider scorecards on a conference table',
  },
  comparisonDesk: {
    url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    alt: 'Review desk with notes, rating sheets, and laptop used to compare assistant providers',
  },
} as const;


export const faqs = [
  { q: 'What is the best virtual assistant service?', a: 'The best service depends on the work. A simple admin role may fit a freelance VA. Customer support, CRM, or phone work often needs a managed provider with training, backup, and quality checks.' },
  { q: 'How much should I budget for a virtual assistant?', a: 'Budget depends on the role, hours, country, management help, and coverage needs. Compare the task scope and support model before you compare terms.' },
  { q: 'What should I delegate first?', a: 'Start with repeatable tasks: inbox sorting, calendar cleanup, CRM updates, simple reports, appointment setting, order checks, or first-draft replies.' },
  { q: 'Should I hire a VA or an employee?', a: 'Use a VA when the work is repeatable and remote-friendly. Hire an employee when the role needs in-person work, sensitive judgment, or deep internal ownership.' },
];

export const guideSources = [
  { name: 'U.S. Bureau of Labor Statistics', url: 'https://www.bls.gov/oes/current/oes436014.htm', note: 'Reference point for U.S. administrative assistant wage context.' },
  { name: 'SBA hiring guidance', url: 'https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees', note: 'General hiring and employee-management guidance for small businesses.' },
  { name: 'NIST small business cybersecurity', url: 'https://www.nist.gov/itl/smallbusinesscyber', note: 'Useful baseline for password, access, and data-safety planning.' },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  published?: string;
  modified?: string;
  minutes: number;
  keyTakeaways: string[];
  sections: { heading: string; body: string; bullets?: string[] }[];
  faq: { q: string; a: string }[];
  sources?: { name: string; url: string; note?: string }[];
  featuredImage?: string;
  relatedArticles?: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-the-best-virtual-assistant-service",
    title: "How to Choose the Best Virtual Assistant Service Without Getting Locked Into the Wrong Fit",
    excerpt: "A practical buyer checklist for comparing managed virtual assistant services by role scope, supervision, security, replacement support, and first-week proof instead of public pricing claims.",
    minutes: 9,
    keyTakeaways: ["Start with one role and one workflow before comparing providers.", "Ask who screens, trains, reviews, and replaces the assistant if the first match is not right.", "Compare access controls, manager involvement, and first-week scorecards before contract terms.", "Use a short paid pilot or tightly scoped first month to prove the fit with real tasks."],
    sections: [
    { heading: "Start with the work, not the provider list", body: "The best virtual assistant service is the one that can support your exact workflow with clear ownership. Before you compare names, write the first role in plain language: the tools used, the weekly volume, the expected hours, the examples of good work, and the decisions that stay with your team. If the role is still fuzzy, use the site’s <a href=\"/provider-vetting\">provider vetting questions</a> to turn a broad idea into a testable brief. A provider cannot be fairly judged until each one is looking at the same work queue. This also protects the buyer from a common comparison mistake: treating every assistant service as interchangeable because the sales pages use similar words. A strong brief makes differences visible. One provider may be better at executive support, another at customer queues, and another at specialist operations work. When the role is written first, the discussion moves from vague confidence to evidence: examples, staffing process, review cadence, access rules, and what the provider does when the first match misses the mark." },
    { heading: "Compare management support, not just matching", body: "Many buyers ask whether a service can find a virtual assistant. The stronger question is what happens after the match. Ask who trains the assistant on your examples, who checks the first week of work, who handles misses, and how replacement support works if the fit is wrong. The <a href=\"/compare\">VA service comparison framework</a> is useful because it separates freelance help, managed staffing, specialist agencies, and employee hiring by the management burden each option leaves on your side." },
    { heading: "Check security before sharing live systems", body: "Remote assistance works best when access is planned before onboarding. Use named accounts, multi-factor authentication, least-access permissions, a password manager, and written offboarding steps. The <a href=\"https://www.nist.gov/itl/smallbusinesscyber\" target=\"_blank\" rel=\"noopener noreferrer\">NIST small business cybersecurity guidance</a> is a practical outside baseline for thinking about passwords, devices, and sensitive business systems. This is especially important for inboxes, CRMs, customer records, bookkeeping tools, and calendar access. Security planning should be part of the buying conversation, not a technical cleanup after the assistant starts. Ask whether the provider expects shared passwords, how accounts are removed when an assignment ends, whether assistants work from personal or managed devices, and how exceptions are reported. A buyer does not need an enterprise security department to ask these questions. The point is to make access intentional before live customer or financial information enters the workflow." },
    { heading: "Use a first-week scorecard", body: "A good first week should prove whether the assistant can follow examples, ask the right questions, and leave useful notes. Score accuracy, response time, escalation behavior, written handoff quality, and how much manager review was still needed. For role-specific examples, compare the service pages for <a href=\"/services/inbox-and-correspondence-support\">inbox and correspondence support</a>, CRM administration, and customer inbox support. Each role needs different proof, so one generic interview is not enough. The scorecard should be small enough to use every day during onboarding. A manager might review ten calendar changes, ten CRM updates, or ten customer replies and mark whether the output was accurate, timely, properly escalated, and easy to understand. If review time stays high after several rounds, the issue may be the candidate, the training material, or the task choice. The scorecard helps separate those causes before the company expands the role." },
    { heading: "Red flags when comparing services", body: "Watch for providers that cannot explain who supervises the assistant after placement, how missed work is corrected, or what replacement support actually includes. Another red flag is a sales conversation that jumps straight to broad availability without asking about tools, task volume, schedule, approvals, and data sensitivity. Good providers slow the discussion down enough to understand the operating environment. They should ask what good work looks like, which tasks are blocked without approval, where the assistant will record notes, and how the first week will be reviewed. If those details are skipped, the buyer may be left managing a vague arrangement with no clear quality owner." },
    { heading: "Questions to ask before the first call", body: "Before speaking with any provider, prepare five answers. What work should come off your plate first? Which systems will the assistant use? What hours or response window matter? Who reviews early work? What decisions must remain owner-only? These answers make the first provider call more productive because they force the conversation into real operations. The provider can then explain candidate fit, training, reporting, and limits. Without those answers, every provider can sound capable because the job has not been made specific enough to test." },
    { heading: "How to judge the first month", body: "The first month should be judged by observed work, not by how smooth the sales process felt. Review whether the assistant followed examples, asked useful questions, protected approval boundaries, and made the manager's work easier. Look at the number of corrections, the kinds of mistakes, and the amount of time spent explaining the same instruction twice. A successful first month does not mean the assistant is ready for every task in the business. It means the first workflow is stable enough to continue, improve, or carefully expand." },
    { heading: "When to contact a staffing partner", body: "Contact a provider after you can describe the role, not before. You do not need a perfect operating manual, but you should know the first task lane, the tools involved, the schedule, the review owner, and the work that the assistant must never approve alone. If you want help turning that into a staffing brief, start with the <a href=\"/contact-us\">contact-us planning form</a> and share the workflow you want covered first." }
    ],
    faq: [
    { q: "What is the first thing to compare between virtual assistant services?", a: "Compare whether each service can support the same written role, including tools, hours, review, replacement support, and access controls. A provider list is only useful after the work is defined." },
    { q: "Should I choose a freelance VA or a managed VA service?", a: "A freelance VA can fit low-risk tasks when your team can train and supervise directly. A managed service can fit recurring work when screening, backup, replacement, and quality review matter." },
    { q: "How long should the first test be?", a: "Use a small first week or tightly scoped first month with real examples, safe access, and a scorecard. Expand only after the original lane is accurate and easy to review. A rushed handoff often creates hidden manager work. The assistant may complete tasks, but the owner spends the same amount of time checking, correcting, and explaining. A better sequence is slower at the start and faster later. The first month should make the workflow clearer, not merely move unfinished thinking from the owner to a new person." }
    ],
    sources: [
    { name: "National Institute of Standards and Technology", url: "https://www.nist.gov/itl/smallbusinesscyber", note: "Small business cybersecurity guidance for access and password planning." }
    ]
  }
];

export const allPaths = ['/', '/blog', '/contact-us', '/compare', '/provider-vetting', '/privacy', '/terms', '/thank-you', '/alternatives', ...blogPosts.map((p) => `/blog/${p.slug}`)];

export const staffingOffer = {
  fit: [
    'business owners who need reliable remote staff but do not want to screen alone',
    'teams that want trained support, backup coverage, and a clear manager path',
    'companies that need help with admin, operations, customer support, calls, bookkeeping, development, or marketing work',
  ],
  included: [
    'a task list written as one clear role with limits and owner-only decisions',
    'the skills, schedule, tools, and communication needs a candidate must match',
    'questions about SOPs, reporting, review, and safe tool access',
    'the management and replacement support you should ask a provider to explain',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality while the person is learning the role?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingFitNote = 'Every staffing plan depends on the role, schedule, tools, and the amount of management you can provide. Your answers help a staffing partner see whether the request fits.';
