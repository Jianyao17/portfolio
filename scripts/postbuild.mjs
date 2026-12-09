import { access, copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const distDirectory = resolve(process.cwd(), 'dist')
const indexPath = resolve(distDirectory, 'index.html')
const fallbackPath = resolve(distDirectory, '404.html')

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

await copyFile(indexPath, fallbackPath)
console.log('postbuild: copied dist/index.html to dist/404.html for GitHub Pages deep links.')
