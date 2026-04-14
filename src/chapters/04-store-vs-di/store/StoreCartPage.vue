<script setup>
import { useCartStore } from "./useCartStore";
import StoreCartList from "./StoreCartList.vue";

const cartStore = useCartStore();
</script>

<template>
  <section>
    <div class="toolbar">
      <p>장바구니 수량: {{ cartStore.totalCount }}</p>
      <button type="button" @click="cartStore.addItem">상품 추가</button>
      <button type="button" @click="cartStore.clearItems">전체 비우기</button>
    </div>

    <div class="layout">
      <aside class="panel">
        <h3>요약</h3>
        <p>상품 수: {{ cartStore.totalCount }}</p>
        <p>총액: {{ cartStore.totalPrice.toLocaleString() }}원</p>
      </aside>

      <StoreCartList />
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

.panel {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}
</style>
