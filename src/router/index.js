import { channels } from "../channels";
import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home/index.vue";

const router = createRouter({
  history: createWebHistory(new URL(".", location.href).pathname),
  routes: [
    ...channels.map(channel => ({
      path: "/" + channel.id + ".html",
      component: () => import("../views/Channel/index.vue"),
      props: { channel },
      meta: { page: "channel", title: channel.title + " - 新熙科技" },
    })),
    {
      path: "/original.html",
      component: Home,
      meta: {
        page: "home",
        title: "新熙GEO - 让世界看见你",
      },
    },
    {
      path: "/business.html",
      alias: [
        "/业务流程演示.html",
        "/" + encodeURIComponent("业务流程演示.html"),
      ],
      component: () => import("../views/BusinessFlow/index.vue"),
      meta: { page: "flow", title: "新熙GEO - 从海外搜索到有效商机" },
    },
  ],
  scrollBehavior: (to, from, saved) => {
    if (
      to.hash.startsWith("#solution-") ||
      (to.path === from.path && to.hash.startsWith("#step-"))
    )
      return false;
    if (saved) return saved;
    if (/^#[a-z]+$/.test(to.hash)) return { el: to.hash, top: ["#engineering", "#finops", "#compare"].includes(to.hash) ? 94 : 0 };
    return { top: 0 };
  },
});
router.afterEach((to) => {
  document.title = to.meta.title;
  document.documentElement.dataset.page = to.meta.page;
});
export default router;
