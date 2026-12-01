import { defineConfig } from 'vitepress'
import { checkEntryLinks } from './check-entry-links.mts'
import { renderDevHome } from './dev-home.mts'

export default defineConfig({
  srcDir: 'docs',
  buildEnd: checkEntryLinks,
  vite: {
    plugins: [{
      name: 'dev-home',
      apply: 'serve',
      async transformIndexHtml(html, { originalUrl, server }) {
        if (!server) return
        // Vite 会将笔记路由也改写为 /index.html，只有原始请求能区分首页。
        const pathname = originalUrl?.split('?', 1)[0]
        const base = server.config.base
        if (pathname === base || pathname === base + 'index.html') {
          const { data: recentNotesHtml } = await server.ssrLoadModule('/recent-notes.data.mts')
          return renderDevHome(html, base, recentNotesHtml)
        }
      }
    }]
  },
  lang: 'zh-CN',
  title: 'My Book',
  description: 'NaILoN 的个人技术笔记',
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize(text) {
              // 保留 MiniSearch 的整词匹配，同时让连续中文里的词能单独检索。
              const terms = text.split(/[\n\r\p{Z}\p{P}]+/u)
              if (!/\p{Script=Han}/u.test(text) || !Intl.Segmenter) return terms
              const originalTerms = new Set(terms)
              const segmenter = new Intl.Segmenter('zh-CN', { granularity: 'word' })
              for (const { segment, isWordLike } of segmenter.segment(text)) {
                if (isWordLike && !originalTerms.has(segment)) terms.push(segment)
              }
              return terms
            }
          }
        },
        translations: {
          button: {
            buttonText: '搜索笔记',
            buttonAriaLabel: '搜索笔记'
          },
          modal: {
            displayDetails: '切换详细列表',
            resetButtonTitle: '清空搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '未找到相关结果',
            footer: {
              selectText: '打开结果',
              selectKeyAriaLabel: '回车键',
              navigateText: '切换结果',
              navigateUpKeyAriaLabel: '上方向键',
              navigateDownKeyAriaLabel: '下方向键',
              closeText: '关闭搜索',
              closeKeyAriaLabel: '退出键'
            }
          }
        }
      }
    },
    nav: [
      { text: '首页', link: '/' },
      { text: '笔记目录', link: '/SUMMARY' }
    ],
    sidebar: [
      {
        text: '编程语言',
        items: [
          { text: '语言概览', link: '/language/language' },
          { text: 'JavaScript', link: '/language/javascript/javascript' },
          { text: 'TypeScript', link: '/language/typescript/typescript' },
          { text: 'CSS', link: '/language/css/css' },
          { text: 'Java', link: '/language/java/java' }
        ]
      },
      {
        text: '框架与开发',
        items: [
          { text: '前端部署', link: '/framework/framework' },
          { text: '组件生命周期', link: '/framework/frontend/frontend' },
          { text: 'Angular', link: '/framework/frontend/angular/angular' },
          { text: 'React', link: '/framework/frontend/react/react' },
          { text: '小程序', link: '/framework/frontend/miniprogram/miniprogram' }
        ]
      },
      {
        text: '数据库',
        items: [
          { text: 'MySQL', link: '/database/mysql/mysql' }
        ]
      },
      {
        text: '插件与工具',
        items: [
          { text: '插件与环境配置', link: '/plugin/plugin' },
          { text: 'Git', link: '/tool/git' }
        ]
      },
      {
        text: '开发总结',
        items: [
          { text: '表格驱动法与分支预测', link: '/summary/code' },
          { text: 'Jetpack Compose 缩略图列表的快滑优化', link: '/summary/compose-thumbnail-scrolling' },
          { text: '首屏为什么还在等？从 Electron 概览的六轮优化说起', link: '/summary/electron-overview-startup' }
        ]
      },
      {
        text: 'VitePress 示例',
        collapsed: true,
        items: [
          { text: 'Markdown 扩展', link: '/markdown-examples' },
          { text: '运行时 API', link: '/api-examples' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Nancyingcode/mybook' }
    ]
  }
})
