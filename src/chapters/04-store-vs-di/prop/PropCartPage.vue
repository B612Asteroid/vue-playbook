<script setup>
import { computed, ref } from "vue";
import { initialCartItems } from "../cartItems";
import CartToolbar from "../components/CartToolbar.vue";
import PropCartSidebar from "./PropCartSidebar.vue";
import PropCartList from "./PropCartList.vue";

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
</script>

<template>
  <section>
    <CartToolbar
      :total-count="totalCount"
      @add-item="addItem"
      @clear="clearItems"
    />

    <div class="layout">
      <PropCartSidebar :total-count="totalCount" :total-price="totalPrice" />

      <PropCartList :items="items" @remove-item="removeItem" />
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 16px;
}
</style>
