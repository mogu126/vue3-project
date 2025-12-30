import { createApp } from "vue";
import router from "./router/router.js";
import { createPinia } from "pinia";
import App from "./App.vue";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import piniaPersist from "pinia-plugin-persist";
import "./tailwindcss.css";

const app = createApp(App);

// 自动引入图标
Object.keys(ElementPlusIconsVue).forEach((key) => {
  app.component(key, ElementPlusIconsVue[key]);
});

const pinia = createPinia();
pinia.use(piniaPersist);
app.use(router).use(pinia).use(ElementPlus);
app.mount("#app");
