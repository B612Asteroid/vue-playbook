<script setup>
import { ref } from "vue";
import ExampleCard from "../../../../components/ExampleCard.vue";

const keyword = ref("");
const result = ref("");
const timerId = ref(null);

const points = [
  "타이머를 직접 만들고 이전 타이머를 직접 정리해야 한다.",
  "로직보다 setTimeout / clearTimeout 관리 코드가 먼저 보이기 시작한다.",
  "같은 패턴이 검색창, resize, scroll 등 여러 곳에 반복될 수 있다.",
];

const handleInput = (event) => {
  const nextValue = event.target.value;
  keyword.value = nextValue;

  if (timerId.value) {
    clearTimeout(timerId.value);
  }

  timerId.value = window.setTimeout(() => {
    result.value = `검색 실행: ${nextValue}`;
  }, 500);
};
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Without Utility"
      title="debounce를 직접 구현하는 구조"
      summary="직접 구현은 가능하지만, 입력 처리보다 타이머를 시작하고 정리하는 반복 코드가 더 눈에 띄게 된다."
      :points="points"
      tone="bad"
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
