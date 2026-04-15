<script setup>
import { onMounted, ref } from "vue";
import ExampleCard from "../../components/ExampleCard.vue";
import { useUsers } from "./composables/useUsers";

const shouldFail = ref(false);

const { users, isLoading, error, loadUsers } = useUsers();

const points = [
  "비동기 요청 흐름이 composable로 이동해 컴포넌트 책임이 줄어든다.",
  "로딩, 에러, 결과 상태를 한 기능 단위로 묶어 재사용할 수 있다.",
  "컴포넌트는 요청 구현보다 화면 표현과 트리거에 집중할 수 있다.",
];

const handleReload = () => {
  loadUsers({
    shouldFail: shouldFail.value,
  });
};

onMounted(() => {
  handleReload();
});
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Good Case"
      title="비동기 상태를 composable로 분리한 구조"
      summary="요청 자체가 사라지는 것은 아니다. 대신 요청 흐름과 상태 관리가 composable로 이동하면서, 컴포넌트는 데이터를 보여주는 역할에 더 집중할 수 있다."
      :points="points"
      tone="good"
    />

    <div class="toolbar">
      <label class="checkbox">
        <input v-model="shouldFail" type="checkbox" />
        실패 응답으로 테스트
      </label>

      <button type="button" @click="handleReload">다시 요청</button>
    </div>

    <p v-if="isLoading" class="status">사용자 목록을 불러오는 중...</p>

    <p v-else-if="error" class="status status--error">
      {{ error }}
    </p>

    <ul v-else class="user-list">
      <li v-for="user in users" :key="user.id" class="user-item">
        <strong>{{ user.name }}</strong>
        <span>{{ user.team }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.example {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
}

.toolbar {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.checkbox {
  display: flex;
  gap: 8px;
  align-items: center;
}

button {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  cursor: pointer;
}

.status {
  margin-bottom: 16px;
  color: #475569;
}

.status--error {
  color: #b91c1c;
}

.user-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.user-item {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 8px;
}
</style>
