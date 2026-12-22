// Services page content. Headings, descriptions, service names, capabilities,
// process steps and FAQs follow the approved Services brief and are consistent
// with the published services on https://technologybrainz.com/services.html
// (Branding, UI-UX Design, Development and SEO capability lists) and the
// repository's published service copy in src/content.ts. No projects,
// statistics, testimonials or results are invented.

export type Service = {
  slug: string
  tag: string
  title: string
  description: string
  capabilities: string[]
  image: string
  alt: string
  position: string
}

export const services: Service[] = [
  {
    slug: 'wordpress-development',
    tag: 'Development Service',
    title: 'WordPress Development',
    description: 'Custom WordPress websites designed for performance, usability, and easy content management.',
    capabilities: ['Custom WordPress development', 'Theme customization', 'Website optimization', 'Ongoing maintenance'],
    image: '/images/stock/design/laptop-monitors-design-work.webp',
    alt: 'Laptop and monitors displaying digital design work',
    position: 'center center',
  },
  {
    slug: 'ai-automation',
    tag: 'Automation Service',
    title: 'AI & Automation',
    description: 'Intelligent solutions that simplify workflows, reduce repetitive tasks, and improve operational efficiency.',
    capabilities: ['Business process automation', 'AI-powered integrations', 'Workflow automation', 'Machine learning solutions'],
    image: '/images/stock/automation/kanban-workflow-dashboards.webp',
    alt: 'Kanban and workflow dashboards on screen',
    position: 'center center',
  },
  {
    slug: 'e-commerce',
    tag: 'Commerce Service',
    title: 'E-commerce',
    description: 'Online shopping experiences designed to make product discovery and purchasing effortless.',
    capabilities: ['Online store development', 'E-commerce UI/UX', 'Payment integration', 'Checkout optimization'],
    image: '/images/work/ecommerce.webp',
    alt: 'Online Shopping storefront with yellow and lilac product panels on a laptop',
    position: 'center center',
  },
  {
    slug: 'digital-marketing',
    tag: 'Marketing Service',
    title: 'Digital Marketing',
    description: 'Integrated marketing strategies that connect businesses with their target audiences and support growth.',
    capabilities: ['Paid advertising', 'Content marketing', 'Lead generation', 'Conversion optimization'],
    image: '/images/stock/agency/strategy-planning-overhead.webp',
    alt: 'Marketing and strategy planning viewed from above',
    position: 'center center',
  },
  {
    slug: 'seo',
    tag: 'Search Service',
    title: 'Search Engine Optimization (SEO)',
    description: 'Research-driven SEO strategies that improve organic visibility and attract relevant website traffic.',
    capabilities: ['Keyword research', 'Technical SEO', 'Content optimization', 'Performance reporting'],
    image: '/images/stock/seo/laptop-search-results.webp',
    alt: 'Laptop displaying search results',
    position: 'center center',
  },
  {
    slug: 'social-media-marketing',
    tag: 'Social Service',
    title: 'Social Media Marketing',
    description: 'Creative content and targeted campaigns that help brands build meaningful connections with their audiences.',
    capabilities: ['Social media strategy', 'Content creation', 'Paid social campaigns', 'Community management'],
    image: '/images/stock/social/smartphone-social-apps-yellow.webp',
    alt: 'Smartphone with social apps on a yellow background',
    position: 'center center',
  },
  {
    slug: 'web-development',
    tag: 'Development Service',
    title: 'Web Development',
    description: 'Modern, responsive websites and custom web solutions built around business objectives and user needs.',
    capabilities: ['Frontend development', 'Backend development', 'Website redesign', 'UI/UX design'],
    image: '/images/stock/development/dark-workspace-developer.webp',
    alt: 'Developer in a cinematic dark workspace',
    position: 'center center',
  },
]

export const creativeCapabilities = [
  {
    title: 'Branding',
    capabilities: ['Brand strategy', 'Visual identity', 'Logo design', 'Brand guidelines'],
    image: '/images/stock/design/blue-notebook-stationery.webp',
    alt: 'Blue notebook and stationery on a yellow background',
    position: 'center center',
  },
  {
    title: 'UI/UX Design',
    capabilities: ['Website design', 'Wireframing', 'Prototyping', 'User experience research'],
    image: '/images/stock/design/ui-designer-desktop.webp',
    alt: 'UI designer working at a desktop',
    position: 'center center',
  },
]

export const processSteps = [
  { title: 'Discover', description: 'We understand your business, audience, challenges, and objectives.', image: '/images/stock/agency/brainstorming-glass-board.webp', alt: 'Team brainstorming ideas on a glass board' },
  { title: 'Strategize', description: 'We develop a clear roadmap aligned with your business goals.', image: '/images/stock/agency/strategy-planning-overhead.webp', alt: 'Marketing and strategy planning viewed from above' },
  { title: 'Create', description: 'We bring the strategy to life through design, development, and implementation.', image: '/images/stock/design/laptop-monitors-design-work.webp', alt: 'Laptop and monitors displaying digital design work' },
  { title: 'Optimize', description: 'We test, refine, and improve the solution to support long-term performance.', image: '/images/stock/marketing/analytics-laptop-blue.webp', alt: 'Laptop displaying analytics on a blue background' },
]

export const whyImages = {
  main: { path: '/images/stock/agency/team-meeting-yellow-accents.webp', alt: 'Team meeting in a bright office with yellow architectural accents' },
  secondary: { path: '/images/stock/agency/office-collaboration.webp', alt: 'Professionals collaborating around a table in a bright office' },
}

export const whyPoints = [
  'Multidisciplinary expertise',
  'Business-focused solutions',
  'User-centered approach',
  'Collaborative communication',
  'Performance-driven execution',
]

export const faqs = [
  {
    question: 'What services does Technology Brainz offer?',
    answer: 'We provide web development, WordPress development, e-commerce solutions, AI automation, SEO, digital marketing, and social media marketing, supported by branding and UI/UX design.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer: 'Yes. We can improve your existing website\'s design, functionality, mobile experience, and performance.',
  },
  {
    question: 'How long does a project take?',
    answer: 'Project timelines depend on the scope, complexity, requirements, and approval process.',
  },
  {
    question: 'Do you provide ongoing website support?',
    answer: 'Yes. Website maintenance and optimization services are available based on your requirements.',
  },
  {
    question: 'How do I get started?',
    answer: 'Contact our team to discuss your goals, requirements, and the right solution for your business.',
  },
]
