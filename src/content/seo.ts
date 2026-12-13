/**
 * Pure-data SEO metadata shared by the build-time HTML plugin and runtime i18n
 * dictionaries. Kept separate from `src/content/index.ts` so Node build tools
 * can import it without triggering raster asset imports.
 */
export const DEFAULT_SITE_ORIGIN = 'https://jianyao17.github.io'

export const seoMetadata = {
  author: 'Arief Wiradarma Tan',
  jobTitle: 'Software Engineer',
  email: 'mailto:ariefwt.dev@gmail.com',
  address: {
    locality: 'Surabaya',
    country: 'Indonesia',
  },
  sameAs: ['https://github.com/Jianyao17', 'https://www.linkedin.com/in/arief-wiradarma-tan'],
  knowsAbout: [
    'TypeScript',
    'JavaScript',
    'React',
    'Vue 3',
    'Node.js',
    'PHP',
    'Laravel',
    'Python',
    '.NET / C#',
    'PostgreSQL',
    'MySQL',
    'Tailwind CSS',
  ],
  ogImage: {
    filename: 'og-image.png',
    width: '1200',
    height: '630',
    alt: 'Arief Wiradarma Tan — Software Engineer',
  },
  title: {
    id: 'Arief Wiradarma Tan — Software Engineer | Portofolio',
    en: 'Arief Wiradarma Tan — Software Engineer | Portfolio',
  },
  description: {
    id: 'Portofolio Arief Wiradarma Tan, Software Engineer yang merancang dan membangun aplikasi web end-to-end, API, basis data, dan alur rilis.',
    en: 'Portfolio of Arief Wiradarma Tan, a Software Engineer designing and building end-to-end web applications, APIs, databases, and release pipelines.',
  },
} as const
