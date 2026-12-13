import { access, copyFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const distDirectory = resolve(process.cwd(), 'dist')
const indexPath = resolve(distDirectory, 'index.html')
const fallbackPath = resolve(distDirectory, '404.html')
const robotsPath = resolve(distDirectory, 'robots.txt')
const sitemapPath = resolve(distDirectory, 'sitemap.xml')

const normalizeBasePath = (raw) => {
  const value = (raw ?? '').trim()
  const trimmed = value.replace(/^\/+/, '').replace(/\/+$/, '')
  return trimmed === '' ? '/' : `/${trimmed}/`
}

const normalizeSiteUrl = (rawSiteUrl, basePath) => {
  const value = (rawSiteUrl ?? '').trim()
  if (value !== '') {
    return value.endsWith('/') ? value : `${value}/`
  }
  return `https://jianyao17.github.io${basePath}`
}

const fileExists = async (path) => {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

if (!(await fileExists(indexPath))) {
  console.error('postbuild: dist/index.html is missing. Run "vite build" before this script.')
  process.exit(1)
}

const basePath = normalizeBasePath(process.env.VITE_BASE_PATH)
const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL, basePath)
const lastMod = new Date().toISOString().slice(0, 10)

const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`

const alternateLinks = [
  `    <xhtml:link rel="alternate" hreflang="id" href="${siteUrl}" />`,
  `    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}?lang=en" />`,
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}" />`,
].join('\n')

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
${alternateLinks}
  </url>
  <url>
    <loc>${siteUrl}?lang=en</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
${alternateLinks}
  </url>
</urlset>
`

await Promise.all([
  copyFile(indexPath, fallbackPath),
  writeFile(robotsPath, robotsTxt, 'utf8'),
  writeFile(sitemapPath, sitemapXml, 'utf8'),
])

console.log('postbuild: generated 404.html, robots.txt, and sitemap.xml in dist/.')
