import { ref, computed } from "vue";
import { cartItems } from "../cartItems.js";

export function useCartStore() {
  const items = ref([...cartItems]);

  function addItem(product) {
    items.value.push(product);
  }

  function removeItem(productId) {
    items.value = items.value.filter((item) => item.id !== productId);
  }

  const totalPrice = computed(() =>
    items.value.reduce((total, item) => total + (item.price || 0), 0)
  );

  return {
    items,
    addItem,
    removeItem,
    totalPrice,
  };
}
