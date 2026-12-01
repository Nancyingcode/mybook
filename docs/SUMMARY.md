<script setup>
import { useData, withBase } from 'vitepress'

const { theme } = useData()
</script>

# 笔记目录

## 按问题查笔记

### Git 常见操作

- [如何撤回最近一次本地提交并保留修改？](./tool/git.md#git取消最近一次commit)
- [VS Code 提示公钥认证失败从哪里查起？](./tool/git.md#vscode-git-permission-denied-publickey)

### 性能诊断

- [如何判断列表卡顿发生在哪一帧？](./summary/compose-thumbnail-scrolling.md#从一对慢帧看卡顿发生在哪里)
- [如何验证一次首屏提速？](./summary/electron-overview-startup.md#在其他项目里怎么用)

## 分类目录

<section v-for="group in theme.sidebar" :key="group.text">
  <h3>{{ group.text }}</h3>
  <ul>
    <li v-for="item in group.items" :key="item.link">
      <a :href="withBase(item.link + '.html')">{{ item.text }}</a>
    </li>
  </ul>
</section>
