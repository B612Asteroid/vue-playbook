<script setup>
import { useRoute } from "vue-router";
import { chapters } from "../chapters";

const route = useRoute();
const isActive = (slug) => route.path === `/${slug}`;
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar__header">
      <h1>Vue Playbook</h1>
      <p>vue-playbook 교본</p>
    </div>

    <nav class="sidebar__nav">
      <RouterLink
        v-for="chapter in chapters"
        :key="chapter.slug"
        :to="`/${chapter.slug}`"
        class="sidebar__link"
        :class="{ 'sidebar__link--active': isActive(chapter.slug) }"
      >
        <span class="sidebar__order">{{ chapter.order }}</span>
        <span class="sidebar__title">{{ chapter.title }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 280px;
  min-height: 100vh;
  border-right: 1px solid #e5e7eb;
  padding: 24px 16px;
  box-sizing: border-box;
  background: #ffffff;
}

.sidebar__header {
  margin-bottom: 24px;
}

.sidebar__header h1 {
  margin: 0;
  font-size: 20px;
}

.sidebar__header p {
  margin: 8px 0 0;
  font-size: 14px;
  color: #666;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sidebar__link {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 10px 12px;
  border-radius: 8px;
  text-decoration: none;
  color: #222;
}

.sidebar__link:hover {
  background: #f5f5f5;
}

.sidebar__link--active {
  background: #f0f4ff;
  font-weight: 600;
}

.sidebar__order {
  min-width: 20px;
  color: #666;
}

.sidebar__title {
  line-height: 1.4;
}
</style>
