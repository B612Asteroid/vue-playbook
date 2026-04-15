<script setup>
import WithoutQuery from "./WithoutQuery.vue";
import WithQuery from "./WithQuery.vue";

const points = [
  "비동기 상태 관리가 복잡해지는 순간을 관찰한다.",
  "같은 요청을 여러 번 호출할 때 생기는 문제를 확인한다.",
  "이 문제를 라이브러리가 어떻게 해결하는지 비교한다.",
];
</script>

<template>
  <section>
    <h1>서버 상태 관리</h1>

    <p>
      05장에서 만든 composable 기반 비동기 구조는 충분히 유효하다. 하지만 요청이
      반복되고, 캐싱과 재요청이 필요해지는 순간 직접 관리해야 할 상태가 급격히
      늘어난다.
    </p>

    <ul>
      <li v-for="p in points" :key="p">{{ p }}</li>
    </ul>

    <h2>Without Query</h2>
    <WithoutQuery />

    <h2>With Query</h2>
    <WithQuery />
  </section>
</template>
