import { computed, ref } from "vue";
import { defineStore } from "pinia";
import { initialCartItems } from "../cartItems";

export const useCartStore = defineStore("cart", () => {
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

  return {
    items,
    totalCount,
    totalPrice,
    addItem,
    clearItems,
    removeItem,
  };
});
