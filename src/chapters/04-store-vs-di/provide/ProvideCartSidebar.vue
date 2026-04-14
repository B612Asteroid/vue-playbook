<script setup>
import { inject } from "vue";
import { cartContextKey } from "./cartContext";

const cart = inject(cartContextKey);

if (!cart) {
  throw new Error("cartContext not provided");
}
</script>

<template>
  <aside class="panel">
    <h3>요약</h3>
    <p>상품 수: {{ cart.totalCount }}</p>
    <p>총액: {{ cart.totalPrice.toLocaleString() }}원</p>
  </aside>
</template>

<style scoped>
.panel {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}
</style>
