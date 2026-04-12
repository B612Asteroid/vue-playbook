<script setup>
import { computed, ref } from "vue";

const searchKeyword = ref("");
const statusFilter = ref("all");
const selectedMemberId = ref(null);

const members = ref([
  {
    id: 1,
    name: "Anna",
    team: "Frontend",
    status: "active",
    role: "Developer",
  },
  {
    id: 2,
    name: "Brian",
    team: "Backend",
    status: "inactive",
    role: "Developer",
  },
  {
    id: 3,
    name: "Chris",
    team: "Platform",
    status: "active",
    role: "Architect",
  },
  {
    id: 4,
    name: "Daisy",
    team: "Frontend",
    status: "active",
    role: "Designer",
  },
]);

const filteredMembers = computed(() => {
  return members.value.filter((member) => {
    const matchesKeyword =
      member.name.toLowerCase().includes(searchKeyword.value.toLowerCase()) ||
      member.team.toLowerCase().includes(searchKeyword.value.toLowerCase());

    const matchesStatus =
      statusFilter.value === "all" || member.status === statusFilter.value;

    return matchesKeyword && matchesStatus;
  });
});

const selectedMember = computed(() => {
  return (
    members.value.find((member) => member.id === selectedMemberId.value) ?? null
  );
});

const activeCount = computed(() => {
  return members.value.filter((member) => member.status === "active").length;
});

const inactiveCount = computed(() => {
  return members.value.filter((member) => member.status === "inactive").length;
});

const selectMember = (memberId) => {
  selectedMemberId.value = memberId;
};
</script>

<template>
  <section class="example">
    <header class="example__header">
      <h2>Bad Case</h2>
      <p>검색, 필터, 목록, 선택, 상세 표시를 모두 한 컴포넌트에서 처리한다.</p>
    </header>

    <div class="toolbar">
      <input
        v-model="searchKeyword"
        type="text"
        placeholder="이름 또는 팀 검색"
      />

      <select v-model="statusFilter">
        <option value="all">전체</option>
        <option value="active">활성</option>
        <option value="inactive">비활성</option>
      </select>
    </div>

    <div class="summary">
      <span>전체 {{ members.length }}명</span>
      <span>활성 {{ activeCount }}명</span>
      <span>비활성 {{ inactiveCount }}명</span>
    </div>

    <div class="layout">
      <div class="panel">
        <h3>멤버 목록</h3>
        <ul class="member-list">
          <li
            v-for="member in filteredMembers"
            :key="member.id"
            class="member-item"
            :class="{ 'member-item--selected': member.id === selectedMemberId }"
            @click="selectMember(member.id)"
          >
            <strong>{{ member.name }}</strong>
            <span>{{ member.team }}</span>
            <span>{{ member.status }}</span>
          </li>
        </ul>
      </div>

      <div class="panel">
        <h3>상세 정보</h3>

        <div v-if="selectedMember" class="detail-card">
          <p><strong>이름:</strong> {{ selectedMember.name }}</p>
          <p><strong>팀:</strong> {{ selectedMember.team }}</p>
          <p><strong>역할:</strong> {{ selectedMember.role }}</p>
          <p><strong>상태:</strong> {{ selectedMember.status }}</p>
        </div>

        <p v-else class="empty-text">멤버를 선택해라.</p>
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

.example__header {
  margin-bottom: 20px;
}

.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.toolbar input,
.toolbar select {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}

.summary {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  font-size: 14px;
  color: #4b5563;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.panel {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 16px;
}

.member-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.member-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 8px;
}

.member-item--selected {
  border-color: #3b82f6;
  background: #eff6ff;
}

.detail-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.empty-text {
  color: #6b7280;
}
</style>
