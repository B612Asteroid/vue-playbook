<script setup>
import { inject } from "vue";
import { cartContextKey } from "./cartContext";

const cart = inject(cartContextKey);

if (!cart) {
  throw new Error("cartContext not provided");
}

const items = cart.items;
const removeItem = cart.removeItem;
</script>

<template>
  <section class="panel">
    <h3>상품 목록</h3>

    <ul class="list">
      <li v-for="item in items" :key="item.id" class="item">
        <span>{{ item.name }}</span>
        <span>{{ item.price.toLocaleString() }}원</span>
        <button type="button" @click="removeItem(item.id)">삭제</button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.panel {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}

.list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f1f5f9;
}

.item:last-child {
  border-bottom: none;
}

button {
  padding: 6px 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  cursor: pointer;
}
</style>
