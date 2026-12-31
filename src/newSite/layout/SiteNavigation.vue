<template>
  <header class="navbar corporate" :class="{ scrolled: !home || scrolled || open }" @keydown.esc="closeMenu">
    <div class="nav-inner">
      <RouterLink class="nav-brand" to="/index.html" @click="closeMenu">
        <img src="/logo-site.webp" alt="新熙科技" /><strong>新熙科技</strong>
      </RouterLink>
      <nav id="site-menu" class="nav-menu" :class="{ open }" @click="closeMenu">
        <template v-for="item in links" :key="item.label">
          <div v-if="menus[item.to]" class="nav-group" :class="{ apps: item.to === 'ai' }"
            @pointerenter="showMenu($event, item.to)" @pointerleave="onGroupLeave" @focusout="onGroupFocusout"
            @keydown.esc="closeFlyout">
            <button v-if="item.to === 'ai' || open" type="button" class="apps-trigger"
              :class="{ selected: item.to === 'ai' ? isGeo : route.path === item.to }"
              :aria-expanded="activeMenu === item.to" @keydown.down.prevent="activeMenu = item.to"
              @click.stop="activeMenu = activeMenu === item.to ? '' : item.to">
              {{ item.label }}<i />
            </button>
            <RouterLink v-else :to="item.to" :aria-expanded="activeMenu === item.to"
              @keydown.down.prevent="activeMenu = item.to">
              {{ item.label }}<i />
            </RouterLink>
            <div v-if="activeMenu === item.to" class="flyout" @click.stop>
              <div v-for="group in menus[item.to]" :key="group.title" :class="{ 'no-title': !group.title }">
                <strong v-if="group.title">{{ group.title }}</strong>
                <div class="flyout-items">
                  <template v-for="[label, url, desc] in group.items" :key="label">
                    <RouterLink v-if="url" :to="url" @click="closeMenu">
                      {{ label }}<svg
                        v-if="url === '/geo.html'"
                        class="recommended"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        role="img"
                        aria-label="推荐"
                      >
                        <path :d="flameOuter" />
                        <path :d="flameInner" />
                      </svg>
                      <small v-if="desc">{{ desc }}</small>
                    </RouterLink>
                    <span v-else aria-disabled="true" title="暂未开放">{{ label }}</span>
                  </template>
                </div>
              </div>
            </div>
          </div>
          <RouterLink v-else :to="item.to">{{ item.label }}</RouterLink>
        </template>
        <button type="button" class="workspace-login" disabled title="暂未开放">
          <Compass class="workspace-icon" aria-hidden="true" />
          <span>GEO 工作台</span>
        </button>
        <a class="mobile-original" href="../original/index.html">查看原版</a>
      </nav>
      <div class="nav-actions">
        <RouterLink class="nav-cta" :to="contactTo">
          申请 GEO 诊断
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
        <a class="original-link" href="../original/index.html">查看原版</a>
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
import { isGeoPage } from "../data/geoNavigation";
import { clouds } from "../data/products";

// 下拉菜单中「推荐」标识的火焰图标路径
const flameOuter = "M12 22c4 0 6.5-2.6 6.5-6.2 0-2.6-1.5-4.8-3-6.4-.3 1.8-1.3 2.9-2.5 3.3.3-3-1.2-6.1-4.2-8.7-.2 3.4-2 5.5-3.1 7.5-.5.9-.7 1.9-.7 3 0 3.6 2.5 7.5 7 7.5Z";
const flameInner = "M12 22c1.9 0 3.2-1.3 3.2-3.1 0-1.4-.8-2.5-1.9-3.5-.2 1-.8 1.6-1.5 1.8-.1-1.4-.7-2.6-1.8-3.7-.1 1.4-.8 2.4-1.3 3.3-.3.5-.4 1-.4 1.6 0 1.6 1.1 3.6 3.7 3.6Z";

