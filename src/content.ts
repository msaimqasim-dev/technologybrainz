export const navigation = [
  { title: 'Home', id: 'home' },
  { title: 'About', id: 'about' },
  { title: 'Services', id: 'services' },
  { title: 'Work', id: 'work' },
  { title: 'Process', id: 'process' },
]

// The header and mobile menu. The footer's Explore list keeps using `navigation`, so it still lists Process.
export const headerNavigation = navigation.filter(link => link.id !== 'process')

export const contact = {
  email: 'info@technologybrainz.com',
  phone: '+92 305 1215151',
  socials: [
    { name: 'Instagram', href: 'https://www.instagram.com/technologybrainz/' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/technology-brainz/' },
    { name: 'Facebook', href: 'https://www.facebook.com/technologybrainz1' },
  ],
}

// Shown in the agency's published artwork, not a list of attributed endorsements.
export const brands = [
  { title: 'Somerville', preview: 'somerville', mark: 'somerville.png', width: 291, height: 132, alt: 'An architectural detail on the Somerville interiors website' },
  { title: 'nexa', preview: 'nexa', mark: 'nexa.png', width: 165, height: 43, alt: 'Orange, black and white graphics for Nexa Resources' },
  { title: 'PIXILA', preview: 'pixila', mark: 'pixila.svg', width: 640, height: 160, alt: 'The PIXILA wordmark over a gold wireframe landscape' },
  { title: 'elevate', preview: 'elevate', mark: 'elevate.png', width: 178, height: 53, alt: 'A billboard showing the Elevate GPS software interface' },
  { title: 'EATnaked', preview: 'eatnaked', mark: 'eatnaked.png', width: 450, height: 72, alt: 'EATnaked lettering and an exploded view of a fresh meal' },
]

// The capabilities and three stages follow the agency's Services and About pages.
// The capability lists are the same disciplines published on the agency's service pages.
export const services = [
  {
    title: 'Branding',
    description: 'We shape your brand strategy and visual identity, from the first logo concepts to guidelines your team can use every day.',
    image: 'stock/design/blue-notebook-stationery',
    capabilities: ['Brand strategy', 'Visual identity', 'Logo design', 'Brand guidelines', 'Creative direction'],
    alt: 'A book on type, grids and graphic systems',
  },
  {
    title: 'Web & UI/UX design',
    description: 'We study how people use your website, map out the pages, and turn wireframes into interactive prototypes and custom interfaces.',
    image: 'stock/design/ui-designer-desktop',
    capabilities: ['Website design', 'Custom UI design', 'Prototyping', 'Wireframing', 'UX research'],
    alt: 'Close-up of a mobile music player interface',
  },
  {
    title: 'Development',
    description: 'We build and maintain responsive WordPress sites, Shopify stores, custom websites and web applications.',
    image: 'stock/development/code-laptop-blue-light',
    capabilities: ['WordPress', 'E-commerce', 'Custom websites', 'Web applications', 'Website maintenance'],
    alt: 'A close-up of JavaScript in a code editor',
  },
  {
    title: 'Digital marketing',
    description: 'We use search engine optimization, Google Ads, social media and content strategy to connect your business with the right audience.',
    image: 'stock/marketing/analytics-laptop-blue',
    capabilities: ['SEO services', 'Google Ads', 'Social media marketing', 'Content strategy', 'Lead generation'],
    alt: 'An editorial portrait with clouds reflected in sunglasses',
  },
  {
    title: 'AI & automation',
    description: 'We find repetitive tasks and connect your forms, CRM, dashboards and internal tools with automated AI workflows.',
    image: 'stock/automation/kanban-workflow-dashboards',
    capabilities: ['AI workflow strategy', 'Business process automation', 'AI integration services', 'Machine learning automation', 'Ongoing optimization'],
    alt: 'A continuous loop made of blue glass',
  },
]

// The project names, years and disciplines are those published on technologybrainz.com.
export const projects = [
  {
    title: 'E-commerce Growth Platform',
    category: 'Website Development',
    year: '2025',
    image: 'ecommerce',
    width: 1350,
    preview: 'platform',
    alt: 'Online Shopping storefront with yellow and lilac product panels on a laptop',
  },
  {
    title: 'Creative Brand Identity',
    category: 'Branding Solutions',
    year: '2025',
    image: 'eatnaked',
    width: 1350,
    preview: 'identity',
    alt: 'EATnaked branding with fresh ingredients suspended over a salad bowl',
  },
  {
    title: 'SEO Lead Generation Website',
    category: 'SEO Services',
    year: '2025',
    image: 'seo',
    width: 1680,
    preview: 'seo',
    alt: 'Black and orange search marketing site on desktop and mobile',
  },
]

export const results = [
  { amount: 12, suffix: '+', label: 'Years of experience' },
  { amount: 170, suffix: '+', label: 'Clients worldwide' },
  { amount: 1.7, suffix: 'k', label: 'Completed projects' },
  { amount: 80, suffix: '+', label: 'Team members' },
]

export const process = [
  {
    title: 'Discovery & strategy',
    description: 'We start with your business goals. We audit your website, research your audience and review the competition to decide where to focus.',
    image: 'stock/agency/brainstorming-glass-board',
    capabilities: ['Business goals', 'Website audit', 'Audience research', 'Competitor review'],
    alt: 'A team sketching ideas together on a glass wall',
  },
  {
    title: 'Design & planning',
    description: 'We plan the content, create wireframes and design the interface. You review a working prototype before development begins.',
    image: 'stock/design/ux-wireframe-sketches',
    capabilities: ['Wireframes', 'UI/UX design', 'Content structure', 'Prototype review'],
    alt: 'UX wireframe sketches beside a smartphone',
  },
  {
    title: 'Build & launch',
    description: 'We develop the website, set up SEO and optimize page speed. We test the experience across devices before it goes live.',
    image: 'stock/development/dark-workspace-developer',
    capabilities: ['Website development', 'SEO setup', 'Speed optimization', 'Testing & QA'],
    alt: 'Developer in a cinematic dark workspace',
  },
]