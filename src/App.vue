<script setup>
import ChapterSidebar from "./components/ChapterSidebar.vue";
</script>

<template>
  <div class="app-layout">
    <ChapterSidebar />

    <main class="app-content">
      <RouterView />
    </main>
  </div>
</template>

<style>
.app-layout {
  display: flex;
  min-height: 100vh;
}

.app-content {
  flex: 1;
  padding: 32px;
  box-sizing: border-box;
}

li {
  list-style: none;
}
</style>