const route = useRoute();
const isGeo = computed(() => isGeoPage(route.path));
const home = computed(() => ["/", "/index.html"].includes(route.path));
const contactTo = "/contact.html?topic=geo#book";
const links = [
  ["首页", "/index.html"],
  ["AI 应用", "ai"],
  ["产品与服务", "/products.html"],
  ["解决方案", "/solutions.html"],
  ["技术架构", "/technology.html"],
  ["关于新熙", "/about.html"]
].map(([label, to]) => ({ label, to }));
const menus = {
  "/products.html": clouds.map((group) => ({
    title: group.label.split(" · ")[1],
    items: group.products.map((p) => [
      p.icon === "07" ? "GEO 智能营销" : p.name,
      p.icon === "07" ? "/geo-functions.html" : "/products.html#product-" + p.icon,
      p.position
    ])
  })),
  "/solutions.html": [
    {
      title: "行业解决方案",
      items: [
        ["制造业全球出海", "/solutions.html#global"],
        ["通信运营商", "/solutions.html#operator"],
        ["政企可信传播", "/solutions.html#public"]
      ]
    },
    {
      title: "更多场景",
      items: [
        ["行业方案全景", "/solutions.html#classics"],
        ["客户案例", "/solutions.html#applications"]
      ]
    }
  ],
  ai: [
    {
      title: "",
      items: [
        ["GEO 智能营销", "/geo.html"],
        ["AI 智能获客", "/products.html#cloud1"],
        ["AI 内容创作", "/products.html#cloud2"],
        ["AI 智能销售", "/products.html#product-11"],
        ["AI 经营分析", "/products.html#product-12"]
      ]
    }
  ],
  "/about.html": [
    {
      title: "关于新熙",
      items: [
        ["公司简介", "/about.html#company"],
        ["新闻动态", "/news.html"],
        ["联系我们", "/contact.html"]
      ]
    }
  ]
};
const activeMenu = ref("");
const open = ref(false);
const scrolled = ref(false);

// 桌面端悬停展开下拉菜单，小屏/触屏端保持点击行为
const desktopNav = () => matchMedia("(min-width: 1241px)").matches;
function showMenu(event, path) {
  if (event.pointerType === "mouse" && desktopNav()) activeMenu.value = path;
}
function onGroupLeave() {
  if (desktopNav()) activeMenu.value = "";
}
function onGroupFocusout(event) {
  if (desktopNav() && !event.currentTarget.contains(event.relatedTarget)) activeMenu.value = "";
}

function closeMenu() {
  open.value = false;
  activeMenu.value = "";
}

function closeFlyout(event) {
  activeMenu.value = "";
  event.currentTarget.querySelector("button, a").focus();
}

// 点击导航区域之外时收起已展开的菜单
function onDocumentClick(event) {
  if (!open.value && !activeMenu.value) return;
  if (event.target.closest(".navbar")) return;
  closeMenu();
}

function updateHeader() {
  scrolled.value = window.scrollY > 24;
}

onMounted(() => {
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  document.addEventListener("click", onDocumentClick);
});
onUnmounted(() => {
  window.removeEventListener("scroll", updateHeader);
  document.removeEventListener("click", onDocumentClick);
});

watch(() => route.fullPath, closeMenu);
</script>

<style scoped>
.recommended {
  flex: none;
  width: 16px;
  height: 16px;
  margin-left: 6px;
  color: #ff6b2c;
  vertical-align: -2px;
}

.apps-trigger {
  background: transparent;
  border: 1px solid transparent;
  padding: 8px 10px;
  font: inherit;
  color: inherit;
  cursor: pointer;
}

.apps-trigger:is(.selected, :hover, [aria-expanded=true]) {
  color: #0073f5;
}

@media (min-width: 1241px) {
  .nav-group.apps {
    position: relative;
  }

  .apps .flyout {
    width: max-content;
    border-radius: 0 0 8px 8px;
  }

  .nav-group.apps .flyout>div:only-child {
    display: block;
    box-sizing: border-box;
    padding: 10px 20px;
    background: white;
  }
}

