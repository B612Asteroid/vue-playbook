<script setup>
import { computed, ref } from "vue";
import MemberFilterPanel from "./good/MemberFilterPanel.vue";
import MemberListPanel from "./good/MemberListPanel.vue";
import MemberDetailPanel from "./good/MemberDetailPanel.vue";
import ExampleCard from "../../components/ExampleCard.vue";

const goodPoints = [
  "상위 컴포넌트가 상태와 흐름을 관리한다.",
  "하위 컴포넌트는 입력과 출력이 명확한 표현 단위로 나뉘어 있다.",
  "파일이 늘어난 것이 아니라 책임의 경계가 드러난 것이다.",
];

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

const summary = computed(() => {
  return {
    total: members.value.length,
    active: members.value.filter((member) => member.status === "active").length,
    inactive: members.value.filter((member) => member.status === "inactive")
      .length,
  };
});

const handleSelectMember = (memberId) => {
  selectedMemberId.value = memberId;
};
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Good Case"
      title="상태와 표현의 책임 경계가 드러난 구조"
      summary="좋은 분리는 재사용을 위한 쪼개기가 아니라, 현재 변경 비용을 줄이고 각 단위의 역할을 명확히 하는 분리다."
      :points="goodPoints"
      tone="good"
    />

    <MemberFilterPanel
      :search-keyword="searchKeyword"
      :status-filter="statusFilter"
      @update:search-keyword="searchKeyword = $event"
      @update:status-filter="statusFilter = $event"
    />

    <div class="summary">
      <span>전체 {{ summary.total }}명</span>
      <span>활성 {{ summary.active }}명</span>
      <span>비활성 {{ summary.inactive }}명</span>
    </div>

    <div class="layout">
      <MemberListPanel
        :members="filteredMembers"
        :selected-member-id="selectedMemberId"
        @select="handleSelectMember"
      />

      <MemberDetailPanel :member="selectedMember" />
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

.summary {
  display: flex;
  gap: 12px;
  margin: 16px 0 20px;
  font-size: 14px;
  color: #4b5563;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
</style>
