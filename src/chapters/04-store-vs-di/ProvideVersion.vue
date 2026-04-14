<script setup>
import ExampleCard from "../../components/ExampleCard.vue";
import ProvideCartPage from "./provide/ProvideCartPage.vue";

const points = [
  "같은 컴포넌트 트리 안에서만 쓰는 상태를 provide / inject로 공유한다.",
  "중간 컴포넌트가 불필요한 props 전달자 역할을 하지 않는다.",
  "실제 사용하는 하위 컴포넌트가 필요한 상태를 직접 inject 한다.",
];
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Provide Version"
      title="같은 트리 내부 공유를 구조적으로 처리하는 방식"
      summary="이 상태는 특정 화면 트리 안에서만 의미가 있다. 이럴 때 provide / inject는 전역화 없이도 하위 컴포넌트가 필요한 상태를 직접 가져가게 만든다."
      :points="points"
      tone="neutral"
    />

    <ProvideCartPage />
  </section>
</template>

<style scoped>
.example {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
}
</style>
