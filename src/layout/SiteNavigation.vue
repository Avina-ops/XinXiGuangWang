<template>
  <header :class="{ open, scrolled, hidden }" @click="navigate">
    <a class="brand" href="#top" aria-label="新熙科技">
      <img :src="logoUrl" alt="新熙科技" />
    </a>
    <nav id="nav">
      <div class="nav-group">
        <a href="#platform">产品中心</a>
        <ul class="nav-submenu">
          <li>全域获客云</li>
          <li>可信内容工场</li>
          <li>数智经营云</li>
          <li>Agentic OS</li>
        </ul>
      </div>
      <div class="nav-group">
        <a href="#solutions">解决方案</a>
        <ul class="nav-submenu">
          <li>战略行业解决方案</li>
          <li>行业解决方案</li>
          <li>场景解决方案</li>
        </ul>
      </div>
      <a href="#os">技术创新</a>
      <a href="#services">客户案例</a>
      <div class="nav-group">
        <a href="#contact">资源中心</a>
        <ul class="nav-submenu">
          <li>公司新闻</li>
          <li>行业洞察</li>
          <li>白皮书</li>
          <li>产品更新</li>
          <li>帮助中心</li>
        </ul>
      </div>
      <div class="nav-group">
        <a href="#contact">关于我们</a>
        <ul class="nav-submenu">
          <li>企业介绍</li>
          <li>企业文化</li>
          <li>全球布局</li>
          <li>生态合作</li>
          <li>加入我们</li>
          <li>联系我们</li>
        </ul>
      </div>
    </nav>
    <a class="cta" href="#contact">
      预约演示
    </a>
    <button id="menu" aria-controls="nav" :aria-expanded="open" @click.stop="open = !open" aria-label="菜单">
      {{ open ? "×" : "☰" }}
    </button>
  </header>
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
    <a href="#services" :aria-current="current === 'services' ? 'location' : undefined" aria-label="客户案例">
      <span>客户案例</span>
    </a>
    <a href="#contact" :aria-current="current === 'contact' ? 'location' : undefined" aria-label="预约演示">
      <span>预约演示</span>
    </a>
  </aside>
</template>

<script setup>
import { ref } from "vue";
import { useEvent } from "../hooks/useEvent";

const logoUrl = import.meta.env.BASE_URL + "logo.png";
defineProps({
  current: String,
  scrolled: Boolean,
  hidden: Boolean,
});
const emit = defineEmits(["navigate"]);
const open = ref(false);
const navigate = (event) => {
  const link = event.target.closest("a");
  if (link) emit("navigate", link.hash.slice(1));
};
useEvent(document, "click", (event) => {
  if (!event.target.closest(".nav-submenu")) open.value = false;
});
useEvent(document, "keydown", (event) => {
  if (event.key === "Escape") open.value = false;
});
</script>
