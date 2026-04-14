<script setup>
import ExampleCard from "../../components/ExampleCard.vue";
import PropCartPage from "./prop/PropCartPage.vue";

const points = [
  "상태는 부모가 소유하고, 자식은 필요한 값만 props로 받는다.",
  "이벤트는 emit으로 다시 부모에게 전달되어 데이터 흐름이 눈에 보인다.",
  "구조가 얕고 관계가 명확할 때는 props가 가장 직접적이고 읽기 쉽다.",
];
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Props Version"
      title="얕은 공유에서는 가장 명시적인 구조"
      summary="부모가 상태를 가지고 자식에게 props로 내려주는 방식은 가장 기본적이지만, 동시에 가장 읽기 쉬운 데이터 흐름을 만든다."
      :points="points"
      tone="neutral"
    />

    <PropCartPage />
  </section>
</template>

<style scoped>
.example {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
}
</style>
