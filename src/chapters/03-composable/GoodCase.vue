<script setup>
import { ref } from "vue";
import ExampleCard from "../../components/ExampleCard.vue";
import { useProductSearch } from "./composables/useProductSearch";

const products = ref([
  { id: 1, name: "Vue Guide Book", category: "book", price: 32000 },
  { id: 2, name: "Frontend Sticker", category: "goods", price: 5000 },
  { id: 3, name: "TypeScript Handbook", category: "book", price: 28000 },
  { id: 4, name: "Mechanical Keyboard", category: "device", price: 129000 },
  { id: 5, name: "Vue T-Shirt", category: "goods", price: 22000 },
]);

const goodPoints = [
  "검색 기능의 상태와 흐름이 composable 안에서 하나의 기능 단위로 묶였다.",
  "컴포넌트는 입력과 렌더링, 이벤트 바인딩 같은 조립 역할에 집중한다.",
  "서비스성 로직이 포함되더라도 Vue 반응성과 상태 흐름의 경계 안에 유지된다.",
];

const {
  searchKeyword,
  selectedCategory,
  sortOrder,
  suggestions,
  isLoading,
  filteredProducts,
  resultCount,
  resetFilters,
} = useProductSearch(products);
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Good Case"
      title="기능 단위의 상태와 흐름을 composable로 분리한 구조"
      summary="검색 기능 전체를 composable로 이동하면, 컴포넌트는 더 이상 기능 내부를 관리하지 않고 상태를 조립해 보여주는 역할에 집중할 수 있다."
      :points="goodPoints"
      tone="good"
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
