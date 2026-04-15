<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import ExampleCard from "../../../../components/ExampleCard.vue";

const isOpen = ref(false);
const dropdownRef = ref(null);
const triggerRef = ref();
const points = [
  "document click 이벤트를 직접 등록하고 해제해야 한다.",
  "클릭 대상이 dropdown 내부인지 직접 검사해야 한다.",
  "기능 자체보다 등록/해제와 경계 처리 코드가 계속 따라붙는다.",
];

const handleDocumentClick = (event) => {
  if (!isOpen.value) {
    return;
  }

  const el = dropdownRef.value;

  if (triggerRef.value && event.target === triggerRef.value) {
    return;
  }

  if (!el) {
    return;
  }

  console.log(el, event.target);
  if (!el.contains(event.target)) {
    isOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentClick);
});
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Without Utility"
      title="outside click을 직접 구현하는 구조"
      summary="직접 구현 자체는 어렵지 않다. 하지만 컴포넌트마다 document 이벤트 등록, 내부 클릭 판별, cleanup 코드가 반복된다."
      :points="points"
      tone="bad"
    />

    <div class="demo">
      <button
        type="button"
        class="trigger"
        ref="triggerRef"
        @click="isOpen = !isOpen"
      >
        {{ isOpen ? "닫기" : "열기" }}
      </button>

      <div v-if="isOpen" ref="dropdownRef" class="dropdown">
        <strong>수동 구현 드롭다운</strong>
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
