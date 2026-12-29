import { createRouter, createWebHashHistory } from "vue-router";
import Home from "../views/Home.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home
  },
  {
    path: "/about",
    name: "About",
    // Loaded only when someone visits the page
    component: () => import("../views/About.vue")
  }
];

export default createRouter({
  history: createWebHashHistory(),
  routes
});
