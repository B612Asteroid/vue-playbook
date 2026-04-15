<script setup>
import { RouterLink } from "vue-router";

const sections = [
  {
    path: "/06-real-world-libraries/03-ui-utilities/01-click-outside",
    title: "01. Click Outside",
    description: "outside click 감지를 직접 구현하는 방식과 VueUse를 비교한다.",
  },
  {
    path: "/06-real-world-libraries/03-ui-utilities/02-debounce",
    title: "02. Debounce",
    description:
      "입력 변화와 타이머 제어를 직접 다루는 방식과 VueUse를 비교한다.",
  },
  {
    path: "/06-real-world-libraries/03-ui-utilities/03-floating-position",
    title: "03. Floating Position",
    description:
      "툴팁/드롭다운 위치 계산을 직접 처리하는 방식과 Floating UI를 비교한다.",
  },
];

const points = [
  "UI 보조 라이브러리는 예쁘게 만들기 위한 도구가 아니다.",
  "브라우저 상호작용과 타이밍 제어의 반복 비용을 줄이는 것이 핵심이다.",
  "직접 구현할 수는 있지만, 반복될수록 구조와 안정성이 흔들린다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">03</p>
      <h1>UI 상호작용 보조 도구</h1>
      <p class="chapter__summary">
        UI 유틸리티 라이브러리는 컴포넌트를 화려하게 만들기 위한 것이 아니라,
        브라우저 상호작용 비용을 줄이기 위한 도구다.
      </p>
    </header>

    <section class="chapter__section">
      <h2>이 장에서 보고 싶은 것</h2>
      <ul>
        <li v-for="point in points" :key="point">
          {{ point }}
        </li>
      </ul>
    </section>

    <section class="chapter__section">
      <h2>구성</h2>
      <ul class="section-list">
        <li
          v-for="section in sections"
          :key="section.path"
          class="section-item"
        >
          <RouterLink :to="section.path" class="section-link">
            {{ section.title }}
          </RouterLink>
          <p class="section-description">
            {{ section.description }}
          </p>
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
  line-height: 1.2;
}

.chapter__summary {
  margin-top: 12px;
  font-size: 16px;
  color: #444;
}

.chapter__section {
  margin-top: 32px;
}

.chapter__section h2 {
  margin-bottom: 12px;
  font-size: 20px;
}

.chapter__section ul {
  padding-left: 20px;
}

.chapter__section li {
  margin-bottom: 8px;
  line-height: 1.6;
}

.section-list {
  list-style: none;
  padding-left: 0;
}

.section-item {
  margin-bottom: 20px;
}

.section-link {
  font-weight: 600;
  text-decoration: none;
  color: #111827;
}

.section-description {
  margin: 6px 0 0;
  color: #4b5563;
}
</style>
