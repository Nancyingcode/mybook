import { fileURLToPath } from 'node:url'
import { createContentLoader, createMarkdownRenderer } from 'vitepress'

export declare const data: string

// 正式笔记放在分类目录下，站点首页、目录和 VitePress 示例位于根目录。
export default createContentLoader('*/**/*.md', {
  includeSrc: true,
  async transform(pages) {
    const dated = pages.flatMap(page => {
      const value = page.frontmatter.published
      if (value == null) return []
      // YAML 会把不带引号的日期读成 UTC Date，显示和排序均使用原日历日期。
      const day = value instanceof Date ? value.toISOString().slice(0, 10) : value
      if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) {
        throw new Error(`${page.url} 的 published 应为 YYYY-MM-DD`)
      }
      return [{ page, day }]
    })
    dated.sort((a, b) => {
      if (a.day !== b.day) return a.day < b.day ? 1 : -1
      if (a.page.url === b.page.url) return 0
      return a.page.url < b.page.url ? -1 : 1
    })

    const md = await createMarkdownRenderer(fileURLToPath(new URL('.', import.meta.url)))
    const rows: string[] = []
    for (const { page, day } of dated) {
      const env: { title?: string, content?: string } = {}
      md.render(page.src!, env)
      const title = page.frontmatter.title ?? env.title
      const hasBody = env.content?.split('\n').some(line => line.trim() && !/^\s*#{1,6}(?:\s|$)/.test(line))
      if (typeof title !== 'string' || !title.trim() || !hasBody) continue
      const href = md.utils.escapeHtml('.' + page.url)
      rows.push(`<li><time datetime="${day}">${day}</time> · <a href="${href}">${md.utils.escapeHtml(title)}</a></li>`)
      if (rows.length === 3) break
    }
    return rows.length ? `<ul>${rows.join('')}</ul>` : ''
  }
})
