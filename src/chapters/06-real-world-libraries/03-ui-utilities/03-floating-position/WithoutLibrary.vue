<script setup>
import { nextTick, ref } from "vue";
import ExampleCard from "../../../../components/ExampleCard.vue";

const isOpen = ref(false);
const triggerRef = ref(null);
const menuStyle = ref({
  position: "absolute",
  top: "0px",
  left: "0px",
});

const points = [
  "열릴 때 한 번 위치를 계산하는 정도는 직접 구현할 수 있다.",
  "하지만 스크롤, 리사이즈, 충돌 회피 같은 요구가 붙는 순간 직접 관리 비용이 커진다.",
  "위치 계산 코드가 UI 로직과 섞이기 시작한다.",
];

const openMenu = async () => {
  isOpen.value = !isOpen.value;

  if (!isOpen.value) {
    return;
  }

  await nextTick();

  const rect = triggerRef.value?.getBoundingClientRect();

  if (!rect) {
    return;
  }

  menuStyle.value = {
    position: "absolute",
    top: `${rect.bottom + triggerRef.value.scrollY + 8}px`,
    left: `${rect.left + triggerRef.value.scrollX}px`,
  };
};
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Without Library"
      title="위치를 직접 계산해서 붙이는 구조"
      summary="처음에는 간단해 보이지만, floating element를 계속 기준 요소 옆에 유지하는 순간부터 포지셔닝 자체가 별도 문제가 된다."
      :points="points"
      tone="bad"
    />

    <div class="demo-space">
      <button ref="triggerRef" type="button" class="trigger" @click="openMenu">
        {{ isOpen ? "닫기" : "열기" }}
      </button>

      <div v-if="isOpen" class="menu" :style="menuStyle">
        <strong>수동 배치 메뉴</strong>
        <p>열릴 때 한 번 위치를 계산한다.</p>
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
