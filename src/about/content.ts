// Verified content sourced from https://technologybrainz.com/ and https://technologybrainz.com/about.html
// and the repo's published service/process copy in src/content.ts.
// No statistics, quotes, individual names, awards or achievements are invented.

export const aboutStats = [
  { amount: 170, suffix: '+', label: 'Clients worldwide', note: 'Startups, service businesses and e-commerce brands.' },
  { amount: 1.7, suffix: 'k', label: 'Completed projects', note: 'Websites, brands and campaigns since 2012.' },
  { amount: 95, suffix: '%', label: 'Client satisfaction', note: 'Built by working closely with every client.' },
]

export const reviewStat = { amount: 4.9, suffix: '', label: 'Client review score' }

export type ValueMarkName = 'leaves' | 'lines' | 'target' | 'halves'

// Principles and focus areas named on technologybrainz.com/about.html ("clean design",
// "smooth performance", "smart digital strategy") and ai_automation.html ("Collaborative delivery"),
// paired with verbatim service/approach descriptions. Each one is a face of the scroll-driven cube.
export const coreValues: {
  title: string
  subtitle: string
  description: string
  mark: ValueMarkName
  tone: 'blue' | 'yellow' | 'ink' | 'white'
}[] = [
  {
    title: 'Clean design',
    subtitle: 'Design & user experience',
    description: 'We study how people use your website, map out the pages, and turn wireframes into interactive prototypes and custom interfaces.',
    mark: 'leaves',
    tone: 'blue',
  },
  {
    title: 'Smooth performance',
    subtitle: 'Build & launch',
    description: 'We develop the website, set up SEO and optimize page speed. We test the experience across devices before it goes live.',
    mark: 'lines',
    tone: 'yellow',
  },
  {
    title: 'Smart digital strategy',
    subtitle: 'Discovery & research',
    description: 'We start with your business goals. We audit your website, research your audience and review the competition to decide where to focus.',
    mark: 'target',
    tone: 'ink',
  },
  {
    title: 'Collaborative delivery',
    subtitle: 'Close collaboration',
    description: 'We collaborate closely with every client to build websites, campaigns, and digital solutions that feel clear, professional, and built for real results.',
    mark: 'halves',
    tone: 'white',
  },
]

export const marqueeWords = ['Web design', 'Development', 'Branding', 'Digital marketing', 'AI & automation']

// The six specialist roles listed in the team-list section of technologybrainz.com/about.html.
// `image` is an id in src/media/stockManifest.ts. The photographs illustrate each activity;
// they are not portraits of named employees.
export const specialistRoles = [
  { title: 'Website Design Experts', focus: 'Custom Website Design', image: '8067995', href: '/services' },
  { title: 'Web Developers', focus: 'Professional Website Development', image: '6964161', href: '/services/web-development' },
  { title: 'SEO Specialists', focus: 'Search Engine Optimization', image: '7320421', href: '/services/seo' },
  { title: 'Marketing Strategists', focus: 'Google Ads & Social Media', image: '5386428', href: '/services/digital-marketing' },
  { title: 'Brand Creatives', focus: 'Branding Solutions', image: '6322371', href: '/services' },
  { title: 'E-commerce Experts', focus: 'Shopify & WordPress Development', image: '6347525', href: '/services/e-commerce' },
]

// Published headcount and office locations. They fill the two coloured tiles that mirror each other in the team grid.
export const teamFacts = {
  people: { amount: 80, suffix: '+', label: 'Our people', note: 'Designers, developers, SEO experts and digital marketing professionals.' },
  offices: { amount: 3, suffix: '', label: 'Our offices', note: 'Pakistan, United Arab Emirates and United States of America.' },
}

// technologybrainz.com publishes four team departments rather than named individual profiles.
export const teamDepartments = [
  { title: 'Strategy Team', role: 'Digital Growth Experts' },
  { title: 'Design Team', role: 'UI-UX & Brand Designers' },
  { title: 'Development Team', role: 'Web Development Specialists' },
  { title: 'Marketing Team', role: 'SEO & Ads Professionals' },
]

// Published mission, vision and belief statements, shown as a stacking card deck.
export const directions = [
  {
    key: 'mission',
    label: 'Our mission',
    statement: 'Our goal is to help businesses create better online experiences, attract the right audience, and grow with confidence.',
    term: 'Helping brands since',
    detail: '2012',
    alt: 'The Technology Brainz starburst cast in yellow glass on a blue background',
  },
  {
    key: 'vision',
    label: 'Our vision',
    statement: 'Building powerful digital solutions with a clear vision to help businesses grow better online.',
    term: 'Who we work with',
    detail: 'Startups, service businesses, e-commerce brands and growing companies',
    alt: 'A blue glass lens with a yellow glass sphere at its centre',
  },
  {
    key: 'belief',
    label: 'Our belief',
    statement: 'We believe in quality over quantity, and that is what makes every project stronger.',
    term: 'Experience behind it',
    detail: '12+ years in web design, development, branding and online marketing',
    alt: 'A single clear glass cube with a smaller yellow cube suspended inside it',
  },
]

// Describes only what is visible in each published artwork (see `brands` in src/content.ts).
export const brandNotes: Record<string, string> = {
  somerville: 'Interior fit-out and luxury joinery specialists.',
  nexa: 'Brand graphics in orange, black and white.',
  pixila: 'A gold wordmark over a wireframe landscape.',
  elevate: 'GPS software, shown on a city billboard.',
  eatnaked: 'Healthy local food, with every ingredient on show.',
}
