import type { App } from "vue";
import Hello from "./components/Hello.vue";

export { Hello };

export default {
  install(app: App) {
    app.component("ByHello", Hello);
  }
};