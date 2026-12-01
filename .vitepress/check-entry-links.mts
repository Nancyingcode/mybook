import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse, type DefaultTreeAdapterTypes } from 'parse5'
import type { SiteConfig } from 'vitepress'

function readLinksAndIds(file: string) {
  const links = new Set<string>()
  const ids = new Set<string>()

  function visit(node: DefaultTreeAdapterTypes.Node) {
    if ('attrs' in node) {
      for (const { name, value } of node.attrs) {
        if (name === 'id') ids.add(value)
        if (node.tagName === 'a' && name === 'href') links.add(value)
      }
    }
    if ('childNodes' in node) node.childNodes.forEach(visit)
  }

  visit(parse(readFileSync(file, 'utf8')))
  return { links, ids }
}

function listFiles(root: string, directory = ''): string[] {
  return readdirSync(join(root, directory), { withFileTypes: true }).flatMap(entry => {
    const file = directory + entry.name
    return entry.isDirectory() ? listFiles(root, file + '/') : [file]
  })
}

export function checkEntryLinks({ outDir, site }: SiteConfig) {
  const base = new URL(site.base, 'https://my-book.invalid')
  const files = new Set(listFiles(outDir))
  const pages = new Map<string, ReturnType<typeof readLinksAndIds>>()
  function getPage(file: string) {
    let page = pages.get(file)
    if (!page) {
      page = readLinksAndIds(join(outDir, file))
      pages.set(file, page)
    }
    return page
  }

  const errors: string[] = []
  for (const entry of ['index.html', 'SUMMARY.html']) {
    const source = new URL(entry, base)
    for (const href of getPage(entry).links) {
      let path: string
      let fragment: string
      try {
        const url = new URL(href, source)
        if (url.origin !== base.origin) continue
        path = decodeURIComponent(url.pathname)
        fragment = decodeURIComponent(url.hash.slice(1))
      } catch {
        errors.push(`${entry} → ${href}（地址格式无效）`)
        continue
      }

      const route = path.slice(base.pathname.length)
      const candidates = route.endsWith('/') || !route
        ? [route + 'index.html']
        : [route, route + '.html', route + '/index.html']
      const file = path.startsWith(base.pathname) && candidates.find(candidate => files.has(candidate))
      if (!file) {
        errors.push(`${entry} → ${href}（目标文件不存在）`)
      } else if (fragment && file.endsWith('.html') && !getPage(file).ids.has(fragment)) {
        errors.push(`${entry} → ${href}（缺少章节 #${fragment}）`)
      }
    }
  }
  if (errors.length) throw new Error('站内入口链接检查失败\n' + errors.join('\n'))
}
