<script setup>
defineProps({
  searchKeyword: {
    type: String,
    required: true,
  },
  statusFilter: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["update:searchKeyword", "update:statusFilter"]);
</script>

<template>
  <section class="panel">
    <h3>필터</h3>

    <div class="toolbar">
      <input
        :value="searchKeyword"
        type="text"
        placeholder="이름 또는 팀 검색"
        @input="emit('update:searchKeyword', $event.target.value)"
      />

      <select
        :value="statusFilter"
        @change="emit('update:statusFilter', $event.target.value)"
      >
        <option value="all">전체</option>
        <option value="active">활성</option>
        <option value="inactive">비활성</option>
      </select>
    </div>
  </section>
</template>

<style scoped>
.panel {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 16px;
}

.toolbar {
  display: flex;
  gap: 12px;
}

.toolbar input,
.toolbar select {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}
</style>
