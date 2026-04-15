import { ref } from "vue";
import { fetchUsers } from "../api/userApi";

export function useUsers() {
  const users = ref([]);
  const isLoading = ref(false);
  const error = ref("");

  const loadUsers = async () => {
    isLoading.value = true;
    error.value = "";

    try {
      users.value = await fetchUsers();
    } catch (e) {
      error.value = "요청 실패";
    } finally {
      isLoading.value = false;
    }
  };

  return {
    users,
    isLoading,
    error,
    loadUsers,
  };
}
