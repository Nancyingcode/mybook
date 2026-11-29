<script setup>
import { useData, withBase } from 'vitepress'

const { theme } = useData()
</script>

# 笔记目录

<section v-for="group in theme.sidebar" :key="group.text">
  <h2>{{ group.text }}</h2>
  <ul>
    <li v-for="item in group.items" :key="item.link">
      <a :href="withBase(item.link + '.html')">{{ item.text }}</a>
    </li>
  </ul>
</section>
