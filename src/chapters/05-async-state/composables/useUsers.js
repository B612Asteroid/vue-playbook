import { ref } from "vue";
import { fetchUsers } from "../api/fakeApi";

export function useUsers() {
  const users = ref([]);
  const isLoading = ref(false);
  const error = ref("");

  const loadUsers = async ({ shouldFail = false } = {}) => {
    isLoading.value = true;
    error.value = "";

    try {
      const result = await fetchUsers({ shouldFail });
      users.value = result;
    } catch (e) {
      users.value = [];
      error.value = e.message || "알 수 없는 오류가 발생했다.";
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
