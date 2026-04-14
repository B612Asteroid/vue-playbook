<script setup>
import BadCase from "./BadCase.vue";
import GoodCase from "./GoodCase.vue";

const lessons = [
  "composable은 단순 재사용 함수가 아니라 기능 단위의 상태와 흐름 모듈이다.",
  "서비스성 로직이 들어갈 수는 있지만, Vue 반응성과 상태 흐름의 경계를 유지해야 한다.",
  "composable로 분리한 뒤 컴포넌트가 더 단순해졌는지가 핵심 판단 기준이다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">03</p>
      <h1>composable의 역할과 경계</h1>
      <p class="chapter__summary">
        composable은 로직을 밖으로 빼는 함수가 아니라, 기능 단위의 상태와 흐름을
        담는 경계다.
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
        아래 예제는 같은 상품 검색 기능을 두 가지 방식으로 구현한 것이다. 핵심은
        composable을 썼는가가 아니라, 기능 단위의 상태와 흐름이 어디에
        놓였는가이다.
      </p>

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
}

.chapter__bridge {
  margin-bottom: 16px;
  color: #4b5563;
  line-height: 1.6;
}
</style>
