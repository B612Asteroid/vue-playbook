<script setup>
import CartSummaryPanel from "../components/CartSummaryPanel.vue";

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
  <aside>
    <CartSummaryPanel :total-count="totalCount" :total-price="totalPrice" />
  </aside>
</template>
