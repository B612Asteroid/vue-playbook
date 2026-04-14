<script setup>
import { inject } from "vue";
import { cartContextKey } from "./cartContext";

const cart = inject(cartContextKey);

if (!cart) {
  throw new Error("cartContext not provided");
}

// inject로 받은 객체 안에는 ref/computed가 그대로 들어있다.
// 템플릿은 top-level ref만 자동 언래핑하기 때문에,
// cart.items 같은 "중첩 ref"는 그대로 사용하면 예상과 다르게 동작할 수 있다.
// 그래서 script에서 꺼내서 top-level로 올려 사용하는 것이 안전하다.
const totalCount = cart.totalCount;
const totalPrice = cart.totalPrice;
</script>

<template>
  <aside class="panel">
    <h3>요약</h3>
    <p>상품 수: {{ totalCount }}</p>
    <p>총액: {{ totalPrice.toLocaleString() }}원</p>
  </aside>
</template>

<style scoped>
.panel {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}
</style>
