import { createApp } from "vue";
import App from "./App.vue";

import BaiyingUI from "@htper/ui"

const app = createApp(App);
app.use(BaiyingUI);
app.mount("#app");
