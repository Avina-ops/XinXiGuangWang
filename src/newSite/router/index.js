import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(new URL(".", location.href).pathname),
  routes: [
    {
      path: "/index.html",
      alias: "/",
      component: () => import("../views/Home/index.vue"),
      meta: {"title":"新熙科技 - AI驱动的营销科技公司 | 数智化全域增长平台","description":"新熙科技（广东新熙科技有限公司）是一家AI驱动的营销科技公司，以Agentic MarTech为核心，1个Agentic OS底座+3大核心业务云+12款标准产品+3大战略行业套件，为企业智慧经营与全域增长全面赋能。"},
    },
    {
      path: "/products.html",
      component: () => import("../views/Products/index.vue"),
      meta: {"title":"产品中心 - 新熙科技｜AI驱动的营销科技公司","description":"新熙科技产品中心：全域获客云、可信内容工场、数智经营云三大业务云，12款标准产品与3大战略行业套件。"},
    },
    {
      path: "/geo.html",
      component: () => import("../views/Geo/index.vue"),
      meta: {"title":"全栈GEO智擎 - AI搜索营销 - 新熙科技｜AI驱动的营销科技公司","description":"新熙科技全栈GEO智擎：覆盖海内外14+主流AI引擎，合规原子源重构与L1-L4探针监测，以AVI品牌可见度指数（AI引用率/推荐排名/信息准确率等六维指标）让GEO效果可量化、可审计、可横评，实现诊断-优化-分发-监测全链路GEO营销。"},
    },
    {
      path: "/solutions.html",
      component: () => import("../views/Solutions/index.vue"),
      meta: { title: "解决方案 - 新熙科技", description: "新熙科技 · 解决方案｜AI 驱动的营销科技公司" },
    },
    {
      path: "/technology.html",
      component: () => import("../views/Technology/index.vue"),
      meta: { title: "技术架构 - 新熙科技", description: "新熙科技 · 技术架构｜AI 驱动的营销科技公司" },
    },
    {
      path: "/cases.html",
      component: () => import("../views/Cases/index.vue"),
      meta: { title: "客户案例 - 新熙科技", description: "新熙科技 · 客户案例｜AI 驱动的营销科技公司" },
    },
    {
      path: "/about.html",
      component: () => import("../views/About/index.vue"),
      meta: { title: "关于我们 - 新熙科技", description: "新熙科技 · 关于我们｜AI 驱动的营销科技公司" },
    },
    {
      path: "/news.html",
      component: () => import("../views/News/index.vue"),
      meta: { title: "新闻动态 - 新熙科技", description: "新熙科技 · 新闻动态｜AI 驱动的营销科技公司" },
    },
    {
      path: "/demo.html",
      component: () => import("../views/Demo/index.vue"),
      meta: { title: "预约演示 - 新熙科技", description: "选择产品与意向时间，预约新熙科技产品演示。" },
    },
    {
      path: "/contact.html",
      component: () => import("../views/Contact/index.vue"),
      meta: { title: "联系我们 - 新熙科技", description: "新熙科技 · 联系我们｜AI 驱动的营销科技公司" },
    },
  ],
  scrollBehavior(to, from, saved) {
    return saved || (to.hash ? { el: to.hash, top: 72 } : { top: 0 });
  },
});

router.afterEach(({ meta }) => {
  document.title = meta.title;
  document.querySelector('meta[name="description"]').content = meta.description;
});

export default router;
