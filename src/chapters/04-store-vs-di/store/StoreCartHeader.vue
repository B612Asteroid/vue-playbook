<script setup>
import { useCartStore } from "./useCartStore";

const cartStore = useCartStore();
</script>

<template>
  <div class="header-box">
    전역 헤더 장바구니 수량: {{ cartStore.totalCount }}
  </div>
</template>

<style scoped>
.header-box {
  margin-bottom: 16px;
  padding: 12px 16px;
  border-radius: 10px;
  background: #f8fafc;
  font-weight: 600;
}
</style>
