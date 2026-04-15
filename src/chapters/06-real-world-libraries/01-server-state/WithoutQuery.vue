<script setup>
import { onMounted } from "vue";
import { useUsers } from "./composables/useUsers";

const { users, isLoading, loadUsers } = useUsers();

onMounted(loadUsers);
</script>

<template>
  <section>
    <button @click="loadUsers">다시 요청</button>

    <p v-if="isLoading">로딩 중...</p>

    <ul>
      <li v-for="user in users" :key="user.id">
        {{ user.name }}
      </li>
    </ul>
  </section>
</template>
