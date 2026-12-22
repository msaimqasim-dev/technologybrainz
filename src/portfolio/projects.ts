// Centralized, typed portfolio project data.
// One reusable ProjectDetailTemplate renders every /portfolio/<slug> route.
// Project names, disciplines and years are those published on
// https://technologybrainz.com/. Client names, challenges, approaches and
// metrics are NOT invented: sections only render when verified data exists,
// and unattributed gallery artwork is labelled as brand work, not client claims.

export type ProjectCategory =
  | 'Web Development'
  | 'E-commerce'
  | 'Branding & UI/UX'
  | 'Digital Marketing'
  | 'SEO'

export type ProjectMedia = {
  src: string
  alt: string
  caption?: string
  width?: number
  position?: string
}

export type ProjectDetail = {
  slug: string
  title: string
  category: ProjectCategory
  year?: string
  summary: string
  hero: ProjectMedia
  card: ProjectMedia
  cardSmall?: string
  overview: {
    introduction: string
    services: string[]
    client?: string
  }
  challenge?: { heading: string; body: string }
  approach?: { heading: string; body: string; points?: string[] }
  showcase: ProjectMedia[]
  outcome?: {
    deliverables: string[]
    note?: string
  }
  seoTitle: string
  seoDescription: string
}

export const projectDetails: ProjectDetail[] = [
  {
    slug: 'e-commerce-growth-platform',
    title: 'E-commerce Growth Platform',
    category: 'Web Development',
    cardSmall: '/images/work/ecommerce-sm.webp',
    year: '2025',
    summary: 'Published as Web Development work on technologybrainz.com.',
    hero: {
      src: '/images/portfolio/project-ecommerce.webp',
      alt: 'Online Shopping storefront with yellow and lilac product panels on a laptop',
      width: 1350,
    },
    card: {
      src: '/images/work/ecommerce.webp',
      alt: 'Online Shopping storefront with yellow and lilac product panels on a laptop',
      width: 1350,
    },
    overview: {
      introduction: 'Published on technologybrainz.com as Web Development work.',
      services: ['Web Development'],
    },
    showcase: [
      { src: '/images/work/platform.webp', alt: 'Online Shopping storefront displayed on a laptop against a dark background', caption: 'Published artwork', width: 1900 },
      { src: '/images/portfolio/project-ecommerce.webp', alt: 'Online Shopping storefront with yellow and lilac product panels on a laptop', caption: 'Published artwork', width: 1350 },
    ],
    seoTitle: 'E-commerce Growth Platform | Technology Brainz',
    seoDescription: 'An e-commerce storefront project by Technology Brainz built around product discovery, clear navigation, and a streamlined checkout journey.',
  },
  {
    slug: 'creative-brand-identity',
    title: 'Creative Brand Identity',
    category: 'Branding & UI/UX',
    cardSmall: '/images/work/eatnaked-sm.webp',
    year: '2025',
    summary: 'Published as Branding & UI/UX work on technologybrainz.com.',
    hero: {
      src: '/images/portfolio/project-identity.webp',
      alt: 'EATnaked branding with fresh ingredients suspended over a salad bowl',
      width: 1350,
    },
    card: {
      src: '/images/work/identity.webp',
      alt: 'EATnaked branding with fresh ingredients suspended over a salad bowl',
      width: 1900,
    },
    overview: {
      introduction: 'Published on technologybrainz.com as Branding & UI/UX work.',
      services: ['Branding & UI/UX'],
    },
    showcase: [
      { src: '/images/work/identity.webp', alt: 'EATnaked branding with fresh ingredients suspended over a salad bowl', caption: 'Published artwork', width: 1900 },
      { src: '/images/work/eatnaked.webp', alt: 'EATnaked branding with fresh ingredients suspended over a salad bowl', caption: 'Published artwork', width: 1350 },
    ],
    seoTitle: 'Creative Brand Identity | Technology Brainz',
    seoDescription: 'A brand identity project by Technology Brainz combining wordmark design, visual identity, and product art direction.',
  },
  {
    slug: 'seo-lead-generation-website',
    title: 'SEO Lead Generation Website',
    category: 'SEO',
    cardSmall: '/images/work/seo-sm.webp',
    year: '2025',
    summary: 'Published as SEO work on technologybrainz.com.',
    hero: {
      src: '/images/work/seo.webp',
      alt: 'Black and orange search marketing site on desktop and mobile',
      width: 1680,
    },
    card: {
      src: '/images/work/seo.webp',
      alt: 'Black and orange search marketing site on desktop and mobile',
      width: 1680,
    },
    overview: {
      introduction: 'Published on technologybrainz.com as SEO work.',
      services: ['SEO'],
    },
    showcase: [
      { src: '/images/work/seo.webp', alt: 'Black and orange search marketing site on desktop and mobile', caption: 'Published artwork', width: 1680 },
      { src: '/images/work/seo.webp', alt: 'Black and orange search marketing site on desktop and mobile', caption: 'Published artwork', width: 1680 },
    ],
    seoTitle: 'SEO Lead Generation Website | Technology Brainz',
    seoDescription: 'An SEO and lead generation website project by Technology Brainz built around search intent, site structure, and clear enquiry paths.',
  },
]

export const projectCategories: { label: string; value: ProjectCategory | 'all' }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Web Development', value: 'Web Development' },
  { label: 'E-commerce', value: 'E-commerce' },
  { label: 'Branding & UI/UX', value: 'Branding & UI/UX' },
  { label: 'Digital Marketing', value: 'Digital Marketing' },
  { label: 'SEO', value: 'SEO' },
]

export const projectDetailMap = new Map(projectDetails.map(project => [project.slug, project]))

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return projectDetailMap.get(slug)
}

export function nextProject(slug: string): ProjectDetail {
  const index = projectDetails.findIndex(project => project.slug === slug)
  return projectDetails[(index + 1) % projectDetails.length]
}

// Additional published portfolio artwork from technologybrainz.com/portfolio.html.
// Presented as brand work, without invented client names or project claims.
export const galleryArtwork = [
  { src: '/images/portfolio/gallery-3.webp', alt: 'Published Technology Brainz portfolio artwork, gallery image 3' },
  { src: '/images/portfolio/gallery-4.webp', alt: 'Published Technology Brainz portfolio artwork, gallery image 4' },
  { src: '/images/portfolio/gallery-6.webp', alt: 'Published Technology Brainz portfolio artwork, gallery image 6' },
  { src: '/images/portfolio/gallery-7.webp', alt: 'Published Technology Brainz portfolio artwork, gallery image 7' },
  { src: '/images/portfolio/gallery-8.webp', alt: 'Published Technology Brainz portfolio artwork, gallery image 8' },
  { src: '/images/portfolio/gallery-10.webp', alt: 'Published Technology Brainz portfolio artwork, gallery image 10' },
]
