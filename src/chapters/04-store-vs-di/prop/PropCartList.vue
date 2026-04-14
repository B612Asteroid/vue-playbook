<script setup>
import CartListPanel from "../components/CartListPanel.vue";

defineProps({
  items: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["remove-item"]);
</script>

<template>
  <section>
    <CartListPanel :items="items" @remove-item="emit('remove-item', $event)" />
  </section>
</template>
