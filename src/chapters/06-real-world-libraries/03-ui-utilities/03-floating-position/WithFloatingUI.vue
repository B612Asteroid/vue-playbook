<script setup>
import { ref } from "vue";
import ExampleCard from "../../../../components/ExampleCard.vue";
import { autoUpdate, flip, offset, shift } from "@floating-ui/dom";
import { useFloating } from "@floating-ui/vue";

const isOpen = ref(false);
const reference = ref(null);
const floating = ref(null);

const points = [
  "위치 계산을 직접 하지 않고 포지셔닝 문제 자체를 라이브러리에 맡긴다.",
  "offset, shift, flip 같은 middleware로 간격과 충돌 회피를 선언적으로 조합한다.",
  "autoUpdate로 스크롤/리사이즈 시에도 기준 요소를 계속 따라가게 할 수 있다.",
];

const { floatingStyles } = useFloating(reference, floating, {
  placement: "bottom-start",
  middleware: [offset(8), flip(), shift({ padding: 8 })],
  whileElementsMounted: autoUpdate,
});
</script>

<template>
  <section class="example">
    <ExampleCard
      label="With Floating UI"
      title="위치 계산과 갱신을 라이브러리에 맡기는 구조"
      summary="중요한 것은 absolute를 쓸 줄 아는지가 아니라, 기준 요소 옆에 계속 올바르게 붙어 있게 만드는 비용을 줄이는 것이다."
      :points="points"
      tone="good"
    />

    <div class="demo-space">
      <button
        ref="reference"
        type="button"
        class="trigger"
        @click="isOpen = !isOpen"
      >
        {{ isOpen ? "닫기" : "열기" }}
      </button>

      <div v-if="isOpen" ref="floating" class="menu" :style="floatingStyles">
        <strong>Floating UI 메뉴</strong>
        <p>스크롤/리사이즈 상황에서도 기준 요소를 따라간다.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.example {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
}

.demo-space {
  position: relative;
  min-height: 240px;
  padding-top: 24px;
}

.trigger {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  cursor: pointer;
}

.menu {
  width: 240px;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: white;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

.menu p {
  margin: 8px 0 0;
  color: #4b5563;
}
</style>