@media (max-width: 1240px) {
  .apps-trigger {
    text-align: left;
    padding: 8px;
  }

  .apps-trigger i::after {
    content: " ▾";
    font-style: normal;
  }

  .corporate .nav-menu.open {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 8px 0 18px;
    background: white;
    box-shadow: 0 14px 32px #193a741c;
    text-align: left;
    line-height: 1.4;
  }

  .corporate .nav-menu.open>a:not(.mobile-original),
  .corporate .nav-menu.open .apps-trigger,
  .corporate .nav-menu.open button.workspace-login {
    display: flex;
    align-items: center;
    width: 100%;
    min-height: 48px;
    padding: 12px 20px;
    border: 0;
    border-bottom: 1px solid #edf2f8;
    border-radius: 0;
    font-size: 15px;
    line-height: 1.4;
    text-align: left;
    color: #19243a;
  }

  .corporate .nav-menu.open .apps-trigger[aria-expanded="true"] {
    color: #0073f5;
    background: #f6faff;
  }

  .nav-menu.open .apps-trigger[aria-expanded="true"] i::after {
    display: inline-block;
    transform: rotate(180deg);
  }

  .nav-menu.open .flyout {
    display: block;
    width: 100%;
    box-sizing: border-box;
    animation: none;
    padding: 4px 0;
    background: #f5f9ff;
    border-bottom: 1px solid #e4eefc;
    line-height: 1.5;
  }

  .nav-menu.open .flyout>div {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    align-items: start;
    gap: 6px 12px;
    padding: 10px 20px;
    border-bottom: 1px solid #e8f0fb;
  }

  .nav-menu.open .flyout>div:last-child {
    border-bottom: 0;
  }

  .nav-menu.open .flyout>div.no-title {
    grid-template-columns: minmax(0, 1fr);
  }

  .flyout strong {
    display: block;
    padding: 7px 0 0;
    margin: 0;
    font-size: 12px;
    color: #7489a8;
    border: 0;
  }

  .nav-menu.open .flyout .flyout-items {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .nav-menu.open .flyout a,
  .nav-menu.open .flyout [aria-disabled] {
    display: inline-flex;
    align-items: center;
    width: auto;
    box-sizing: border-box;
    min-height: 34px;
    padding: 6px 12px;
    border: 1px solid #dce8f8;
    border-radius: 6px;
    background: white;
    font-size: 14px;
    line-height: 1.4;
    color: #2a4166;
    white-space: nowrap;
  }

  .corporate .nav-menu.open .flyout a:hover,
  .corporate .nav-menu.open .flyout a:focus-visible {
    background: #eaf3ff;
    border-color: #a8cfff;
    color: #136cff;
  }

  .flyout small {
    display: none;
  }
}

@media (max-width: 720px) {
  .corporate .nav-menu.open .mobile-original {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 12px 20px;
    font-size: 15px;
    color: #0064d8;
  }
}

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

.navbar.corporate {
  --header-height: 64px;
  background: white;
  color: #19243a;
  box-shadow: 0 1px 8px #264d8b0c;
}

.corporate .nav-inner {
  width: min(92%, 1180px);
}

.corporate .nav-brand {
  display: flex;
  align-items: center;
  font-size: 23px;
  gap: 8px;
}

.corporate .nav-brand img {
  height: 44px;
  width: 52px;
  object-fit: cover;
  object-position: left;
}

.corporate .nav-cta {
  background: #0073f5;
  border-radius: 2px;
  padding: 7px 21px;
}

.corporate .original-link {
  color: #0064d8;
  border-color: #0073f5;
  border-radius: 2px;
  padding: 7px 12px;
}

.corporate .original-link:is(:hover, :focus-visible) {
  color: white;
  background: #0064d8;
}

@media (min-width: 721px) {
  .nav-menu.open .mobile-original {
    display: none;
  }
}

@media (min-width: 1241px) and (max-width: 1400px) {
  .navbar.corporate .nav-menu {
    margin: 0;
    gap: 0;
  }

  .navbar.corporate .nav-menu a {
    padding-inline: 6px;
  }
}

.corporate .menu-toggle span {
  background: #162749;
}

.corporate:not(.scrolled) {
  background: transparent;
  backdrop-filter: none;
  box-shadow: none;
  border-bottom: 1px solid #7e9ec81a;
}

.corporate .nav-menu.open {
  background: white;
  color: #19243a;
}

.flyout [aria-disabled] {
  color: #78859a;
  font-size: 14px;
  cursor: not-allowed;
}

.corporate .nav-cta svg {
  display: none;
}

.corporate button.workspace-login {
  box-shadow: none;
  padding: 6px 14px;
  border: 1px solid #a9d2ff;
  border-radius: 999px;
  background: linear-gradient(120deg, #eaf4ff, #e4f8ff);
  color: #0064d8;
  font-size: 14px;
  font-weight: 600;
}

.corporate button.workspace-login:hover,
.corporate button.workspace-login:focus-visible {
  background: linear-gradient(120deg, #dcecff, #d5f3ff);
  border-color: #6fb2ff;
  color: #0055c4;
}

.corporate .workspace-icon {
  display: block;
  width: 15px;
  height: 15px;
  color: #0073f5;
  filter: none;
}

@media (min-width: 1241px) {
  .corporate .nav-menu {
    flex: 1;
    margin: 0 12px;
    gap: 6px;
  }

  .corporate .workspace-login {
    margin-left: auto;
  }

  .corporate .nav-brand {
    font-size: 21px;
  }

  .corporate .nav-brand img {
    height: 42px;
    width: 49px;
  }
}

.corporate .nav-menu a:is(:hover, .router-link-exact-active, :focus-visible) {
  color: #136cff;
  background: none;
  border-color: transparent;
  text-shadow: none;
}

@media (min-width: 1241px) {
  .navbar .nav-menu {
    gap: 10px;
  }

  .navbar .nav-menu a {
    padding: 8px 10px;
  }
}

@media (max-width: 540px) {
  .navbar:not(.corporate) .nav-actions {
    gap: 5px;
    font-size: 12px;
  }

  .navbar:not(.corporate) .nav-cta {
    display: none;
  }

  .corporate .nav-brand {
    font-size: 17px;
  }

  .corporate .nav-actions {
    gap: 4px;
  }

  .corporate .nav-cta {
    padding-inline: 9px;
    font-size: 13px;
  }
}

@media (max-width: 1240px) {
  .nav-group {
    display: contents;
  }

  .flyout {
    display: none;
  }
}

@media (min-width: 1241px) {

  .corporate:hover,
  .corporate:has(.flyout) {
    background: white;
  }

  .corporate .nav-menu,
  .nav-group {
    height: 100%;
  }

  .nav-group {
    display: flex;
    align-items: center;
  }

  .nav-group i {
    display: inline-block;
    margin: 0 0 3px 6px;
    width: 6px;
    height: 6px;
    border: solid currentColor;
    border-width: 0 1px 1px 0;
    transform: rotate(45deg);
  }

  .nav-group a[aria-expanded=true] {
    color: #0073f5;
  }

  .nav-group [aria-expanded=true] i {
    transform: rotate(225deg);
    margin-bottom: 0;
  }

  .flyout {
    position: absolute;
    top: calc(100% - 1px);
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    width: min(1080px, 90vw);
    background: white;
    box-shadow: 0 15px 35px #193a741c;
    max-height: calc(100vh - 64px);
    overflow: auto;
  }

  .flyout>div {
    flex: 1;
    padding: 24px 30px;
  }

  .flyout>div:only-child {
    display: flex;
    gap: 40px;
    align-items: center;
  }

  .flyout>div:first-child {
    background: #f7f9fc;
  }

  .flyout strong {
    display: block;
    border-bottom: 1px solid #e6ebf4;
    padding-bottom: 10px;
    margin-bottom: 8px;
  }

  .corporate .flyout a {
    display: block;
    padding: 7px 0;
    font-size: 14px;
  }

  .flyout small {
    display: block;
    color: #7a8496;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .flyout {
    animation: menu-in 0.2s ease-out;
  }

  .nav-group i,
  .corporate,
  .corporate .nav-cta {
    transition: background-color 0.2s, transform 0.2s;
  }

  .corporate .nav-cta:hover {
    background: #005dcc;
  }
}

@keyframes menu-in {
  from {
    opacity: 0;
    transform: translate(-50%, -6px);
  }
}
</style>
