<script setup>
import { ref } from "vue";
import { useDebounceFn } from "@vueuse/core";
import ExampleCard from "../../../../components/ExampleCard.vue";

const keyword = ref("");
const result = ref("");

const points = [
  "debounce의 의도만 남기고 타이머 제어를 유틸로 위임한다.",
  "반복되는 setTimeout / clearTimeout 코드를 직접 쓰지 않아도 된다.",
  "코드가 짧아지는 것보다 실행 타이밍 제어가 더 명확해지는 것이 중요하다.",
];

const runSearch = useDebounceFn((value) => {
  result.value = `검색 실행: ${value}`;
}, 500);

const handleInput = (event) => {
  const nextValue = event.target.value;
  keyword.value = nextValue;
  runSearch(nextValue);
};
</script>

<template>
  <section class="example">
    <ExampleCard
      label="With VueUse"
      title="debounce를 유틸리티로 위임한 구조"
      summary="debounce는 함수 실행 시점을 조절하는 문제다. 이 문제를 유틸에 맡기면 입력 처리 의도에 더 집중할 수 있다."
      :points="points"
      tone="good"
    />

    <div class="demo">
      <input
        :value="keyword"
        type="text"
        placeholder="검색어를 입력해라"
        @input="handleInput"
      />

      <p class="status">
        {{ result || "아직 검색이 실행되지 않았다." }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.example {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
}

.demo input {
  width: 100%;
  max-width: 360px;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}

.status {
  margin-top: 16px;
  color: #475569;
}
</style>
