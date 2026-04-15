<script setup>
import WithoutUtility from "./WithoutUtility.vue";
import WithVueUse from "./WithVueUse.vue";

const lessons = [
  "outside click은 단순한 이벤트 처리처럼 보이지만 cleanup과 경계 판단이 항상 따라온다.",
  "직접 구현은 가능하지만, 반복될수록 이벤트 등록/해제 코드가 늘어난다.",
  "VueUse는 이 반복 비용을 줄여서 의도를 더 직접적으로 드러낸다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">01</p>
      <h1>Click Outside</h1>
      <p class="chapter__summary">
        드롭다운이나 팝오버를 닫는 outside click 처리는 자주 필요하지만, 직접
        구현하면 이벤트 등록과 정리 코드가 계속 따라붙는다.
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
        document 이벤트를 직접 붙이고, target 포함 여부를 검사하고, 언마운트
        시점 정리까지 직접 처리하는 구조다.
      </p>
      <WithoutUtility />
    </section>

    <section class="chapter__section">
      <h2>2. With VueUse</h2>
      <p class="chapter__bridge">
        outside click 자체보다 중요한 것은 반복되는 등록/해제 비용을 줄이는
        것이다.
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
