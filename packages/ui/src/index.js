import Hello from "./components/Hello.vue";
export { Hello };
export default {
    install(app) {
        app.component("ByHello", Hello);
    }
};
