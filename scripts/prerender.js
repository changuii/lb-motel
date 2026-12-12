// 라우트별 정적 HTML 생성: 검색엔진(특히 네이버)이 JS 실행 없이 본문·메타를 읽도록.
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')
const ssrDir = path.resolve('dist-ssr')
const { render, pages, SITE_URL } = await import(path.join(ssrDir, 'entry-server.js'))
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const setAttr = (html, selector, attr, value) => {
  const re = new RegExp(`(<${selector}[^>]*?\\s${attr}=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`prerender: ${selector} 태그를 index.html에서 찾지 못함`)
  return html.replace(re, `$1${value}$2`)
}

const build = (route, meta) => {
  const url = SITE_URL + route
  let html = template.replace('<!--app-->', render(route))
  if (!meta) return html.replace(/<title>.*?<\/title>/, '<title>페이지를 찾을 수 없습니다 | LB 모텔</title>')
  html = html.replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
  html = setAttr(html, 'meta name="description"', 'content', meta.description)
  html = setAttr(html, 'meta property="og:title"', 'content', meta.title)
  html = setAttr(html, 'meta property="og:description"', 'content', meta.description)
  html = setAttr(html, 'meta property="og:url"', 'content', url)
  html = setAttr(html, 'meta name="twitter:title"', 'content', meta.title)
  html = setAttr(html, 'meta name="twitter:description"', 'content', meta.description)
  html = setAttr(html, 'link rel="canonical"', 'href', url)
  return html
}

for (const [route, meta] of Object.entries(pages)) {
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, build(route, meta))
  console.log('prerendered', route)
}
fs.writeFileSync(path.join(dist, '404.html'), build('/404', null))

const today = new Date().toISOString().slice(0, 10)
const urls = Object.keys(pages)
  .map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
fs.rmSync(ssrDir, { recursive: true, force: true })
