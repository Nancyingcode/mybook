# My Book

NaILoN 的个人技术笔记，使用 VitePress 构建。

## 本地使用

使用 pnpm 12.16.1 安装依赖并启动开发服务器。

```sh
pnpm install --frozen-lockfile
pnpm run docs:dev
```

运行 `pnpm run docs:build` 生成静态站点，再用 `pnpm run docs:preview` 本地预览。构建产物位于 `.vitepress/dist/`。

## 目录与维护

- [docs/](docs/) 存放站点内容。[首页](docs/index.md) 和[笔记目录](docs/SUMMARY.md) 是站点入口。
- 笔记按 [语言](docs/language/)、[框架](docs/framework/)、[数据库](docs/database/)、[插件](docs/plugin/)、[工具](docs/tool/) 和[开发总结](docs/summary/) 分类。
- 新笔记放入对应目录，再将标题和链接加入 [VitePress 配置](.vitepress/config.mts) 的 `themeConfig.sidebar`。侧栏和笔记目录会同时显示该条目。
- 要在首页「最近发布」展示文章，在笔记的 frontmatter 中填写首次发布日期，例如 `published: '2026-12-01'`。首页按日期倒序展示前三篇，同日按路径排序。修订旧文时保留原日期。
- 「按问题查笔记」在[笔记目录](docs/SUMMARY.md)中维护，链接直接指向答案小节。`pnpm run docs:build` 会检查首页和目录中站内链接的目标页面及章节 ID。提交 PR 时也会运行这项检查。
- 页面网址相对于 `docs/`。例如 `docs/tool/git.md` 对应 `/tool/git.html`。
