import { createRouter, createWebHistory } from "vue-router";
import { chapters } from "@/chapters";

const routes = [
  {
    path: "/",
    redirect: `/${chapters[0].slug}`,
  },
  ...chapters.map((chapter) => ({
    path: `/${chapter.slug}`,
    name: chapter.slug,
    component: () => import(`@/chapters/${chapter.slug}/index.vue`),
  })),
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
