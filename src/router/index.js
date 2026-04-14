import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", redirect: "/01-boundary" },
  {
    path: "/01-boundary",
    name: "01-boundary",
    component: () => import("../chapters/01-boundary/index.vue"),
  },
  {
    path: "/02-reactivity",
    name: "02-reactivity",
    component: () => import("../chapters/02-reactivity/index.vue"),
  },
  {
    path: "/03-composable",
    name: "03-composable",
    component: () => import("../chapters/03-composable/index.vue"),
  },
  {
    path: "/04-provide-store",
    name: "04-provide-store",
    component: () => import("../chapters/04-provide-store/index.vue"),
  },
  {
    path: "/05-async-state",
    name: "05-async-state",
    component: () => import("../chapters/05-async-state/index.vue"),
  },
  {
    path: "/06-libraries",
    name: "06-libraries",
    component: () => import("../chapters/06-libraries/index.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
