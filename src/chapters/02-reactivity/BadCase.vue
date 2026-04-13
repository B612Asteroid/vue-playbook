<script setup>
import { ref, watch } from "vue";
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

const filteredProducts = ref([...products.value]);
const resultCount = ref(products.value.length);

const warningPoints = [
  "검색 조건이 바뀔 때마다 watch로 직접 결과를 다시 계산한다.",
  "계산 가능한 값(filteredProducts, resultCount)을 별도 상태로 저장한다.",
  "조건이 늘어날수록 watch와 동기화 로직이 계속 퍼진다.",
];

const applyFilters = () => {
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

  filteredProducts.value = next;
  resultCount.value = next.length;
};

watch(searchKeyword, applyFilters);
watch(selectedCategory, applyFilters);
watch(sortOrder, applyFilters);
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Bad Case"
      title="계산 가능한 값을 저장하고 watch로 계속 동기화하는 구조"
      summary="문제는 watch 자체가 아니라, 계산 가능한 상태를 저장하면서 반응성 흐름이 여러 군데로 흩어지는 점이다."
      :points="warningPoints"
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
    </div>

    <p class="summary">검색 결과 {{ resultCount }}개</p>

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
  margin-bottom: 16px;
}

.toolbar input,
.toolbar select {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}

.summary {
  margin-bottom: 16px;
  color: #4b5563;
}

.product-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.product-item {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 8px;
}
</style>
