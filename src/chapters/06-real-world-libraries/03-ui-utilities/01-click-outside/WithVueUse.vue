<script setup>
import { ref } from "vue";
import { onClickOutside } from "@vueuse/core";
import ExampleCard from "../../../../components/ExampleCard.vue";

const isOpen = ref(false);
const dropdownRef = ref(null);

const points = [
  "outside click 감지 의도만 남기고 document 이벤트 관리는 유틸에 맡긴다.",
  "등록/해제와 내부 클릭 판별 같은 반복 코드를 직접 쓰지 않아도 된다.",
  "코드가 짧아진 것보다 상호작용 의도가 더 직접적으로 드러나는 것이 중요하다.",
];

onClickOutside(dropdownRef, () => {
  if (!isOpen.value) {
    return;
  }

  isOpen.value = false;
});
</script>

<template>
  <section class="example">
    <ExampleCard
      label="With VueUse"
      title="outside click을 유틸리티로 위임한 구조"
      summary="중요한 건 document 이벤트를 다루는 기술이 아니라, 이 컴포넌트가 outside click으로 닫혀야 한다는 의도를 더 직접적으로 표현하는 것이다."
      :points="points"
      tone="good"
    />

    <div class="demo">
      <button type="button" class="trigger" @click="isOpen = !isOpen">
        {{ isOpen ? "닫기" : "열기" }}
      </button>

      <div v-if="isOpen" ref="dropdownRef" class="dropdown">
        <strong>VueUse 드롭다운</strong>
        <p>바깥을 클릭하면 닫힌다.</p>
        <button type="button" class="inner-button">내부 버튼</button>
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

.demo {
  position: relative;
  min-height: 180px;
}

.trigger,
.inner-button {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  cursor: pointer;
}

.dropdown {
  position: absolute;
  top: 48px;
  left: 0;
  width: 240px;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: white;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

.dropdown p {
  margin: 8px 0 12px;
  color: #4b5563;
}
</style>
