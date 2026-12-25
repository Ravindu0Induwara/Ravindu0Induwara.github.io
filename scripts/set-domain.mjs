import fs from 'node:fs'
import path from 'node:path'

const rawDomain = process.argv[2]

if (!rawDomain) {
  console.error('Usage: npm run set-domain -- https://your-domain.com')
  process.exit(1)
}

const normalized = rawDomain.trim().replace(/\/+$/, '')

if (!/^https?:\/\/[^/\s]+$/i.test(normalized)) {
  console.error(`Invalid domain URL: "${rawDomain}". Example: https://ravinduinduwara.com`)
  process.exit(1)
}

const placeholderPattern = /https:\/\/(?:kgr-nishshanka\.example\.com|ravindu0induwara\.github\.io|www\.ravinduinduwara\.me)/g
const today = new Date().toISOString().slice(0, 10)
const targets = ['index.html', 'public/robots.txt', 'public/sitemap.xml']

for (const relPath of targets) {
  const fullPath = path.resolve(process.cwd(), relPath)
  let content = fs.readFileSync(fullPath, 'utf8')
  const count = (content.match(placeholderPattern) || []).length
  content = content.replace(placeholderPattern, normalized)
  if (relPath === 'public/sitemap.xml') {
    content = content.replace(/<lastmod>.*?<\/lastmod>/, `<lastmod>${today}</lastmod>`)
  }
  fs.writeFileSync(fullPath, content, 'utf8')
  console.log(`Updated ${relPath} (${count} URL${count === 1 ? '' : 's'} -> ${normalized})`)
}

console.log('\nDone! Now run `npm run build` and redeploy.')
