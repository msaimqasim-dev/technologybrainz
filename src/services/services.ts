// Centralized, typed data for all seven Technology Brainz service detail pages.
// Every service page is rendered by the single ServiceDetailTemplate component.
// Content follows the approved service briefs and validated company offerings on
// https://technologybrainz.com/. No projects, statistics, testimonials or
// guaranteed results are invented.

export type Media = {
  src: string
  alt: string
  position?: string
}

export type Capability = {
  title: string
  description: string
  image: string
  alt: string
  position?: string
}

export type ProcessStep = { title: string }
export type FaqItem = { question: string; answer: string }

export type ServiceDetail = {
  slug: string
  legacyPaths: string[]
  name: string
  shortName: string
  seoTitle: string
  seoDescription: string
  hero: {
    heading: string
    description: string
    image: Media
  }
  introduction: {
    eyebrow: string
    heading: string
    description: string
    image: Media
  }
  capabilities: Capability[]
  process: ProcessStep[]
  benefits: string[]
  projectSlugs: string[]
  faqs: FaqItem[]
  relatedSlugs: string[]
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'wordpress-development',
    legacyPaths: ['/wordpress-development.html', '/wordpress-development', '/wordpress_development.html'],
    name: 'WordPress Development',
    shortName: 'WordPress',
    seoTitle: 'WordPress Development Services | Technology Brainz',
    seoDescription: 'Custom WordPress websites designed for performance, usability, and easy content management, built around your brand and business objectives by Technology Brainz.',
    hero: {
      heading: 'WordPress websites built beyond expectations.',
      description: 'Build a powerful, flexible, and easy-to-manage online presence with custom WordPress development tailored to your business.',
      image: { src: '/images/stock/design/laptop-monitors-design-work.webp', alt: 'Laptop and monitors displaying digital design work', position: 'center center' },
    },
    introduction: {
      eyebrow: 'A flexible foundation',
      heading: 'A better foundation for your digital presence.',
      description: 'We develop WordPress websites that combine thoughtful design, reliable functionality, and intuitive content management. From new websites to complete redesigns, our solutions are built around your brand and business objectives.',
      image: { src: '/images/stock/development/developers-dual-monitors.webp', alt: 'Developer working at dual monitors', position: 'center center' },
    },
    capabilities: [
      { title: 'Custom WordPress Development', description: 'Tailored websites built around your specific requirements.', image: '/images/stock/development/programmer-workstation.webp', alt: 'Programmer working at a workstation', position: 'center center' },
      { title: 'WordPress UI/UX Design', description: 'Engaging layouts that make navigation simple.', image: '/images/stock/design/ui-designer-desktop.webp', alt: 'UI designer working at a desktop', position: 'center center' },
      { title: 'Theme Customization', description: 'Adapt website appearance and functionality to your brand.', image: '/images/stock/design/ux-wireframe-sketches.webp', alt: 'UX wireframe sketches beside a smartphone', position: 'center center' },
      { title: 'Performance Optimization', description: 'Improve loading speed and overall usability.', image: '/images/stock/marketing/analytics-laptop-blue.webp', alt: 'Laptop displaying analytics on a blue background', position: 'center center' },
      { title: 'Website Maintenance', description: 'Support for updates, improvements, and technical issues.', image: '/images/stock/development/dark-workspace-developer.webp', alt: 'Developer in a cinematic dark workspace', position: 'center center' },
    ],
    process: [
      { title: 'Discovery & website strategy' },
      { title: 'UX design & content planning' },
      { title: 'WordPress development' },
      { title: 'Testing, launch & optimization' },
    ],
    benefits: [
      'Easy content management',
      'Responsive website experience',
      'Flexible and scalable functionality',
      'Search-friendly website structure',
    ],
    projectSlugs: ['e-commerce-growth-platform', 'seo-lead-generation-website'],
    faqs: [
      { question: 'Can you redesign my existing WordPress website?', answer: 'Yes, we can improve its design, structure, functionality, and performance.' },
      { question: 'Will I be able to update the website myself?', answer: 'WordPress provides content management tools that make routine updates straightforward.' },
      { question: 'Do you provide ongoing maintenance?', answer: 'Maintenance and technical support are available according to your requirements.' },
    ],
    relatedSlugs: ['web-development', 'seo', 'e-commerce'],
  },
  {
    slug: 'ai-automation',
    legacyPaths: ['/ai_automation.html', '/ai-automation.html'],
    name: 'AI & Automation',
    shortName: 'AI & Automation',
    seoTitle: 'AI & Automation Services | Technology Brainz',
    seoDescription: 'Intelligent automation that simplifies workflows, connects existing tools, and reduces repetitive manual work for growing businesses — Technology Brainz.',
    hero: {
      heading: 'Work smarter. Scale with intelligence.',
      description: 'Transform everyday business operations with intelligent automation designed to simplify workflows and improve efficiency.',
      image: { src: '/images/stock/automation/kanban-workflow-dashboards.webp', alt: 'Kanban and workflow dashboards on screen', position: 'center center' },
    },
    introduction: {
      eyebrow: 'Intelligent systems',
      heading: 'Make technology work harder for you.',
      description: 'We identify repetitive processes and operational challenges, then develop intelligent automation solutions that connect your existing tools and help your team focus on higher-value work.',
      image: { src: '/images/stock/automation/business-workflow-monitoring.webp', alt: 'Business workflow and monitoring screens', position: 'center center' },
    },
    capabilities: [
      { title: 'AI Workflow Strategy', description: 'Identify practical opportunities for intelligent automation.', image: '/images/stock/automation/hand-drawn-workflow-planning.webp', alt: 'Hand-drawn workflow planning', position: 'center center' },
      { title: 'Business Process Automation', description: 'Reduce repetitive manual activities.', image: '/images/stock/automation/professional-digital-interface.webp', alt: 'Professional working with a detailed digital interface', position: 'center center' },
      { title: 'AI Integration', description: 'Connect AI capabilities with existing business systems.', image: '/images/stock/development/code-laptop-blue-light.webp', alt: 'Laptop displaying code under cinematic blue lighting', position: 'center center' },
      { title: 'Machine Learning Automation', description: 'Use data-driven solutions where appropriate.', image: '/images/stock/development/code-blue-digital-screen.webp', alt: 'Blue-toned digital code on a screen', position: 'center center' },
      { title: 'Ongoing Optimization', description: 'Refine workflows and improve system performance.', image: '/images/stock/marketing/analytics-laptop-blue.webp', alt: 'Laptop displaying analytics on a blue background', position: 'center center' },
    ],
    process: [
      { title: 'Workflow discovery & analysis' },
      { title: 'Automation strategy & blueprint' },
      { title: 'System development & integration' },
      { title: 'Testing & ongoing optimization' },
    ],
    benefits: [
      'Reduced manual workload',
      'More connected business systems',
      'Improved operational efficiency',
      'Greater potential for scalability',
    ],
    projectSlugs: ['e-commerce-growth-platform', 'seo-lead-generation-website'],
    faqs: [
      { question: 'What business processes can be automated?', answer: 'Tasks such as reporting, data entry, lead management, CRM updates, and routine follow-ups.' },
      { question: 'Can automation work with my existing software?', answer: 'Integration possibilities depend on your current tools and technical requirements.' },
      { question: 'Is AI automation suitable for small businesses?', answer: 'Yes, solutions can be designed around businesses of different sizes.' },
    ],
    relatedSlugs: ['web-development', 'digital-marketing', 'e-commerce'],
  },
  {
    slug: 'e-commerce',
    legacyPaths: ['/E_commerce.html', '/e-commerce.html', '/ecommerce.html'],
    name: 'E-commerce',
    shortName: 'E-commerce',
    seoTitle: 'E-commerce Development Services | Technology Brainz',
    seoDescription: 'Custom e-commerce websites and digital storefronts designed for product discovery, intuitive shopping journeys, and streamlined checkout — Technology Brainz.',
    hero: {
      heading: 'Digital storefronts designed to sell.',
      description: 'Create better shopping experiences with custom e-commerce solutions that connect your products with the right customers.',
      image: { src: '/images/work/ecommerce.webp', alt: 'Online Shopping storefront with yellow and lilac product panels on a laptop', position: 'center center' },
    },
    introduction: {
      eyebrow: 'Commerce experiences',
      heading: 'Turn browsing into buying.',
      description: 'We design and develop e-commerce websites that bring together strong product presentation, intuitive navigation, reliable functionality, and a seamless shopping journey.',
      image: { src: '/images/stock/ecommerce/online-business-orders.webp', alt: 'Online business owners preparing orders', position: 'center center' },
    },
    capabilities: [
      { title: 'Online Store Development', description: 'Custom digital storefronts aligned with your business needs.', image: '/images/stock/ecommerce/laptop-online-storefront.webp', alt: 'Laptop displaying an online storefront', position: 'center center' },
      { title: 'E-commerce UI/UX Design', description: 'Customer-focused shopping experiences.', image: '/images/stock/ecommerce/customer-browsing-online-shop.webp', alt: 'Customer browsing an online shop', position: 'center center' },
      { title: 'Product Presentation', description: 'Organized and visually engaging product pages.', image: '/images/stock/ecommerce/product-photography-studio.webp', alt: 'Professional product photography studio', position: 'center center' },
      { title: 'Payment Integration', description: 'Appropriate payment solutions based on business requirements.', image: '/images/stock/ecommerce/online-card-transaction.webp', alt: 'Online credit card transaction', position: 'center center' },
      { title: 'Checkout Optimization', description: 'Reduce friction throughout the purchasing journey.', image: '/images/stock/ecommerce/customers-completing-purchase.webp', alt: 'Customers completing an online purchase', position: 'center center' },
    ],
    process: [
      { title: 'Product & market discovery' },
      { title: 'Customer journey & wireframing' },
      { title: 'Store design & development' },
      { title: 'Testing & launch optimization' },
    ],
    benefits: [
      'Mobile-friendly shopping',
      'Improved product discoverability',
      'Streamlined checkout experience',
      'Scalable store architecture',
    ],
    projectSlugs: ['creative-brand-identity', 'seo-lead-generation-website'],
    faqs: [
      { question: 'Can you build a new online store?', answer: 'Yes, we can develop a store based on your products and operational needs.' },
      { question: 'Can you improve my existing e-commerce website?', answer: 'Yes, we can improve its design, navigation, functionality, and shopping experience.' },
      { question: 'Can you integrate online payments?', answer: 'Supported payment options depend on your platform, location, and requirements.' },
    ],
    relatedSlugs: ['wordpress-development', 'digital-marketing', 'seo'],
  },
  {
    slug: 'digital-marketing',
    legacyPaths: ['/digital_marketing.html', '/digital-marketing.html'],
    name: 'Digital Marketing',
    shortName: 'Digital Marketing',
    seoTitle: 'Digital Marketing Services | Technology Brainz',
    seoDescription: 'Connected digital marketing strategies, paid advertising, content marketing, lead generation, and conversion optimization — Technology Brainz.',
    hero: {
      heading: 'Make your brand impossible to overlook.',
      description: 'Reach the right people with connected digital marketing strategies built around meaningful business objectives.',
      image: { src: '/images/stock/marketing/analytics-laptop-blue.webp', alt: 'Laptop displaying analytics on a blue background', position: 'center center' },
    },
    introduction: {
      eyebrow: 'Connected campaigns',
      heading: 'Strategy before spectacle.',
      description: 'We combine creative messaging, advertising, search visibility, and performance insights to develop marketing campaigns aligned with your audience and growth objectives.',
      image: { src: '/images/stock/agency/strategy-planning-overhead.webp', alt: 'Marketing and strategy planning viewed from above', position: 'center center' },
    },
    capabilities: [
      { title: 'Marketing Strategy', description: 'Develop a focused roadmap for your digital presence.', image: '/images/stock/agency/office-collaboration.webp', alt: 'Professionals collaborating around a table in a bright office', position: 'center center' },
      { title: 'Paid Advertising', description: 'Reach relevant audiences through targeted campaigns.', image: '/images/stock/automation/business-workflow-monitoring.webp', alt: 'Business workflow and monitoring screens', position: 'center center' },
      { title: 'Content Marketing', description: 'Create meaningful content that supports customer engagement.', image: '/images/stock/social/video-editor-dual-screens.webp', alt: 'Video editor working with dual screens in a dark room', position: 'center center' },
      { title: 'Lead Generation', description: 'Develop campaigns focused on attracting potential customers.', image: '/images/stock/marketing/sales-funnel-review.webp', alt: 'Professional reviewing a sales funnel diagram', position: 'center center' },
      { title: 'Conversion Optimization', description: 'Improve the journey from initial interest to action.', image: '/images/stock/marketing/laptop-analytical-reports.webp', alt: 'Laptop and analytical reports', position: 'center center' },
    ],
    process: [
      { title: 'Audience & competitor research' },
      { title: 'Campaign strategy & planning' },
      { title: 'Campaign execution' },
      { title: 'Reporting & optimization' },
    ],
    benefits: [
      'More focused audience targeting',
      'Consistent brand messaging',
      'Performance-based decisions',
      'Connected marketing channels',
    ],
    projectSlugs: ['seo-lead-generation-website', 'creative-brand-identity'],
    faqs: [
      { question: 'Which digital marketing channels should my business use?', answer: 'The right channels depend on your audience, objectives, and budget.' },
      { question: 'Can you combine SEO with paid advertising?', answer: 'Yes, both can be incorporated into a coordinated marketing strategy.' },
      { question: 'How do you measure campaign performance?', answer: 'Through relevant metrics such as traffic, engagement, leads, and conversions.' },
    ],
    relatedSlugs: ['seo', 'social-media-marketing', 'web-development'],
  },
  {
    slug: 'seo',
    legacyPaths: ['/seo.html'],
    name: 'Search Engine Optimization (SEO)',
    shortName: 'SEO',
    seoTitle: 'Search Engine Optimization (SEO) Services | Technology Brainz',
    seoDescription: 'Research-driven SEO covering audits, keyword research, technical SEO, content optimization, and performance reporting — Technology Brainz.',
    hero: {
      heading: 'Be found when it matters most.',
      description: 'Improve your online visibility through strategic search engine optimization focused on reaching the right audience.',
      image: { src: '/images/stock/seo/laptop-search-results.webp', alt: 'Laptop displaying search results', position: 'center center' },
    },
    introduction: {
      eyebrow: 'Organic visibility',
      heading: 'Better visibility starts with better strategy.',
      description: 'We develop SEO strategies around search intent, technical website performance, relevant content, and competitive research to support sustainable organic growth.',
      image: { src: '/images/stock/marketing/minimal-analytics-workspace.webp', alt: 'Minimal workspace with an analytics dashboard', position: 'center center' },
    },
    capabilities: [
      { title: 'SEO Audits', description: 'Identify technical and content-related opportunities.', image: '/images/stock/marketing/laptop-analytical-reports.webp', alt: 'Laptop and analytical reports', position: 'center center' },
      { title: 'Keyword Research', description: 'Discover relevant search terms and audience intent.', image: '/images/stock/seo/search-research-laptop.webp', alt: 'Search engine research on a laptop', position: 'center center' },
      { title: 'Technical SEO', description: 'Improve website structure, crawlability, and performance.', image: '/images/stock/development/code-blue-digital-screen.webp', alt: 'Blue-toned digital code on a screen', position: 'center center' },
      { title: 'Content Optimization', description: 'Strengthen content relevance and usability.', image: '/images/stock/design/laptop-monitors-design-work.webp', alt: 'Laptop and monitors displaying digital design work', position: 'center center' },
      { title: 'Link Building & Reporting', description: 'Support website authority and monitor organic performance.', image: '/images/stock/marketing/analytics-laptop-blue.webp', alt: 'Laptop displaying analytics on a blue background', position: 'center center' },
    ],
    process: [
      { title: 'Website audit & competitor research' },
      { title: 'Keyword & content strategy' },
      { title: 'Technical & on-page optimization' },
      { title: 'Authority building & performance tracking' },
    ],
    benefits: [
      'Increased potential for organic visibility',
      'More relevant website traffic',
      'Improved website structure',
      'Long-term search performance strategy',
    ],
    projectSlugs: ['seo-lead-generation-website', 'e-commerce-growth-platform'],
    faqs: [
      { question: 'How long does SEO take?', answer: 'Results develop over time and depend on competition, website condition, and consistent optimization.' },
      { question: 'Do you guarantee first-page Google rankings?', answer: 'No. SEO focuses on sustainable improvements without guaranteeing specific rankings.' },
      { question: 'Can SEO help local businesses?', answer: 'Yes, local search strategies can improve visibility for geographically relevant searches.' },
    ],
    relatedSlugs: ['digital-marketing', 'web-development', 'wordpress-development'],
  },
  {
    slug: 'social-media-marketing',
    legacyPaths: ['/social_media_marketing.html', '/social-media-marketing.html'],
    name: 'Social Media Marketing',
    shortName: 'Social Media',
    seoTitle: 'Social Media Marketing Services | Technology Brainz',
    seoDescription: 'Social media strategy, content creation, creative post design, paid social campaigns, and community management — Technology Brainz.',
    hero: {
      heading: 'Create conversations that move your brand forward.',
      description: 'Build meaningful audience connections through creative content, consistent messaging, and targeted social campaigns.',
      image: { src: '/images/stock/social/smartphone-social-apps-yellow.webp', alt: 'Smartphone with social apps on a yellow background', position: 'center center' },
    },
    introduction: {
      eyebrow: 'Audience connections',
      heading: 'More than just another post.',
      description: 'We develop social media strategies that reflect your brand personality, engage your target audience, and create a consistent presence across relevant digital platforms.',
      image: { src: '/images/stock/social/content-creator-studio.webp', alt: 'Content creator recording in a studio', position: 'center center' },
    },
    capabilities: [
      { title: 'Social Media Strategy', description: 'Define platform direction, audience, and content objectives.', image: '/images/stock/agency/strategy-planning-overhead.webp', alt: 'Marketing and strategy planning viewed from above', position: 'center center' },
      { title: 'Content Creation', description: 'Develop engaging visual and written content.', image: '/images/stock/social/video-editor-dual-screens.webp', alt: 'Video editor working with dual screens in a dark room', position: 'center center' },
      { title: 'Creative Post Design', description: 'Produce branded graphics and campaign visuals.', image: '/images/stock/design/ui-designer-desktop.webp', alt: 'UI designer working at a desktop', position: 'center center' },
      { title: 'Paid Social Campaigns', description: 'Reach targeted audiences through advertising.', image: '/images/stock/social/social-apps-smartphone.webp', alt: 'Social media apps on a smartphone', position: 'center center' },
      { title: 'Community Management', description: 'Support audience engagement and consistent communication.', image: '/images/stock/social/messaging-apps-blue-screen.webp', alt: 'Smartphone with messaging apps on a blue screen', position: 'center center' },
    ],
    process: [
      { title: 'Brand & audience research' },
      { title: 'Content strategy & creative planning' },
      { title: 'Design, publishing & management' },
      { title: 'Performance analysis & refinement' },
    ],
    benefits: [
      'Consistent brand identity',
      'Stronger audience engagement',
      'Creative platform-specific content',
      'Measurable campaign insights',
    ],
    projectSlugs: ['creative-brand-identity', 'seo-lead-generation-website'],
    faqs: [
      { question: 'Which social media platforms do I need?', answer: 'Platform selection depends on your audience, industry, and objectives.' },
      { question: 'Do you create social media graphics?', answer: 'Yes, creative post design and content development are part of our capabilities.' },
      { question: 'Can you manage paid social campaigns?', answer: 'Yes, paid campaigns can be included according to your marketing requirements.' },
    ],
    relatedSlugs: ['digital-marketing', 'seo', 'e-commerce'],
  },
  {
    slug: 'web-development',
    legacyPaths: ['/web_development.html', '/web-development.html'],
    name: 'Web Development',
    shortName: 'Web Development',
    seoTitle: 'Web Development Services | Technology Brainz',
    seoDescription: 'Custom responsive websites combining exceptional design, reliable frontend and backend development, and thoughtful user experiences — Technology Brainz.',
    hero: {
      heading: 'Digital experiences built to perform.',
      description: 'Create a powerful online presence with custom websites that combine exceptional design, reliable development, and thoughtful user experiences.',
      image: { src: '/images/stock/development/code-laptop-blue-light.webp', alt: 'Laptop displaying code under cinematic blue lighting', position: 'center center' },
    },
    introduction: {
      eyebrow: 'Purpose-built websites',
      heading: 'Built with purpose. Designed for people.',
      description: 'We create responsive, user-focused websites that communicate your brand, simplify navigation, and support your business goals through thoughtful design and dependable technology.',
      image: { src: '/images/stock/development/dark-workspace-developer.webp', alt: 'Developer in a cinematic dark workspace', position: 'center center' },
    },
    capabilities: [
      { title: 'Website Strategy', description: 'Plan website structure around business and user requirements.', image: '/images/stock/agency/brainstorming-glass-board.webp', alt: 'Team brainstorming ideas on a glass board', position: 'center center' },
      { title: 'UI/UX Design', description: 'Design intuitive, visually engaging digital experiences.', image: '/images/stock/design/ux-wireframe-sketches.webp', alt: 'UX wireframe sketches beside a smartphone', position: 'center center' },
      { title: 'Frontend Development', description: 'Build responsive and interactive user interfaces.', image: '/images/stock/design/laptop-monitors-design-work.webp', alt: 'Laptop and monitors displaying digital design work', position: 'center center' },
      { title: 'Backend Development', description: 'Develop reliable functionality and integrations.', image: '/images/stock/development/server-rack-blue.webp', alt: 'Blue-lit server rack', position: 'center center' },
      { title: 'Website Redesign', description: 'Modernize outdated websites and improve usability.', image: '/images/stock/design/ui-designer-desktop.webp', alt: 'UI designer working at a desktop', position: 'center center' },
    ],
    process: [
      { title: 'Business discovery & strategy' },
      { title: 'Wireframing & prototyping' },
      { title: 'UI/UX design & development' },
      { title: 'Testing, validation & launch' },
    ],
    benefits: [
      'Responsive across devices',
      'Improved user experience',
      'Flexible, maintainable architecture',
      'Performance-focused development',
    ],
    projectSlugs: ['e-commerce-growth-platform', 'seo-lead-generation-website', 'creative-brand-identity'],
    faqs: [
      { question: 'Do you develop custom websites?', answer: 'Yes, websites can be developed around your specific brand and functional requirements.' },
      { question: 'Can you redesign my current website?', answer: 'Yes, we can modernize its appearance, structure, and functionality.' },
      { question: 'Will my website work on mobile devices?', answer: 'All layouts should be developed and tested for responsive experiences.' },
    ],
    relatedSlugs: ['wordpress-development', 'e-commerce', 'ai-automation'],
  },
]

export const serviceDetailMap = new Map(serviceDetails.map(item => [item.slug, item]))

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return serviceDetailMap.get(slug)
}

// Legacy URLs published on technologybrainz.com redirect to the matching slug.
export const legacyRedirects = new Map<string, string>(
  serviceDetails.flatMap(service => service.legacyPaths.map(path => [path, `/services/${service.slug}`])),
)
