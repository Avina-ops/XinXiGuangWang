import { createRouter, createWebHistory } from "vue-router";
import { isGeoPage } from "../data/geoNavigation";
import { aiApps } from "../data/aiApps";

const router = createRouter({
  history: createWebHistory(new URL(".", location.href).pathname),
  routes: [
    ...aiApps.map(app => ({
      path: app.path,
      component: () => import("../views/AiApp.vue"),
      props: { app },
      meta: { aiApp: true, title: app.name + "｜新熙科技", description: app.copy }
    })),
    {
      path: "/geo-service.html",
      component: () => import("../views/Geo/Operations.vue"),
      meta: { title: "GEO 运营服务｜新熙科技", description: "了解品牌诊断、运营策略、内容制作、信源建设与营销效果交付。" }
    },
    {
      path: "/geo-overseas.html",
      component: () => import("../views/Geo/Overseas.vue"),
      meta: { title: "出海 GEO｜新熙科技", description: "从多语言官网到海外采购询盘，了解制造业海外 AI 搜索营销方案。" }
    },
    {
      path: "/geo-report.html",
      component: () => import("../views/Geo/Report.vue"),
      meta: { title: "GEO 品牌诊断报告｜新熙科技", description: "预览品牌 AI 搜索诊断报告，申请品牌分析与优化建议。" }
    },
    {
      path: "/index.html",
      alias: "/",
      component: () => import("../views/Home/index.vue"),
      meta: {
        title: "新熙科技 - AI驱动的营销科技公司 | 数智化全域增长平台",
        description: "了解新熙科技的 AI 搜索营销、内容生产与销售管理工具，查看适合企业的行业解决方案。"
      }
    },
    {
      path: "/products.html",
      component: () => import("../views/Products/index.vue"),
      meta: {
        title: "产品中心 - 新熙科技｜AI驱动的营销科技公司",
        description: "新熙科技产品中心：全域获客云、可信内容工场、数智经营云三大业务云，12款标准产品与服务版本对比。"
      }
    },
    {
      path: "/geo-functions.html",
      component: () => import("../views/GeoFunctions/index.vue"),
      meta: {
        title: "GEO产品能力｜新熙科技",
        description: "查看品牌可见度、竞争洞察、场景监测、内容分发和效果复测示例。"
      }
    },
    {
      path: "/geo-new.html",
      component: () => import("../views/Geo/index.vue"),
      props: { revised: true },
      meta: {
        title: "GEO 营销服务（新）｜新熙科技",
        description: "了解新熙 GEO 的六项差异化能力，以及从品牌诊断到效果复测的服务流程。"
      }
    },
    {
      path: "/geo.html",
      redirect: { path: "/geo-new.html" }
    },
    {
      path: "/geo-old.html",
      component: () => import("../views/Geo/index.vue"),
      meta: {
        title: "新熙 GEO 营销服务｜生成式引擎优化与品牌可见度监测",
        description: "了解新熙全栈 GEO 智擎如何通过提及率、引用来源和推荐排名分析品牌在 AI 搜索中的表现，以及具体的评估方法与服务流程。"
      }
    },
    {
      path: "/solutions.html",
      component: () => import("../views/Solutions/index.vue"),
      meta: {
        title: "解决方案与客户案例 - 新熙科技",
        description: "查看企业如何应用 AI 拓展市场、管理客户、核算成本和审核内容，了解客户案例与行业解决方案。"
      }
    },
    {
      path: "/technology.html",
      component: () => import("../views/Technology/index.vue"),
      meta: {
        title: "技术架构 - 新熙科技",
        description: "新熙科技 · 技术架构｜AI 驱动的营销科技公司"
      }
    },
    {
      path: "/cases.html",
      redirect: { path: "/solutions.html", hash: "#applications", query: {} }
    },
    {
      path: "/about.html",
      component: () => import("../views/About/index.vue"),
      meta: {
        title: "关于我们 - 新熙科技",
        description: "新熙科技 · 关于我们｜AI 驱动的营销科技公司"
      }
    },
    {
      path: "/news.html",
      component: () => import("../views/News/index.vue"),
      meta: {
        title: "新闻动态 - 新熙科技",
        description: "新熙科技 · 新闻动态｜AI 驱动的营销科技公司"
      }
    },
    {
      // 预约演示表单已合并至「联系我们」页
      path: "/demo.html",
      redirect: { path: "/contact.html", hash: "#book" }
    },
    {
      path: "/contact.html",
      component: () => import("../views/Contact/index.vue"),
      meta: {
        title: "联系我们 - 新熙科技",
        description: "新熙科技 · 联系我们｜AI 驱动的营销科技公司"
      }
    }
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved;
    const costLink = to.path === "/technology.html" && to.query.governance === "cost";
    const anchor = to.hash || (costLink ? "#governance" : "");
    if (!anchor || (to.path === "/solutions.html" && /^#(classics|global|operator|public)$/.test(anchor))) return { top: 0 };
    const fullScreen = window.matchMedia("(min-width: 1001px)").matches;
    const headerHeight = document.querySelector(".navbar")?.offsetHeight ?? 0;
    if (["/technology.html", "/solutions.html"].includes(to.path)) return { el: anchor, top: headerHeight };
    if (isGeoPage(to.path)) {
      const subnav = document.querySelector(".geo-sections");
      return { el: anchor, top: headerHeight + (subnav?.offsetHeight ?? 0) };
    }
    if (to.path === "/contact.html" && anchor === "#book") {
      return { el: anchor, top: fullScreen ? 0 : headerHeight, behavior: "instant" };
    }
    if (to.path === "/products.html") {
      const target = /^#(product-\d+|cloud[123])$/.test(anchor) ? "#product-features" : anchor;
      const tabs = document.querySelector(".product-nav")?.offsetHeight ?? 0;
      return { el: target, top: headerHeight + tabs };
    }
    return { el: anchor, top: fullScreen ? 0 : headerHeight };
  }
});

router.beforeEach((to) => {
  if (to.path === "/contact.html" && to.query.topic === "geo") {
    Object.assign(to.meta, {
      title: "申请 GEO 诊断 - 新熙科技",
      description: "提交品牌和目标市场信息，申请品牌 AI 搜索可见度诊断。"
    });
  }
});

router.afterEach(({ meta }) => {
  document.title = meta.title;
  document.querySelector("meta[name='description']").content = meta.description;
});

export default router;
