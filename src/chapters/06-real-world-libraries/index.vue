<script setup>
import { RouterLink } from "vue-router";

const sections = [
  {
    path: "/06-real-world-libraries/01-server-state",
    title: "01. 서버 상태 관리",
    description:
      "TanStack Query가 왜 필요한지, composable만으로 어디까지 가능한지 비교한다.",
  },
  {
    path: "/06-real-world-libraries/02-form-validation",
    title: "02. 폼 상태와 검증",
    description: "폼은 단순 입력이 아니라 상태 흐름이라는 것을 다룬다",
  },
  {
    path: "/06-real-world-libraries/03-ui-utilities",
    title: "03. UI 상호작용 보조 도구",
    description:
      "VueUse와 Floating UI가 브라우저 상호작용 비용을 어떻게 줄이는지 비교한다.",
  },
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">06</p>
      <h1>실무 라이브러리와 구조적 위치</h1>
      <p class="chapter__summary">
        라이브러리는 구조를 대신 설계하지 않는다. 다만 구조가 필요해지는 문제를
        더 안전하게 풀어준다.
      </p>
    </header>

    <section class="chapter__section">
      <h2>구성</h2>
      <ul class="section-list">
        <li v-for="section in sections" :key="section.path">
          <RouterLink :to="section.path">{{ section.title }}</RouterLink>
          <p>{{ section.description }}</p>
        </li>
      </ul>
    </section>
  </section>
</template>

<style scoped>
.chapter {
  max-width: 980px;
}

.chapter__header {
  margin-bottom: 32px;
}

.chapter__number {
  margin: 0 0 8px;
  font-size: 14px;
  color: #666;
}

.chapter__header h1 {
  margin: 0;
  font-size: 32px;
}

.chapter__summary {
  margin-top: 12px;
  color: #444;
}

.section-list {
  padding-left: 20px;
}

.section-list li {
  margin-bottom: 16px;
}
</style>
