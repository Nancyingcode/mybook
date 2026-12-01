import { createContentLoader } from 'vitepress'

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

interface HeroAction {
  text: string
  link: string
  target?: string
  rel?: string
}

function renderAction(action: HeroAction, base: string) {
  if (!URL.canParse(action.link, 'http://localhost')) return ''
  const url = new URL(action.link, 'http://localhost')
  if (!['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)) return ''
  const sitePath = action.link.startsWith('/') && !action.link.startsWith('//')
  const href = sitePath ? base + action.link.slice(1) : action.link
  const external = /^(https?:)?\/\//i.test(action.link)
  const target = action.target ?? (external ? '_blank' : '_self')
  const rel = action.rel ?? (external ? 'noreferrer' : '')
  return `<a href="${escapeHtml(href)}" target="${escapeHtml(target)}" rel="${escapeHtml(rel)}">${escapeHtml(action.text)}</a>`
}

// 开发模式会等整个主题加载完才挂载。首页链接和正文锚点需要在此之前就能使用。
export async function renderDevHome(html: string, base: string, recentNotesHtml: string) {
  const [page] = await createContentLoader('index.md', { render: true }).load()
  const hero = page?.frontmatter.hero
  if (page?.frontmatter.layout !== 'home' || !hero) return html

  const actions = (hero.actions ?? []).map((action: HeroAction) =>
    renderAction(action, base)
  ).join(' ')
  const home = `<main id="dev-home">
    <h1><span>${escapeHtml(hero.name ?? '')}</span>${escapeHtml(hero.text ?? '')}</h1>
    <p>${escapeHtml(hero.tagline ?? '')}</p>
    <div class="actions">${actions}</div>
    ${page.html?.replace('<div v-html="recentNotesHtml"></div>', () => `<div>${recentNotesHtml}</div>`)}
  </main>`

  // 将首屏和它的临时样式放在挂载点内，Vue 接管后会一起移除。
  const style = `<style>
    body:has(#dev-home) { margin: 0; }
    #dev-home { color-scheme: light dark; box-sizing: border-box; min-height: 100vh;
      background: light-dark(white, #1b1b1f); color: light-dark(#3c3c43, #dfdfd6); font-family: system-ui, sans-serif;
      padding: 112px 24px 48px; }
    #dev-home h1 { margin: 0; font-size: 32px; line-height: 40px; letter-spacing: -.4px; }
    #dev-home h1 span { display: block; color: light-dark(#3451b2, #a8b1ff); }
    #dev-home p { margin: 8px 0 24px; font-size: 18px; line-height: 28px; font-weight: 500;
      color: light-dark(#67676c, #98989f); }
    #dev-home a { color: light-dark(#3451b2, #a8b1ff); }
    #dev-home .actions { display: flex; flex-wrap: wrap; gap: 12px; }
    #dev-home .actions a { display: inline-block; padding: 0 21px; border-radius: 20px; background: #5672cd;
      color: white; text-decoration: none; font-size: 14px; line-height: 40px; font-weight: 600; }
    #dev-home .actions a + a { background: light-dark(#ebebef, #32363f); color: inherit; }
    #dev-home h2 { margin-top: 48px; }
    #dev-home li { margin: 8px 0; line-height: 1.6; }
    @media (min-width: 640px) {
      #dev-home { padding: 144px 48px 64px; }
      #dev-home h1 { font-size: 48px; line-height: 56px; }
      #dev-home p { margin: 12px 0 32px; font-size: 20px; line-height: 32px; }
    }
    @media (min-width: 960px) {
      #dev-home { padding-inline: max(64px, calc((100% - 1152px) / 2)); }
      #dev-home h1 { font-size: 56px; line-height: 64px; }
      #dev-home p { font-size: 24px; line-height: 36px; }
    }
  </style>`
  const appearance = `<script>try {
    const mode = localStorage.getItem('vitepress-theme-appearance')
    if (mode === 'light' || mode === 'dark') document.getElementById('dev-home').style.colorScheme = mode
  } catch {}</script>`
  return html.replace('<div id="app"></div>', () => `<div id="app">${style}${home}${appearance}</div>`)
}
