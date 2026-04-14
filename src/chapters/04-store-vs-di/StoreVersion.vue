<script setup>
import ExampleCard from "../../components/ExampleCard.vue";
import StoreCartHeader from "./store/StoreCartHeader.vue";
import StoreCartPage from "./store/StoreCartPage.vue";

const points = [
  "여러 위치에서 동시에 같은 상태를 읽고 수정할 수 있다.",
  "부모-자식 관계와 무관하게 동일한 store에 접근할 수 있다.",
  "편리하지만, 실제 전역 공유가 필요한 상태에만 써야 한다.",
];
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Store Version"
      title="여러 위치에서 공통 접근해야 할 때 자연스러운 구조"
      summary="헤더와 페이지 본문처럼 서로 떨어진 위치에서 같은 상태를 봐야 한다면 store가 의미를 가진다. 다만 이 편리함 때문에 모든 상태를 전역화하면 구조가 흐려진다."
      :points="points"
      tone="neutral"
    />

    <StoreCartHeader />
    <StoreCartPage />
  </section>
</template>

<style scoped>
.example {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
}
</style>
