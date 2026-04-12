<script setup>
defineProps({
  member: {
    type: Object,
    default: null,
  },
});
</script>

<template>
  <section class="panel">
    <h3>상세 정보</h3>

    <div v-if="member" class="detail-card">
      <p><strong>이름:</strong> {{ member.name }}</p>
      <p><strong>팀:</strong> {{ member.team }}</p>
      <p><strong>역할:</strong> {{ member.role }}</p>
      <p><strong>상태:</strong> {{ member.status }}</p>
    </div>

    <p v-else class="empty-text">멤버를 선택해라.</p>
  </section>
</template>

<style scoped>
.panel {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 16px;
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
