import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { router } from "./router";
import { createPinia } from "pinia";
import { queryClient } from "./lib/vue-query";
import { VueQueryPlugin } from "@tanstack/vue-query";
const pinia = createPinia();

createApp(App)
  .use(router)
  .use(VueQueryPlugin, {
    queryClient,
  })
  .use(router)
  .use(pinia)
  .mount("#app");
