<template>
  <header
    class="navbar"
    :class="{ scrolled: scrolled || open }"
    @keydown.esc="open = false"
  >
    <div class="nav-inner">
      <RouterLink class="nav-brand" to="/index.html" @click="open = false">
        <img src="/original-assets/logo-site.webp" alt="新熙科技" />
      </RouterLink>
      <nav
        id="site-menu"
        class="nav-menu"
        :class="{ open }"
        @click="open = false"
      >
        <RouterLink v-for="item in links" :key="item.label" :to="item.to">{{
          item.label
        }}</RouterLink>
        <a class="mobile-original" href="../home/index.html">查看新版</a>
        <RouterLink class="mobile-contact" :to="contactTo"
          >联系我们 / 预约演示</RouterLink
        >
        <button type="button" class="workspace-login" disabled>
          <Compass class="workspace-icon" aria-hidden="true" />
          <span>GEO 工作台</span>
        </button>
      </nav>
      <div class="nav-actions">
        <RouterLink class="nav-cta" :to="contactTo">
          预约演示
          <svg
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
        <a class="original-link" href="../home/index.html">查看新版</a>
        <button
          class="menu-toggle"
          aria-label="切换导航"
          aria-controls="site-menu"
          :aria-expanded="open"
          @click="open = !open"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { Compass } from "@element-plus/icons-vue";

const open = ref(false);
const scrolled = ref(false);
function updateHeader() {
  scrolled.value = window.scrollY > 24;
}
onMounted(() => {
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", updateHeader));
const route = useRoute();
const isGeo = computed(() => route.path === "/geo.html");
const contactTo = computed(() =>
  isGeo.value ? "/contact.html?topic=geo#book" : "/contact.html#book",
);
watch(
  () => route.fullPath,
  () => {
    open.value = false;
  },
);
const links = [
  { label: "首页", to: "/index.html" },
  { label: "GEO营销", to: "/geo.html" },
  { label: "解决方案", to: "/solutions.html" },
  { label: "产品中心", to: "/products.html" },
  { label: "技术架构", to: "/technology.html" },
  { label: "关于我们", to: "/about.html" },
  { label: "新闻动态", to: "/news.html" },
];
</script>

<style scoped>
button.workspace-login {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid #20deff66;
  border-radius: 999px;
  background: linear-gradient(120deg, #2462f04d, #20caed33);
  color: #e6faff;
  font: inherit;
  font-weight: 600;
  white-space: nowrap;
  cursor: default;
  box-shadow:
    inset 0 1px 0 #ffffff26,
    0 4px 14px #0a4fa826;
}

button.workspace-login:hover,
button.workspace-login:focus-visible {
  background: linear-gradient(120deg, #2462f066, #20caed4d);
  border-color: #20deffaa;
  color: #e6faff;
  text-shadow: none;
}

.workspace-icon {
  flex: none;
  width: 16px;
  height: 16px;
  color: #20deff;
  filter: drop-shadow(0 0 6px #20deff66);
}

@media (max-width: 1240px) {
  .nav-menu.open button.workspace-login {
    display: none;
  }
}
</style>
