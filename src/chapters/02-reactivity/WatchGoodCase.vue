<script setup>
import { ref, watch } from "vue";
import ExampleCard from "../../components/ExampleCard.vue";

const searchKeyword = ref("");
const suggestions = ref([]);
const isLoading = ref(false);
const lastRequestedKeyword = ref("");

const goodPoints = [
  "watch는 계산 가능한 값을 만들기 위해서가 아니라 외부 동작을 연결하기 위해 사용한다.",
  "입력값 변화에 따라 추천 검색어를 가져오는 것은 파생 상태 계산이 아니라 비동기 부작용이다.",
  "debounce를 함께 두면 입력 변화와 요청 타이밍을 분리할 수 있다.",
];

const mockFetchSuggestions = (keyword) => {
  const allSuggestions = [
    "vue router",
    "vue computed",
    "vue watch",
    "vue composable",
    "vue provide inject",
    "vue pinia",
    "vue suspense",
    "vue lifecycle",
    "vue slot",
    "vue transition",
  ];

  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerKeyword = keyword.toLowerCase();

      const result = allSuggestions.filter((item) =>
        item.toLowerCase().includes(lowerKeyword),
      );

      resolve(result);
    }, 500);
  });
};

let debounceTimer = null;

watch(searchKeyword, (keyword) => {
  clearTimeout(debounceTimer);

  if (!keyword.trim()) {
    suggestions.value = [];
    isLoading.value = false;
    lastRequestedKeyword.value = "";
    return;
  }

  debounceTimer = setTimeout(async () => {
    isLoading.value = true;
    lastRequestedKeyword.value = keyword;

    const result = await mockFetchSuggestions(keyword);

    suggestions.value = result;
    isLoading.value = false;
  }, 300);
});
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Watch Good Case"
      title="watch를 외부 동작과 비동기 흐름 연결에 사용하는 구조"
      summary="이 예제에서 watch는 값을 계산하지 않는다. 대신 입력 변화에 따라 추천 검색어 요청이라는 부작용을 연결한다."
      :points="goodPoints"
      tone="good"
    />

    <div class="search-box">
      <input
        v-model="searchKeyword"
        type="text"
        placeholder="Vue 관련 키워드를 입력해라"
      />
    </div>

    <p class="status" v-if="isLoading">
      '{{ lastRequestedKeyword }}'에 대한 추천 검색어를 불러오는 중...
    </p>

    <p class="status" v-else-if="searchKeyword && suggestions.length === 0">
      추천 검색어가 없다.
    </p>

    <ul v-if="suggestions.length > 0" class="suggestion-list">
      <li
        v-for="suggestion in suggestions"
        :key="suggestion"
        class="suggestion-item"
      >
        {{ suggestion }}
      </li>
    </ul>
  </section>
</template>

<style scoped>
.example {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
}

.search-box {
  margin-bottom: 16px;
}

.search-box input {
  width: 100%;
  max-width: 360px;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}

.status {
  margin-bottom: 16px;
  color: #4b5563;
}

.suggestion-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.suggestion-item {
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 8px;
}
</style>
