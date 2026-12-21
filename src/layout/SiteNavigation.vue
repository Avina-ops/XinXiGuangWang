<template>
  <header :class="{ open, scrolled, hidden }" @click="navigate">
    <a class="brand" href="#top" aria-label="新熙科技">
      <img :src="logoUrl" alt="新熙科技" />
    </a>
    <nav id="nav">
      <div class="nav-group">
        <a href="#platform">产品中心</a>
        <ul class="nav-submenu">
          <li v-for="(name, index) in cloudNames" :key="name">
            <a href="#platform" @click.stop="selectCloud(index)">{{ name }}</a>
          </li>
          <li><a href="#os">Agentic OS</a></li>
        </ul>
      </div>
      <div class="nav-group">
        <a href="#solutions">解决方案</a>
        <ul class="nav-submenu">
          <li><a href="#solutions">战略行业解决方案</a></li>
          <li><button @click="pending">行业解决方案</button></li>
          <li><button @click="pending">场景解决方案</button></li>
        </ul>
      </div>
      <a href="#os">技术创新</a>
      <a href="#services">服务版本</a>
      <button @click="pending">客户案例</button>
      <div class="nav-group">
        <button @click="pending">资源中心</button>
        <ul class="nav-submenu">
          <li><button @click="pending">公司新闻</button></li>
          <li><button @click="pending">行业洞察</button></li>
          <li><button @click="pending">白皮书</button></li>
          <li><button @click="pending">产品更新</button></li>
          <li><button @click="pending">帮助中心</button></li>
        </ul>
      </div>
      <div class="nav-group">
        <button @click="pending">关于我们</button>
        <ul class="nav-submenu">
          <li><button @click="pending">企业介绍</button></li>
          <li><button @click="pending">企业文化</button></li>
          <li><button @click="pending">全球布局</button></li>
          <li><button @click="pending">生态合作</button></li>
          <li><button @click="pending">加入我们</button></li>
          <li><a href="#contact">联系我们</a></li>
        </ul>
      </div>
    </nav>
    <button class="cta" @click="pending">预约演示</button>
    <button id="menu" aria-controls="nav" :aria-expanded="open" @click.stop="open = !open" aria-label="菜单">
      {{ open ? "×" : "☰" }}
    </button>
  </header>
  <div class="nav-notice" role="status" v-show="notice">模块功能待开发</div>
  <aside @click="navigate" aria-label="楼层导航">
    <a href="#top" :aria-current="current === 'top' ? 'location' : undefined" aria-label="首页">
      <span>首页</span>
    </a>
    <a href="#platform" :aria-current="current === 'platform' ? 'location' : undefined" aria-label="产品中心">
      <span>产品中心</span>
    </a>
    <a href="#solutions" :aria-current="current === 'solutions' ? 'location' : undefined" aria-label="解决方案">
      <span>解决方案</span>
    </a>
    <a href="#os" :aria-current="current === 'os' ? 'location' : undefined" aria-label="技术创新">
      <span>技术创新</span>
    </a>
    <a href="#services" :aria-current="current === 'services' ? 'location' : undefined" aria-label="服务版本">
      <span>服务版本</span>
    </a>
    <a href="#contact" :aria-current="current === 'contact' ? 'location' : undefined" aria-label="联系我们">
      <span>联系我们</span>
    </a>
  </aside>
</template>

<script setup>
import { ref, onUnmounted } from "vue";
import { useEvent } from "../hooks/useEvent";

const logoUrl = import.meta.env.BASE_URL + "logo.png";
defineProps({
  current: String,
  scrolled: Boolean,
  hidden: Boolean,
});
const emit = defineEmits(["navigate", "cloud"]);
const cloudNames = ["全域获客云", "可信内容工场", "数智经营云"];
const selectCloud = (index) => {
  open.value = false;
  emit("cloud", index);
};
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
    emit("navigate", link.hash.slice(1));
  }
};
useEvent(document, "click", (event) => {
  if (!event.target.closest(".nav-submenu")) open.value = false;
});
useEvent(document, "keydown", (event) => {
  if (event.key === "Escape") open.value = false;
});
</script>
