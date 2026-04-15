<script setup>
import WithoutLibrary from "./WithoutLibrary.vue";
import WithFloatingUI from "./WithFloatingUI.vue";

const lessons = [
  "floating element는 단순 absolute 배치로 끝나지 않는다.",
  "스크롤, 리사이즈, 뷰포트 충돌까지 생각하면 직접 구현 비용이 빠르게 커진다.",
  "Floating UI는 위치 계산과 갱신을 별도 문제로 다룬다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">03</p>
      <h1>Floating Position</h1>
      <p class="chapter__summary">
        드롭다운과 툴팁은 단순히 띄우는 것이 아니라, 기준 요소 옆에 계속
        올바르게 붙어 있어야 한다.
      </p>
    </header>

    <section class="chapter__section">
      <h2>이 장에서 보고 싶은 것</h2>
      <ul>
        <li v-for="lesson in lessons" :key="lesson">
          {{ lesson }}
        </li>
      </ul>
    </section>

    <section class="chapter__section">
      <h2>1. Without Library</h2>
      <p class="chapter__bridge">
        getBoundingClientRect로 위치를 직접 계산하고, 열릴 때 한 번만 위치를
        맞추는 구조다.
      </p>
      <WithoutLibrary />
    </section>

    <section class="chapter__section">
      <h2>2. With Floating UI</h2>
      <p class="chapter__bridge">
        위치 계산과 갱신을 별도 문제로 보고, 포지셔닝을 라이브러리에 맡기는
        구조다.
      </p>
      <WithFloatingUI />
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

.chapter__bridge {
  margin-bottom: 16px;
  color: #4b5563;
  line-height: 1.6;
}
</style>
