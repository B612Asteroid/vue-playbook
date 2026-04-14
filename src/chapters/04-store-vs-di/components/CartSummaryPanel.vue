<script setup>
defineProps({
  totalCount: {
    type: Number,
    required: true,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
});
</script>

<template>
  <section class="panel">
    <h3>요약</h3>
    <p>상품 수: {{ totalCount }}</p>
    <p>총액: {{ totalPrice.toLocaleString() }}원</p>
  </section>
</template>

<style scoped>
.panel {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}
</style>
