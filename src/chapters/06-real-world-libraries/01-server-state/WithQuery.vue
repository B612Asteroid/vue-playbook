<script setup>
import { useQuery } from "@tanstack/vue-query";
import { fetchUsers } from "./api/userApi";

const { data, isLoading, refetch } = useQuery({
  queryKey: ["users"],
  queryFn: fetchUsers,
});
</script>

<template>
  <section>
    <button @click="refetch">다시 요청</button>

    <p v-if="isLoading">로딩 중...</p>

    <ul>
      <li v-for="user in data ?? []" :key="user.id">
        {{ user.name }}
      </li>
    </ul>
  </section>
</template>
