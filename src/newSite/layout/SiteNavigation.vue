<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import SiteLogo from "./SiteLogo.vue";

const open = ref(false);
const route = useRoute();
watch(() => route.fullPath, () => { open.value = false; });
const links = [
  { label: "首页", to: "/index.html" },
  { label: "产品中心", to: "/products.html" },
  { label: "GEO营销", to: "/geo.html" },
  { label: "解决方案", to: "/solutions.html" },
  { label: "技术架构", to: "/technology.html" },
  { label: "客户案例", to: "/cases.html" },
  { label: "关于我们", to: "/about.html" },
  { label: "新闻动态", to: "/news.html" },
];
</script>

<template>
  <header class="navbar" @keydown.esc="open = false">
    <div class="nav-inner">
      <SiteLogo @click="open = false" />
      <nav id="site-menu" class="nav-menu" :class="{ open }" @click="open = false">
        <RouterLink v-for="item in links" :key="item.label" :to="item.to">{{ item.label }}</RouterLink>
        <RouterLink class="mobile-contact" to="/demo.html">联系我们 / 预约演示</RouterLink>
      </nav>
      <div class="nav-actions">
        <RouterLink class="nav-cta" to="/demo.html">预约演示
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
        <a class="original-link" href="../original.html">原版官网</a>
        <button class="menu-toggle" aria-label="切换导航" aria-controls="site-menu" :aria-expanded="open"
          @click="open = !open">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>
