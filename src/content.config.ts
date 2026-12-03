import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every collection here is editable in the CMS at /admin (see public/admin/config.yml).

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    name: z.string(),
    service: z.string(),
    category: z.enum(['product', 'web', 'mobile', 'branding', 'motion']),
    summary: z.string(),
    // Optional title for search results and the browser tab (about 60 characters), written the way people search.
    seoTitle: z.string().optional(),
    // Other case studies to point readers to, shown near the top and again at the end (work slugs).
    seeAlso: z.array(z.string()).default([]),
    // Words people might type in the search bar to find this project.
    keywords: z.array(z.string()).default([]),
    image: z.string(),
    // Optional preview image for cards and the case study hero (full bleed). Falls back to the framed screen in `image`.
    preview: z.string().optional(),
    imageKind: z.enum(['desktop', 'phone']).default('desktop'),
    tint: z.enum(['blue', 'peach', 'mint', 'lilac']).default('blue'),
    year: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    // Hero stage: projects with `stage` get a chip under the hero and show in the stage.
    stage: z.boolean().default(false),
    stageLabel: z.string().optional(),
    stageQuery: z.string().optional(),
    stageOrder: z.number().default(99),
    // Full-bleed image for the hero stage (2:1). Falls back to the framed screen.
    stageImage: z.string().optional(),
    // Case study page (all optional: sections only show when filled in).
    platform: z.string().optional(),
    scope: z.string().optional(),
    challengeTitle: z.string().optional(),
    challenge: z.string().optional(),
    approachTitle: z.string().optional(),
    approach: z.string().optional(),
    resultsTitle: z.string().optional(),
    results: z.array(z.object({ value: z.string(), label: z.string() })).optional().default([]),
    // `video` (optional): an mp4 that plays in place of the image, muted and looping, once it scrolls into view. The image is its poster.
    gallery: z.array(z.object({ image: z.string(), video: z.string().optional(), caption: z.string().optional().default(''), kind: z.enum(['desktop', 'phone', 'board']).default('desktop') })).optional().default([]),
    // Optional small 'get this design' link at the end of the case study (e.g. a marketplace listing).
    getIt: z.array(z.object({ platform: z.string(), url: z.string(), price: z.string().optional() })).optional().default([]),
    // Our own apps (Dozy, Ritual): app icon, a card cover at the card ratio, an App Store link, one line for the homepage
    // apps section, the stack, and `chapters` (title, text, board image) which switch the case study to the chapter layout.
    // A self-initiated concept, sold as a template: not client work. Shown under Concepts and templates, never counted as a client project.
    concept: z.boolean().optional().default(false),
    // Optional outcome-style line shown in the case study H1 after the name.
    headline: z.string().optional(),
    ownApp: z.boolean().default(false),
    appStore: z.string().optional(),
    icon: z.string().optional(),
    card: z.string().optional(),
    tagline: z.string().optional(),
    stack: z.string().optional(),
    chapters: z.array(z.object({ title: z.string(), text: z.string(), image: z.string(), caption: z.string().optional() })).optional().default([]),
    quote: z.string().optional(),
    quoteName: z.string().optional(),
    quoteRole: z.string().optional(),
    quotePhoto: z.string().optional(),
  }),
});

const quotes = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/quotes' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    quote: z.string(),
    photo: z.string().optional().default(''),
    link: z.string().optional().default(''),
    order: z.number().default(99),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/videos' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    company: z.string(),
    duration: z.string().optional().default(''),
    thumbnail: z.string(),
    video: z.string().optional().default(''),
    order: z.number().default(99),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/reviews' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    highlight: z.string(),
    text: z.string(),
    link: z.string().optional().default(''),
    // false keeps the review off the homepage (it still shows where reviews are listed by project).
    home: z.boolean().optional().default(true),
    order: z.number().default(99),
  }),
});


// Blog posts ("Fackt notes"). Drafts are built at /blog/<slug> for previewing but are not listed, linked or indexed.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // Optional shorter title for search results and the browser tab (keep it under about 60 characters).
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.string(),
    cover: z.string(),
    date: z.coerce.date(),
    readTime: z.string().optional(),
    draft: z.boolean().default(true),
    // Case study this note links to (a work slug), shown inside the post and under that case study.
    related: z.string().optional(),
    // Short questions and answers shown as "Quick answers" at the end of the note, and as FAQ structured data for search and AI.
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional().default([]),
  }),
});

// Free files (fackt.io/free/<slug>): one entry per file. The Figma link itself lives in Supabase
// (table list_resources, same slug), so it is only sent by email and can be changed in one place.
const free = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/free' }),
  schema: z.object({
    title: z.string(),
    headline: z.string(),
    lede: z.string(),
    description: z.string(),
    preview: z.string(),
    previewIsSketch: z.boolean().default(false),
    videoUrl: z.string().optional(),
    inside: z.array(z.string()).default([]),
    button: z.string().default('Send me the file'),
    draft: z.boolean().default(true),
  }),
});

// Paid Figma files (fackt.io/p/<slug>), sold through Polar. Page content lives here; the Figma link
// and the Polar product id live in Supabase (table shop_products, same slug), and the "shop" edge
// function emails the file to every buyer when Polar sends order.paid.
const products = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    headline: z.string(),
    lede: z.string(),
    description: z.string(),
    price: z.number(),
    currency: z.string().default('USD'),
    checkoutUrl: z.string().default(''),
    cover: z.string(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().default(''), wide: z.boolean().default(false) })).default([]),
    inside: z.array(z.string()).default([]),
    forWho: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    videoUrl: z.string().optional(),
    freeSlug: z.string().optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { work, quotes, videos, reviews, blog, free, products };
