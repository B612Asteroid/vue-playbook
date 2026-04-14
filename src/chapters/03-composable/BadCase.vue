<script setup>
import { computed, ref, watch } from "vue";
import ExampleCard from "../../components/ExampleCard.vue";

const products = ref([
  { id: 1, name: "Vue Guide Book", category: "book", price: 32000 },
  { id: 2, name: "Frontend Sticker", category: "goods", price: 5000 },
  { id: 3, name: "TypeScript Handbook", category: "book", price: 28000 },
  { id: 4, name: "Mechanical Keyboard", category: "device", price: 129000 },
  { id: 5, name: "Vue T-Shirt", category: "goods", price: 22000 },
]);

const searchKeyword = ref("");
const selectedCategory = ref("all");
const sortOrder = ref("name-asc");

const suggestions = ref([]);
const isLoading = ref(false);

const badPoints = [
  "검색 조건, 파생 상태, 추천 검색어 비동기 흐름이 모두 컴포넌트 안에 있다.",
  "반응성 구조는 어느 정도 정리됐지만, 기능 단위 로직의 책임이 여전히 화면에 묶여 있다.",
  "컴포넌트가 렌더링보다 상태와 흐름 관리에 더 많은 관심을 가지게 된다.",
];

const filteredProducts = computed(() => {
  let next = [...products.value];

  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.toLowerCase();

    next = next.filter((product) =>
      product.name.toLowerCase().includes(keyword),
    );
  }

  if (selectedCategory.value !== "all") {
    next = next.filter(
      (product) => product.category === selectedCategory.value,
    );
  }

  if (sortOrder.value === "name-asc") {
    next.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOrder.value === "price-asc") {
    next.sort((a, b) => a.price - b.price);
  } else if (sortOrder.value === "price-desc") {
    next.sort((a, b) => b.price - a.price);
  }

  return next;
});

const resultCount = computed(() => filteredProducts.value.length);

const resetFilters = () => {
  searchKeyword.value = "";
  selectedCategory.value = "all";
  sortOrder.value = "name-asc";
  suggestions.value = [];
};

const mockSuggestions = [
  "vue router",
  "vue computed",
  "vue watch",
  "vue composable",
  "vue provide inject",
  "vue pinia",
  "vue slot",
  "vue lifecycle",
];

const mockFetchSuggestions = (keyword) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerKeyword = keyword.toLowerCase();

      resolve(
        mockSuggestions.filter((item) =>
          item.toLowerCase().includes(lowerKeyword),
        ),
      );
    }, 400);
  });
};

let debounceTimer = null;

watch(searchKeyword, (keyword) => {
  clearTimeout(debounceTimer);

  if (!keyword.trim()) {
    suggestions.value = [];
    isLoading.value = false;
    return;
  }

  debounceTimer = setTimeout(async () => {
    isLoading.value = true;
    suggestions.value = await mockFetchSuggestions(keyword);
    isLoading.value = false;
  }, 300);
});
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Bad Case"
      title="기능 단위 로직이 여전히 컴포넌트에 몰려 있는 구조"
      summary="반응성은 정리되었지만, 검색 기능 전체의 상태와 흐름이 컴포넌트 안에 남아 있어 표현 책임과 로직 책임이 다시 섞이기 시작한다."
      :points="badPoints"
      tone="bad"
    />

    <div class="toolbar">
      <input v-model="searchKeyword" type="text" placeholder="상품명 검색" />

      <select v-model="selectedCategory">
        <option value="all">전체</option>
        <option value="book">도서</option>
        <option value="goods">굿즈</option>
        <option value="device">디바이스</option>
      </select>

      <select v-model="sortOrder">
        <option value="name-asc">이름순</option>
        <option value="price-asc">가격 낮은순</option>
        <option value="price-desc">가격 높은순</option>
      </select>

      <button type="button" @click="resetFilters">초기화</button>
    </div>

    <p class="summary">검색 결과 {{ resultCount }}개</p>

    <p v-if="isLoading" class="status">추천 검색어를 불러오는 중...</p>

    <ul v-if="suggestions.length > 0" class="suggestion-list">
      <li v-for="suggestion in suggestions" :key="suggestion">
        {{ suggestion }}
      </li>
    </ul>

    <ul class="product-list">
      <li
        v-for="product in filteredProducts"
        :key="product.id"
        class="product-item"
      >
        <strong>{{ product.name }}</strong>
        <span>{{ product.category }}</span>
        <span>{{ product.price.toLocaleString() }}원</span>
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

.toolbar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.toolbar input,
.toolbar select,
.toolbar button {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}

.summary,
.status {
  margin-bottom: 16px;
  color: #4b5563;
}

.suggestion-list,
.product-list {
  list-style: none;
  margin: 0 0 16px;
  padding: 0;
}

.suggestion-list li,
.product-item {
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 8px;
}

.product-item {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
</style>
