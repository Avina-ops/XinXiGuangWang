<template>
  <header :class="{ open, scrolled, hidden }" @click="navigate">
    <RouterLink class="brand" to="/original.html" aria-label="新熙科技首页">
      <img :src="logoUrl" alt="新熙科技" />
    </RouterLink>
    <nav id="nav" aria-label="主导航">
      <RouterLink
        class="nav-home"
        to="/original.html"
        :aria-current="current === 'top' ? 'page' : undefined"
      >
        首页
      </RouterLink>
      <div v-for="item in channels" :key="item.id" class="nav-group">
        <RouterLink :to="'/' + item.id + '.html'">{{ item.title }}</RouterLink>
        <ul v-if="item.menu" class="nav-submenu">
          <li v-for="[label, target] in item.menu" :key="label">
            <RouterLink
              v-if="target"
              :to="
                target.startsWith('#')
                  ? '/' + item.id + '.html' + target
                  : target
              "
            >
              {{ label }}
            </RouterLink>
            <button v-else @click="pending">{{ label }}</button>
          </li>
        </ul>
      </div>
      <button type="button" class="workspace-login" disabled>
        <Compass class="workspace-icon" aria-hidden="true" />
        <span>GEO 工作台</span>
      </button>
    </nav>
    <div class="nav-actions">
      <RouterLink class="cta" to="/business.html">预约演示</RouterLink>
      <a class="cta-ghost" :href="homeUrl">查看新版</a>
    </div>
    <button
      id="menu"
      aria-controls="nav"
      :aria-expanded="open"
      @click.stop="open = !open"
      aria-label="菜单"
    >
      {{ open ? "×" : "☰" }}
    </button>
  </header>
  <div class="nav-notice" role="status" v-show="notice">模块功能待开发</div>
  <aside v-if="current" @click="navigate" aria-label="楼层导航">
    <a
      href="#top"
      :aria-current="current === 'top' ? 'location' : undefined"
      aria-label="首页"
    >
      <span>首页</span>
    </a>
    <a
      href="#platform"
      :aria-current="current === 'platform' ? 'location' : undefined"
      aria-label="产品中心"
    >
      <span>GEO 营销</span>
    </a>
    <a
      href="#platform"
      :aria-current="current === 'platform' ? 'location' : undefined"
      aria-label="产品中心"
    >
      <span>产品中心</span>
    </a>
    <a
      href="#solutions"
      :aria-current="current === 'solutions' ? 'location' : undefined"
      aria-label="解决方案"
    >
      <span>解决方案</span>
    </a>
    <a
      href="#os"
      :aria-current="current === 'os' ? 'location' : undefined"
      aria-label="技术创新"
    >
      <span>技术创新</span>
    </a>
    <a
      href="#services"
      :aria-current="current === 'services' ? 'location' : undefined"
      aria-label="服务版本"
    >
      <span>服务版本</span>
    </a>
    <a
      href="#contact"
      :aria-current="current === 'contact' ? 'location' : undefined"
      aria-label="联系我们"
    >
      <span>联系我们</span>
    </a>
  </aside>
</template>

<script setup>
import { ref, onUnmounted } from "vue";
import { Compass } from "@element-plus/icons-vue";
import { channels } from "../channels";
import { useEvent } from "../hooks/useEvent";

const logoUrl = import.meta.env.BASE_URL + "logo-site.webp";
const homeUrl = import.meta.env.BASE_URL + "home/index.html";
defineProps({
  current: String,
  scrolled: Boolean,
  hidden: Boolean,
});
const emit = defineEmits(["navigate"]);
const notice = ref(false);
let timer;
const pending = () => {
  notice.value = true;
  clearTimeout(timer);
  timer = setTimeout(() => (notice.value = false), 2000);
};
onUnmounted(() => clearTimeout(timer));
const open = ref(false);
const navigate = (event) => {
  const link = event.target.closest("a");
  if (link) {
    open.value = false;
    if (link.closest("aside")) emit("navigate", link.hash.slice(1));
  }
};
useEvent(document, "click", (event) => {
  if (!event.target.closest(".nav-submenu")) open.value = false;
});
useEvent(document, "keydown", (event) => {
  if (event.key === "Escape") open.value = false;
});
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
</style>
