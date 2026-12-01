---
layout: home

hero:
  name: My Book
  text: 个人技术笔记
  tagline: NaILoN 的编程语言、框架与开发工具笔记
  actions:
    - theme: brand
      text: 浏览笔记目录
      link: /SUMMARY
    - theme: alt
      text: 精选笔记
      link: '#featured-notes'
---

<script setup>
import { data as recentNotesHtml } from './recent-notes.data.mts'
</script>

## 精选笔记 {#featured-notes}

- [Jetpack Compose 缩略图列表的快滑优化](./summary/compose-thumbnail-scrolling.md) · 用帧耗时定位卡顿，再用同一组手势复测。
- [用 Git 撤回本地提交](./tool/git.md#git取消最近一次commit) · 保留文件修改，重新选择要提交的内容。
- [JavaScript 闭包与循环变量](./language/javascript/javascript.md#闭包) · 从同一组回调的输出，看清 `var` 和 `let` 的区别。

## 最近发布 {#recent-notes}

<div v-html="recentNotesHtml"></div>
