import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", redirect: "/01-boundary" },

  {
    path: "/01-boundary",
    component: () => import("../chapters/01-boundary/index.vue"),
  },
  {
    path: "/02-reactivity",
    component: () => import("../chapters/02-reactivity/index.vue"),
  },
  {
    path: "/03-composable",
    component: () => import("../chapters/03-composable/index.vue"),
  },
  {
    path: "/04-store-vs-di",
    component: () => import("../chapters/04-store-vs-di/index.vue"),
  },
  {
    path: "/05-async-state",
    component: () => import("../chapters/05-async-state/index.vue"),
  },
  {
    path: "/06-real-world-libraries",
    component: () => import("../chapters/06-real-world-libraries/index.vue"),
  },
  {
    path: "/06-real-world-libraries/01-server-state",
    component: () =>
      import("../chapters/06-real-world-libraries/01-server-state/index.vue"),
  },
  {
    path: "/06-real-world-libraries/02-form-validation",
    component: () =>
      import("../chapters/06-real-world-libraries/02-form-validation/index.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
