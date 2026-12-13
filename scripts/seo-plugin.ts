import type { HtmlTagDescriptor, Plugin } from 'vite'

import { DEFAULT_SITE_ORIGIN, seoMetadata } from '../src/content/seo.ts'

export const normalizeBasePath = (raw: string | undefined): string => {
  const value = (raw ?? '').trim()
  const trimmed = value.replace(/^\/+/, '').replace(/\/+$/, '')
  return trimmed === '' ? '/' : `/${trimmed}/`
}

export const normalizeSiteUrl = (rawSiteUrl: string | undefined, basePath: string): string => {
  const value = (rawSiteUrl ?? '').trim()
  if (value !== '') {
    return value.endsWith('/') ? value : `${value}/`
  }
  return `${DEFAULT_SITE_ORIGIN}${basePath}`
}

export const createSeoHtmlPlugin = (siteUrl: string): Plugin => {
  const ogImageUrl = `${siteUrl}${seoMetadata.ogImage.filename}`
  const defaultTitle = seoMetadata.title.id
  const defaultDescription = seoMetadata.description.id

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: defaultTitle,
        url: siteUrl,
        inLanguage: ['id', 'en'],
      },
      {
        '@type': 'Person',
        name: seoMetadata.author,
        jobTitle: seoMetadata.jobTitle,
        url: siteUrl,
        email: seoMetadata.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: seoMetadata.address.locality,
          addressCountry: seoMetadata.address.country,
        },
        sameAs: seoMetadata.sameAs,
        knowsAbout: seoMetadata.knowsAbout,
      },
    ],
  }

  const tags: HtmlTagDescriptor[] = [
    { tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' },
    { tag: 'link', attrs: { rel: 'alternate', hreflang: 'id', href: siteUrl }, injectTo: 'head' },
    {
      tag: 'link',
      attrs: { rel: 'alternate', hreflang: 'en', href: `${siteUrl}?lang=en` },
      injectTo: 'head',
    },
    {
      tag: 'link',
      attrs: { rel: 'alternate', hreflang: 'x-default', href: siteUrl },
      injectTo: 'head',
    },
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' }, injectTo: 'head' },
    {
      tag: 'meta',
      attrs: { property: 'og:site_name', content: seoMetadata.author },
      injectTo: 'head',
    },
    { tag: 'meta', attrs: { property: 'og:title', content: defaultTitle }, injectTo: 'head' },
    {
      tag: 'meta',
      attrs: { property: 'og:description', content: defaultDescription },
      injectTo: 'head',
    },
    { tag: 'meta', attrs: { property: 'og:url', content: siteUrl }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:image', content: ogImageUrl }, injectTo: 'head' },
    {
      tag: 'meta',
      attrs: { property: 'og:image:width', content: seoMetadata.ogImage.width },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:image:height', content: seoMetadata.ogImage.height },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:image:alt', content: seoMetadata.ogImage.alt },
      injectTo: 'head',
    },
    { tag: 'meta', attrs: { property: 'og:locale', content: 'id_ID' }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:locale:alternate', content: 'en_US' }, injectTo: 'head' },
    {
      tag: 'meta',
      attrs: { name: 'twitter:card', content: 'summary_large_image' },
      injectTo: 'head',
    },
    { tag: 'meta', attrs: { name: 'twitter:title', content: defaultTitle }, injectTo: 'head' },
    {
      tag: 'meta',
      attrs: { name: 'twitter:description', content: defaultDescription },
      injectTo: 'head',
    },
    { tag: 'meta', attrs: { name: 'twitter:image', content: ogImageUrl }, injectTo: 'head' },
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(structuredData),
      injectTo: 'head',
    },
  ]

  return {
    name: 'portfolio-seo-html',
    transformIndexHtml: () => tags,
  }
}
