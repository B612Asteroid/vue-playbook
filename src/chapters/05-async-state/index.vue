<script setup>
import BadCase from "./BadCase.vue";
import GoodCase from "./GoodCase.vue";

const lessons = [
  "데이터를 가져오는 순간 상태는 단순 값이 아니라 과정이 된다.",
  "비동기 요청 흐름이 반복되기 시작하면 컴포넌트 밖으로 분리를 고려해야 한다.",
  "좋은 분리는 await를 없애는 것이 아니라, await의 책임 위치를 옮기는 것이다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">05</p>
      <h1>비동기 상태 관리</h1>
      <p class="chapter__summary">
        데이터를 가져오는 순간 상태는 단순 값이 아니라 로딩, 성공, 실패를 포함한
        과정이 된다.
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
      <h2>1. Bad Case</h2>
      <p class="chapter__bridge">
        컴포넌트가 직접 요청을 보내고, 로딩과 에러 상태까지 함께 관리하는
        구조다.
      </p>
      <BadCase />
    </section>

    <section class="chapter__section">
      <h2>2. Good Case</h2>
      <p class="chapter__bridge">
        비동기 요청 흐름을 composable로 옮기면, 컴포넌트는 화면 표현과 트리거에
        집중할 수 있다.
      </p>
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
}

.chapter__bridge {
  margin-bottom: 16px;
  color: #4b5563;
  line-height: 1.6;
}
</style>
