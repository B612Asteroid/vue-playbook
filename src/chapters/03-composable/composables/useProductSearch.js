import { computed, ref, watch } from "vue";

const mockSuggestions = [
  "vue router",
  "vue computed",
  "vue watch",
  "vue composable",
  "vue provide inject",
  "vue pinia",
  "vue slot",
  "vue lifecycle",
];

const mockFetchSuggestions = (keyword) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerKeyword = keyword.toLowerCase();

      resolve(
        mockSuggestions.filter((item) =>
          item.toLowerCase().includes(lowerKeyword),
        ),
      );
    }, 400);
  });
};

export function useProductSearch(products) {
  const searchKeyword = ref("");
  const selectedCategory = ref("all");
  const sortOrder = ref("name-asc");

  const suggestions = ref([]);
  const isLoading = ref(false);

  const filteredProducts = computed(() => {
    let next = [...products.value];

    if (searchKeyword.value.trim()) {
      const keyword = searchKeyword.value.toLowerCase();

      next = next.filter((product) =>
        product.name.toLowerCase().includes(keyword),
      );
    }

    if (selectedCategory.value !== "all") {
      next = next.filter(
        (product) => product.category === selectedCategory.value,
      );
    }

    if (sortOrder.value === "name-asc") {
      next.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder.value === "price-asc") {
      next.sort((a, b) => a.price - b.price);
    } else if (sortOrder.value === "price-desc") {
      next.sort((a, b) => b.price - a.price);
    }

    return next;
  });

  const resultCount = computed(() => filteredProducts.value.length);

  const resetFilters = () => {
    searchKeyword.value = "";
    selectedCategory.value = "all";
    sortOrder.value = "name-asc";
    suggestions.value = [];
  };

  let debounceTimer = null;

  watch(searchKeyword, (keyword) => {
    clearTimeout(debounceTimer);

    if (!keyword.trim()) {
      suggestions.value = [];
      isLoading.value = false;
      return;
    }

    debounceTimer = setTimeout(async () => {
      isLoading.value = true;
      suggestions.value = await mockFetchSuggestions(keyword);
      isLoading.value = false;
    }, 300);
  });

  return {
    searchKeyword,
    selectedCategory,
    sortOrder,
    suggestions,
    isLoading,
    filteredProducts,
    resultCount,
    resetFilters,
  };
}
