<script setup>
import { inject } from "vue";
import { cartContextKey } from "./cartContext";

const cart = inject(cartContextKey);

if (!cart) {
  throw new Error("cartContext not provided");
}

// provide된 값은 ref/computed가 "그대로" 전달된다.
// 하지만 Vue 템플릿의 자동 언래핑은 setup의 top-level 바인딩 기준으로 동작한다.
//
// 즉, cart.items처럼 객체 안에 들어있는 ref는
// 항상 자동으로 값으로 풀린다고 보장할 수 없다.
//
// 그래서 아래처럼 script에서 꺼내서 사용하면,
// 템플릿에서 일관된 방식으로 반응형 값을 다룰 수 있다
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
