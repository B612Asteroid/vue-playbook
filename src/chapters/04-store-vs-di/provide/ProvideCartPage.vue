<script setup>
import { computed, provide, ref } from "vue";
import { initialCartItems } from "../cartItems";
import { cartContextKey } from "./cartContext";
import ProvideCartSidebar from "./ProvideCartSidebar.vue";
import ProvideCartList from "./ProvideCartList.vue";

const items = ref([...initialCartItems]);

const totalCount = computed(() => items.value.length);
const totalPrice = computed(() => {
  return items.value.reduce((sum, item) => sum + item.price, 0);
});

let nextId = 3;

const addItem = () => {
  items.value.push({
    id: nextId,
    name: `New Item ${nextId}`,
    price: 10000 + nextId * 1000,
  });

  nextId += 1;
};

const clearItems = () => {
  items.value = [];
};

const removeItem = (id) => {
  items.value = items.value.filter((item) => item.id !== id);
};

provide(cartContextKey, {
  items,
  totalCount,
  totalPrice,
  addItem,
  clearItems,
  removeItem,
});
</script>

<template>
  <section>
    <div class="toolbar">
      <p>장바구니 수량: {{ totalCount }}</p>
      <button type="button" @click="addItem">상품 추가</button>
      <button type="button" @click="clearItems">전체 비우기</button>
    </div>

    <div class="layout">
      <ProvideCartSidebar />
      <ProvideCartList />
    </div>
  </section>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.toolbar button {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  cursor: pointer;
}

.layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 16px;
}
</style>
