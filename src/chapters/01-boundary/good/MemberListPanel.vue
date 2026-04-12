<script setup>
defineProps({
  members: {
    type: Array,
    required: true,
  },
  selectedMemberId: {
    type: Number,
    default: null,
  },
});

const emit = defineEmits(["select"]);
</script>

<template>
  <section class="panel">
    <h3>멤버 목록</h3>

    <ul class="member-list">
      <li
        v-for="member in members"
        :key="member.id"
        class="member-item"
        :class="{ 'member-item--selected': member.id === selectedMemberId }"
        @click="emit('select', member.id)"
      >
        <strong>{{ member.name }}</strong>
        <span>{{ member.team }}</span>
        <span>{{ member.status }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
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
</style>
