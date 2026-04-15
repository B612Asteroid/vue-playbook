<script setup>
import WithoutUtility from "./WithoutUtility.vue";
import WithVueUse from "./WithVueUse.vue";

const lessons = [
  "debounce 자체는 어렵지 않지만 setTimeout과 clearTimeout이 계속 반복된다.",
  "입력 타이밍 제어가 늘어날수록 컴포넌트 안에 타이머 관리 코드가 퍼진다.",
  "VueUse는 debounce의 의도를 더 직접적으로 드러내게 해준다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">02</p>
      <h1>Debounce</h1>
      <p class="chapter__summary">
        검색 입력이나 resize 같은 반복 이벤트는 직접 처리할 수 있지만, 타이머
        제어가 계속 쌓이면 구조보다 구현 세부사항이 더 눈에 띄게 된다.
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
      <h2>1. Without Utility</h2>
      <p class="chapter__bridge">
        setTimeout과 clearTimeout으로 debounce를 직접 구현하는 구조다.
      </p>
      <WithoutUtility />
    </section>

    <section class="chapter__section">
      <h2>2. With VueUse</h2>
      <p class="chapter__bridge">
        debounce의 핵심은 타이머 자체가 아니라, 입력 변화에 반응하는 실행
        타이밍을 제어하는 것이다.
      </p>
      <WithVueUse />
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
