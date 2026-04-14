<script setup>
defineProps({
  totalCount: {
    type: Number,
    required: true,
  },
});

const emit = defineEmits(["add-item", "clear"]);
</script>

<template>
  <div class="toolbar">
    <p>장바구니 수량: {{ totalCount }}</p>
    <button type="button" @click="emit('add-item')">상품 추가</button>
    <button type="button" @click="emit('clear')">전체 비우기</button>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

button {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  cursor: pointer;
}
</style>
