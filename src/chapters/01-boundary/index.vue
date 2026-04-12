<script setup>
import BadCase from "./BadCase.vue";
import GoodCase from "./GoodCase.vue";

const lessons = [
  "분리는 템플릿 길이 기준이 아니라 요소의 책임, 하나의 작은 기능 기준으로 한다.",
  "상위 컴포넌트는 전체 흐름과 상태를 관리하고, 하위 컴포넌트는 표현 책임을 가진다.",
  "재사용 가능성보다 현재 변경 비용 감소가 더 중요한 분리 기준이다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">01</p>
      <h1>컴포넌트의 책임과 분리 기준</h1>
      <p class="chapter__summary">
        컴포넌트는 화면 조각이 아니라 책임의 경계다.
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
      <h2>비교 예제</h2>
      <p class="chapter__bridge">
        아래 예제는 같은 화면 요구사항을 서로 다른 책임 구조로 구현한 것이다.
        핵심은 코드 길이가 아니라, 어떤 책임이 어디에 놓였는가이다.
      </p>
    </section>

    <section class="chapter__section">
      <BadCase />
    </section>

    <section class="chapter__section">
      <GoodCase />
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
  list-style: none;
}

.chapter__bridge {
  margin-bottom: 16px;
  color: #4b5563;
  line-height: 1.6;
}
</style>
