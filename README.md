# My Book

NaILoN 的个人技术笔记，使用 VitePress 构建。

## 本地使用

```sh
npm ci
npm run docs:dev
```

运行 `npm run docs:build` 生成静态站点，再用 `npm run docs:preview` 本地预览。构建产物位于 `.vitepress/dist/`。

## 目录与维护

- [docs/](docs/) 存放站点内容。[首页](docs/index.md) 和[笔记目录](docs/SUMMARY.md) 是站点入口。
- 笔记按 [语言](docs/language/)、[框架](docs/framework/)、[数据库](docs/database/)、[插件](docs/plugin/)、[工具](docs/tool/) 和[开发总结](docs/summary/) 分类。
- 新笔记放入对应目录，再将标题和链接加入 [VitePress 配置](.vitepress/config.mts) 的 `themeConfig.sidebar`。侧栏和笔记目录会同时显示该条目。
- 页面网址相对于 `docs/`。例如 `docs/tool/git.md` 对应 `/tool/git.html`。
