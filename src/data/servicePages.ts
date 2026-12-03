import type { IconKey } from './icons';
// Long-form content for each service page at /services/<slug>.
// The short card text on the homepage lives in site.ts → services.

export interface ServicePage {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  lede: string;
  tint: 'blue' | 'peach' | 'mint' | 'lilac';
  // Case studies to show, by file name in src/content/work (first two also appear in the hero).
  // Leave empty to hide the work section; the hero then shows an animated glass composition.
  work: string[];
  deliverables: { title: string; text: string; icon: IconKey }[];
  process: { title: string; text: string; icon?: IconKey }[];
  // Hero: three real screens, fanned (work slug links to the case study).
  fan: { image: string; label: string; work: string }[];
  tools: string[];
  // Index into site.ts → reviews.
  review: number;
  faq: { q: string; a: string }[];
}

const pricingAnswer =
  'Two ways: a monthly retainer at $6,900 with unlimited requests, one active at a time, which you can pause or cancel any time, or a one-time project from $5,000 with a fixed scope and milestones. The strategy call is free.';

export const servicePages: ServicePage[] = [
  {
    slug: 'product-design',
    seoTitle: 'SaaS Product Design Agency: UI/UX for dashboards | Fackt',
    seoDescription:
      'Product design for SaaS and tech companies: UX audits, user flows, high fidelity UI, design systems, prototypes and mobile apps, handed off ready for development.',
    headline: 'Product design that grows activation and retention.',
    lede: 'We find where users get stuck or leave, then design the flows, dashboards and mobile apps that fix it, from the first user flow to dev-ready UI.',
    fan: [{ image: '/uploads/viewmax-screen.webp', label: 'ViewMax', work: 'viewmax' }, { image: '/uploads/promote-app-screen.webp', label: 'Promote.fun', work: 'promote-app' }, { image: '/uploads/glowtify-screen.webp', label: 'Glowtify', work: 'glowtify' }],
    tint: 'blue',
    work: ['communi', 'floxy', 'glowtify', 'promote-app', 'viewmax', 'earntask'],
    deliverables: [
      { title: 'UX audit', text: 'A clear review of where users get stuck, with prioritized fixes.', icon: 'audit' },
      { title: 'User flows and structure', text: 'Onboarding, core workflows and navigation mapped before any pixels.', icon: 'flows' },
      { title: 'High fidelity UI', text: 'Every screen and every state: empty, loading, error and success.', icon: 'ui' },
      { title: 'Design systems', text: 'Components, tokens and documentation your team can build on.', icon: 'system' },
      { title: 'Interactive prototypes', text: 'Clickable flows to test with users, investors or your team.', icon: 'proto' },
      { title: 'Mobile and desktop apps', text: 'Native feeling iOS, Android and desktop interfaces.', icon: 'apps' },
    ],
    process: [
      { title: 'Strategy call', text: 'We map your users, goals and the screens that matter most.' },
      { title: 'Audit and flows', text: 'We review what exists and agree on structure and flows.' },
      { title: 'Design and prototype', text: 'High fidelity UI, reviewed with you in short cycles.' },
      { title: 'Handoff and support', text: 'Dev-ready files, specs and support while your team builds.' },
    ],
    tools: ['Figma', 'Rive', 'Framer'],
    review: 0,
    faq: [
      { q: 'Can you work inside our existing Figma files and design system?', a: 'Yes. We can extend the system you already have, or build one with you if it does not exist yet.' },
      { q: 'How long does a product design project take?', a: 'Most projects take 2 to 6 weeks. A landing page or a focused redesign is usually 1 to 2 weeks, a full product or MVP 3 to 6. On a retainer, requests have a 24 hour turnaround.' },
      { q: 'Do you build the product too?', a: 'For products we hand off dev-ready designs to your engineers and stay available while they build. Websites we can design and build ourselves.' },
      { q: 'How does pricing work?', a: pricingAnswer },
    ],
  },
  {
    slug: 'web-design-development',
    seoTitle: 'SaaS Website Design: Framer, Webflow and code | Fackt',
    seoDescription:
      'Website design and development for SaaS and tech: landing pages, marketing sites and redesigns that turn visitors into signups, built in Framer, Webflow or custom code.',
    headline: 'Websites for SaaS and tech that turn visitors into signups.',
    lede: 'From pre-launch landing pages to complete marketing site redesigns, we design and build sites that explain your product fast and make the next step obvious.',
    fan: [{ image: '/uploads/viewmax-website.webp', label: 'ViewMax', work: 'viewmax' }, { image: '/uploads/tradox-screen.webp', label: 'TradoxVPS', work: 'tradox' }, { image: '/uploads/earntask-screen.webp', label: 'EarnTask', work: 'earntask' }],
    tint: 'peach',
    work: ['viewmax', 'story-story', 'tradox', 'earntask'],
    deliverables: [
      { title: 'Landing pages', text: 'Focused pages for launches, campaigns and paid traffic.', icon: 'landing' },
      { title: 'Marketing site redesigns', text: 'Structure, messaging hierarchy and visuals rebuilt around your product.', icon: 'redesign' },
      { title: 'No-code or code builds', text: 'Framer and Webflow sites your team can edit without a developer, or a custom coded build when you need more.', icon: 'build' },
      { title: 'CMS setup', text: 'Blog, changelog, case studies and careers you can update yourself.', icon: 'cms' },
      { title: 'Interactions and animation', text: 'Motion that guides attention instead of distracting from it.', icon: 'interactions' },
      { title: 'SEO-ready structure', text: 'Clean headings, metadata and performance from day one.', icon: 'seo' },
    ],
    process: [
      { title: 'Strategy call', text: 'Goals, audience and what the site needs to convert.' },
      { title: 'Structure', text: 'Sitemap and page wireframes agreed before visual design.', icon: 'structure' },
      { title: 'Design', text: 'High fidelity pages for desktop, tablet and mobile.', icon: 'screens' },
      { title: 'Build and launch', text: 'Built in Framer, Webflow or code, tested and launched with you.', icon: 'launch' },
    ],
    tools: ['Figma', 'Framer', 'Webflow', 'Rive', 'Code'],
    review: 0,
    faq: [
      { q: 'Framer or Webflow?', a: 'Both work well. We recommend one after the strategy call based on your team, content needs and how often the site changes.' },
      { q: 'Do you also build sites in code?', a: 'Yes. When a site needs more than Framer or Webflow can do, such as custom features, integrations or app-like pages, we build it in code.' },
      { q: 'Can we edit the site ourselves after launch?', a: 'Yes. We set up the CMS and components so your team can update pages and publish without us.' },
      { q: 'Can you redesign only part of our site?', a: 'Yes. Many projects start with the homepage or a single landing page and grow from there.' },
      { q: 'How does pricing work?', a: pricingAnswer },
    ],
  },
  {
    slug: 'motion-design',
    seoTitle: 'Motion Design Agency for SaaS: animation and Rive | Fackt',
    seoDescription:
      'Fackt is a motion design agency for SaaS: product animations, interaction design, interactive Rive assets, web animation and 3D for tech products.',
    headline: 'Motion design for SaaS that sells the product and shows how it works.',
    lede: 'We use animation and interaction to guide attention, communicate state, and make every action in your product and on your site feel satisfying.',
    fan: [{ image: '/uploads/tradox-illustrations.webp', label: 'TradoxVPS', work: 'tradox' }, { image: '/uploads/promote-logo-motion.webp', label: 'Promote.fun', work: 'promote' }, { image: '/uploads/tradox-assets.webp', label: 'TradoxVPS', work: 'tradox' }],
    tint: 'lilac',
    work: ['tradox'],
    deliverables: [
      { title: 'Product animations', text: 'Short loops that show what your product does at a glance.', icon: 'play' },
      { title: 'Interaction design', text: 'Micro-interactions and transitions specified for your developers.', icon: 'toggle' },
      { title: 'Interactive Rive assets', text: 'Lightweight, state-driven animations that run in product and on the web.', icon: 'rive' },
      { title: 'Web animation', text: 'Scroll and hover moments for landing pages and marketing sites.', icon: 'scroll' },
      { title: '3D design', text: 'Objects and scenes for hero sections, launches and social.', icon: 'cube' },
      { title: 'Motion guidelines', text: 'Timing, easing and rules so motion stays consistent as you grow.', icon: 'easing' },
    ],
    process: [
      { title: 'Strategy call', text: 'Where motion helps and where it should stay out of the way.' },
      { title: 'Storyboard', text: 'Key frames and timing agreed before production.', icon: 'storyboard' },
      { title: 'Animate', text: 'Production with review rounds along the way.', icon: 'animate' },
      { title: 'Deliver', text: 'Files ready for your product, site or social channels.', icon: 'deliver' },
    ],
    tools: ['Rive', 'Figma', 'Framer'],
    review: 1,
    faq: [
      { q: 'What does a motion design agency for SaaS do?', a: 'It turns what your product does into motion people understand in seconds: product animations for the website and launches, micro-interactions inside the app, interactive Rive assets and motion guidelines your team can reuse. A SaaS specialist designs motion around real product screens and states, not around stock effects.' },
      { q: 'What is Rive and why use it?', a: 'Rive makes interactive, state-based animations that are much lighter than video and react to the user, so they work inside apps and websites.' },
      { q: 'Can you animate an interface we already designed?', a: 'Yes. Send us the Figma file and we animate the screens and interactions you want to show.' },
      { q: 'How fast is the turnaround?', a: 'On a retainer, requests have a 24 hour turnaround. Larger pieces are planned as a project with milestones.' },
      { q: 'How does pricing work?', a: pricingAnswer },
    ],
  },
  {
    slug: 'visual-branding',
    seoTitle: 'Brand Identity Design for Tech Startups | Fackt',
    seoDescription:
      'Visual branding for SaaS, AI and tech startups: logo and wordmark, visual identity, brand systems and guidelines that carry into your product and website.',
    headline: 'Brand identities that make young tech products look established.',
    lede: 'We build the visual language, voice and feeling that makes you immediately recognizable, and make sure it works inside your product, not just on a logo sheet.',
    fan: [{ image: '/uploads/nation-lockup.webp', label: 'Nation', work: 'nation' }, { image: '/uploads/floxy-brand-posters.webp', label: 'Floxy', work: 'floxy-brand' }, { image: '/uploads/promote-poster.webp', label: 'Promote.fun', work: 'promote' }],
    tint: 'mint',
    work: ['promote', 'floxy-brand'],
    deliverables: [
      { title: 'Logo and wordmark', text: 'A mark that works from app icon to billboard.', icon: 'logo' },
      { title: 'Visual identity', text: 'Color, typography, imagery and graphic elements.', icon: 'swatches' },
      { title: 'Brand system', text: 'Rules and components that scale across teams and channels.', icon: 'system' },
      { title: 'Brand guidelines', text: 'A clear reference your team and partners can follow.', icon: 'book' },
      { title: 'Product and web application', text: 'The brand applied to your UI and website, not only to slides.', icon: 'brandscreen' },
      { title: 'Launch assets', text: 'Social, pitch deck and announcement visuals.', icon: 'megaphone' },
    ],
    process: [
      { title: 'Strategy call', text: 'Positioning, audience and where the brand needs to show up.' },
      { title: 'Directions', text: 'Distinct creative directions to choose from.', icon: 'directions' },
      { title: 'Refine', text: 'One direction developed into a full identity.', icon: 'refine' },
      { title: 'System and handoff', text: 'Guidelines, source files and assets ready to use.', icon: 'handoff' },
    ],
    tools: ['Figma', 'Rive', 'Framer'],
    review: 2,
    faq: [
      { q: 'Can you refresh our brand instead of starting over?', a: 'Yes. We often evolve an existing identity so you keep recognition while fixing what does not work.' },
      { q: 'Will the brand work in our product?', a: 'That is the point. We design the identity with your UI and website in mind and can apply it to both.' },
      { q: 'What do we receive at the end?', a: 'Logo files, color and type specs, brand guidelines and the source files.' },
      { q: 'How does pricing work?', a: pricingAnswer },
    ],
  },
  {
    // TODO(Dom): confirm prices or a growth package. Until then it uses the same $5,000 project floor and $6,900 retainer as every service.
    slug: 'growth',
    seoTitle: 'SaaS SEO, AEO and CRO: get found and convert | Fackt',
    seoDescription:
      'Growth work for SaaS: SEO, AEO for ChatGPT, Perplexity and Google AI answers, and conversion optimization with A/B tests, done by the team that designs your pages.',
    headline: 'Get found on Google and in AI answers. Then turn more visitors into signups.',
    lede: 'SEO, AEO and conversion work for SaaS, done by the same people who design and build your pages, so the fixes ship instead of sitting in a report.',
    fan: [{ image: '/uploads/tradox-screen.webp', label: 'TradoxVPS', work: 'tradox' }, { image: '/uploads/viewmax-website.webp', label: 'ViewMax', work: 'viewmax' }, { image: '/uploads/earntask-screen.webp', label: 'EarnTask', work: 'earntask' }],
    tint: 'mint',
    work: ['tradox', 'viewmax', 'earntask', 'story-story'],
    deliverables: [
      { title: 'SEO plan and fixes', text: 'Which searches your buyers make, which page answers each one, and the technical fixes that keep Google from ranking you.', icon: 'seo' },
      { title: 'AEO for AI answers', text: 'llms.txt, clear question and answer pages, schema and comparison pages, so ChatGPT, Perplexity and Google AI can cite you.', icon: 'flows' },
      { title: 'Pages that answer buyers', text: 'Pricing, comparison, use case and cost pages written and designed around what people actually search.', icon: 'landing' },
      { title: 'Conversion audit', text: 'Where visitors drop off on your site and in signup, with fixes ordered by impact.', icon: 'audit' },
      { title: 'A/B tests', text: 'A test plan and the variants designed and built, with a dashboard that shows which one wins.', icon: 'toggle' },
      { title: 'Monthly report', text: 'Rankings, AI mentions, signups and what we change next, in plain words.', icon: 'cms' },
    ],
    process: [
      { title: 'Audit', text: 'Search, AI answers and conversion: where you show up, where you do not, and where people leave.', icon: 'audit' },
      { title: 'Plan', text: 'A short list of pages and fixes, ordered by how much they move signups.', icon: 'structure' },
      { title: 'Build and fix', text: 'We design, write and ship the pages and fixes ourselves, in Framer, Webflow or code.', icon: 'build' },
      { title: 'Test and report', text: 'A/B tests on the pages that matter, and a monthly report on what changed.', icon: 'launch' },
    ],
    tools: ['Google Search Console', 'PostHog', 'Framer', 'Webflow', 'Code'],
    review: 0,
    faq: [
      { q: 'What is the difference between SEO and AEO?', a: 'SEO gets your pages ranked in Google results. AEO, answer engine optimization, gets your product named and linked when people ask ChatGPT, Perplexity or Google AI for a tool like yours. Both need clear pages that answer real questions; AEO also needs structured data, llms.txt and comparison pages that AI tools can quote.' },
      { q: 'How long until we see results?', a: 'Conversion fixes and A/B tests show results in weeks, as soon as there is enough traffic to read them. SEO and AEO usually take two to four months to move rankings and AI mentions.' },
      { q: 'Do you also design and build the pages?', a: 'Yes. That is the point: the same team finds the problem, designs the fix and ships it, in Framer, Webflow or code.' },
      { q: 'Do you work with early-stage products?', a: 'Yes. With little traffic we start with conversion and the pages buyers search for, and run tests that still give a clear answer at low volume.' },
      { q: 'How does pricing work?', a: pricingAnswer },
    ],
  },
];
