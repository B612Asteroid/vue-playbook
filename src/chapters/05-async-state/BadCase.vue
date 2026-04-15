<script setup>
import { onMounted, ref } from "vue";
import ExampleCard from "../../components/ExampleCard.vue";
import { fetchUsers } from "./api/fakeApi";

const users = ref([]);
const isLoading = ref(false);
const error = ref("");
const shouldFail = ref(false);

const points = [
  "컴포넌트가 직접 비동기 요청과 로딩/에러 상태를 관리한다.",
  "UI와 데이터 요청 책임이 한 파일에 섞여 있다.",
  "같은 요청 흐름이 다른 화면에서 필요하면 다시 복붙될 가능성이 높다.",
];

const loadUsers = async () => {
  isLoading.value = true;
  error.value = "";

  try {
    const result = await fetchUsers({
      shouldFail: shouldFail.value,
    });

    users.value = result;
  } catch (e) {
    users.value = [];
    error.value = e.message || "알 수 없는 오류가 발생했다.";
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadUsers();
});
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Bad Case"
      title="컴포넌트가 비동기 흐름을 직접 떠안는 구조"
      summary="await 자체가 문제는 아니다. 문제는 요청, 로딩, 실패 처리까지 모두 UI 컴포넌트 안에 붙어 있다는 점이다."
      :points="points"
      tone="bad"
    />

    <div class="toolbar">
      <label class="checkbox">
        <input v-model="shouldFail" type="checkbox" />
        실패 응답으로 테스트
      </label>

      <button type="button" @click="loadUsers">다시 요청</button>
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
