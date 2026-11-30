import { defineConfig } from 'vitepress'
import { renderDevHome } from './dev-home.mts'

export default defineConfig({
  srcDir: 'docs',
  vite: {
    plugins: [{
      name: 'dev-home',
      apply: 'serve',
      transformIndexHtml(html, { originalUrl, server }) {
        if (!server) return
        // Vite 会将笔记路由也改写为 /index.html，只有原始请求能区分首页。
        const pathname = originalUrl?.split('?', 1)[0]
        const base = server.config.base
        if (pathname === base || pathname === base + 'index.html') {
          return renderDevHome(html, base)
        }
      }
    }]
  },
  lang: 'zh-CN',
  title: 'My Book',
  description: 'NaILoN 的个人技术笔记',
  themeConfig: {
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
          { text: 'Jetpack Compose 缩略图列表的快滑优化', link: '/summary/compose-thumbnail-scrolling' }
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
