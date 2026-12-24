<template>
  <PageBanner class="cases-banner" label="CUSTOMER CASES" title="客户案例"
    intro="从海外展会的商机跟进，到多模型费用核算与政务内容审核，了解不同团队如何将 AI 应用于日常业务。">
    <template #backdrop>
      <img class="case-scene" src="/website/industry.webp" alt="" fetchpriority="high" />
    </template>
    <template #headline><span>与客户同行，让增长看得见</span></template>
    <RouterLink class="browse" to="#applications">探索客户案例 ↓</RouterLink>
  </PageBanner>

  <section id="applications" class="section section-white directory" aria-label="客户案例库">
    <div ref="directory" class="container">
      <header class="directory-head reveal">
        <h2>客户案例</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p>按行业浏览项目，了解客户的业务需求与实施方式。</p>
      </header>
      <div ref="filterBar" class="filters reveal" role="group" aria-label="按行业筛选">
        <button v-for="filter in filters" :key="filter.name" type="button" :aria-pressed="industry === filter.name"
          @click="selectIndustry(filter.name)">
          <component :is="filter.icon" aria-hidden="true" />{{ filter.name }}
        </button>
      </div>
      <p class="notice" aria-live="polite">共 {{ visibleCases.length }} 个案例</p>
      <div class="cards">
        <article v-for="item in visibleCases" :key="item.title" class="card reveal" :style="{ '--accent': item.color }">
          <span class="mark" aria-hidden="true">
            <component :is="item.icon" />
          </span>
          <div class="tags"><span>{{ item.industry }}</span><span>{{ item.service }}</span></div>
          <h3 class="project-title">{{ item.title }}</h3>
          <span class="client">{{ item.client }}</span>
          <p class="summary">{{ item.summary }}</p>
        </article>
      </div>
    </div>
  </section>

  <section id="reasons" class="section section-dark grid-bg-dark reasons-section">
    <div class="reasons-deco" aria-hidden="true">
      <div class="reasons-ribbons">
        <CaseRibbons />
      </div>
      <span class="reasons-glow reasons-glow-a"></span>
      <span class="reasons-glow reasons-glow-b"></span>
    </div>
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">PROJECT DELIVERY</div>
        <h2 class="sec-title">从需求到交付，<span class="hl">保障项目持续落地</span></h2>
        <p class="delivery-intro">围绕企业实际业务流程，明确每个阶段的实施任务、交付内容与验收标准。</p>
      </div>
      <div class="reasons reveal">
        <div v-for="item in reasons" :key="item.title">
          <component :is="item.icon" aria-hidden="true" />
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact title="探索适合您的行业实践" desc="结合您的业务现状与发展目标，了解同类项目的实施经验、产品应用与服务方式。" primary-text="咨询同类项目"
      :primary-to="consultLink" secondary-text="查看行业解决方案" :secondary-to="solutionLink" />
  </PageClosing>

</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import {
  Search, Document, CircleCheck, SetUp, Reading, Service,
} from "@element-plus/icons-vue";
import { cases, filters } from "./cases";
import CaseRibbons from "./CaseRibbons.vue";
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const route = useRoute();
const industry = ref(filters[0].name);
watch(() => route.query, query => {
  industry.value = filters.find(f => (f.solution && f.solution === query.solution)
    || (f.sector && f.sector === query.sector))?.name ?? filters[0].name;
}, { immediate: true });
const activeFilter = computed(() => filters.find(f => f.name === industry.value));
const consultLink = computed(() => {
  const { solution, sector } = activeFilter.value;
  return { path: "/contact.html", query: { topic: "solutions", solution, sector }, hash: "#book" };
});
const solutionLink = computed(() => {
  const { solution, sector } = activeFilter.value;
  if (solution) return "/solutions.html#" + solution;
  return sector ? "/solutions.html?sector=" + sector + "#industries" : "/solutions.html";
});
const directory = ref(null);
const filterBar = ref(null);
function selectIndustry(name) {
  if (industry.value === name) return;
  // 桌面端整屏滚动使用 mandatory scroll-snap，主动向上滚动会被吸附回上一屏；
  // 且筛选栏本身 sticky 可见，无需调整滚动位置。
  const snapScreens = document.querySelector("main.screens") &&
    window.matchMedia("(min-width: 1001px)").matches;
  if (!snapScreens) {
    const delta = directory.value.getBoundingClientRect().top - filterBar.value.getBoundingClientRect().top;
    if (delta < 0) window.scrollBy({ top: delta, behavior: "instant" });
  }
  industry.value = name;
}
const visibleCases = computed(() => industry.value === filters[0].name
  ? cases : cases.filter(item => item.industry === industry.value));
const reasons = [
  { icon: Search, title: "需求诊断", text: "梳理现有业务流程与系统环境，明确优先解决的问题和项目范围。" },
  { icon: Document, title: "方案规划", text: "结合业务目标确定产品组合、实施计划、双方分工与验收标准。" },
  { icon: CircleCheck, title: "试点验证", text: "选取代表性业务场景开展小范围试用，依据一线反馈调整流程与规则。" },
  { icon: SetUp, title: "部署实施", text: "完成系统配置、数据对接与权限设置，逐项检查关键业务流程。" },
  { icon: Reading, title: "培训与验收", text: "按岗位开展操作培训，依据约定标准核验功能与交付材料。" },
  { icon: Service, title: "持续运营", text: "跟踪使用情况与业务反馈，定期复盘运行效果，提出后续优化建议。" },
];
</script>

<style scoped>
:global(html:has(.cases-banner)) {
  scrollbar-width: none;
}

:global(html:has(.cases-banner)::-webkit-scrollbar) {
  display: none;
}

.cases-banner.channel-banner {
  background: linear-gradient(125deg, #050d21, #081b40);
  overflow: clip;
}

.case-scene {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
  mask-image: linear-gradient(90deg, transparent 18%, #0003 48%, black 69%);
  transform-origin: 82% 48%;
}

.cases-banner::before,
.cases-banner::after {
  content: "";
  position: absolute;
  inset: 0 34% 0 0;
  z-index: -1;
  pointer-events: none;
  mask-image: linear-gradient(90deg, black, #000b 60%, transparent);
}

.cases-banner::before {
  opacity: .45;
  background:
    radial-gradient(circle at 23% 37%, #ceeaff .8px, transparent 1.3px) 0 0 / 137px 157px,
    radial-gradient(circle at 71% 62%, #82bdff .7px, transparent 1.2px) 0 0 / 193px 113px;
}

.cases-banner::after {
  opacity: .62;
  background:
    radial-gradient(circle at 14% 27%, #fff 1px, #59acff66 2px, transparent 6px),
    radial-gradient(circle at 51% 17%, #c6efff 1px, #428eff55 2px, transparent 5px),
    radial-gradient(circle at 6% 68%, #cffaff 1px, #448aff66 2px, transparent 7px),
    radial-gradient(circle at 37% 79%, #fff 1px, #77caff55 2px, transparent 5px),
    radial-gradient(circle at 73% 66%, #c3eeff 1px, #559aff66 2px, transparent 6px);
}

@media (prefers-reduced-motion: no-preference) {
  .case-scene {
    animation: scene-focus 14s ease-in-out infinite alternate;
  }

  .cases-banner::before {
    animation: starlight 7s ease-in-out infinite alternate;
  }

  .cases-banner::after {
    animation: starlight 4.5s ease-in-out -3s infinite alternate-reverse;
  }
}

@keyframes scene-focus {
  from {
    transform: scale(1);
  }

  to {
    transform: scale(1.035);
  }
}

@keyframes starlight {
  from {
    opacity: .26;
    transform: translateY(4px);
  }

  to {
    opacity: .68;
    transform: translateY(-5px);
  }
}

.headline-part {
  display: inline-block;
}

.headline-part:last-child {
  color: #92d7ff;
}

.browse {
  display: inline-block;
  color: #b3e4ff;
  margin-top: 24px;
  font-weight: 600;
}

.directory-head {
  display: block;
  margin: 16px 0 20px;
}

.directory-head h2 {
  font-size: clamp(24px, 2vw, 34px);
  margin: 0;
}

.directory-head p {
  color: #506580;
  font-size: 15px;
  margin: 0;
}

.project-title {
  color: #122d51;
  margin: 0;
  font-size: clamp(17px, 1.25vw, 20px);
  line-height: 1.45;
  text-wrap: balance;
}

.delivery-intro {
  color: #c4d3ea;
  margin: 16px auto 0;
  line-height: 1.7;
}

@media (max-width: 1000px) {
  .cases-banner.channel-banner {
    padding-block: calc(var(--header-height) + 44px) 64px;
  }
}

@media (min-width: 761px) and (max-aspect-ratio: 3/2) {
  .case-scene {
    mask-image: linear-gradient(90deg, transparent 35%, #0004 57%, black 78%);
  }

  .headline-part {
    display: block;
  }

  .cases-banner :deep(.page-banner-desc) {
    max-width: 50%;
  }
}

@media (max-width: 760px) {
  .cases-banner.channel-banner {
    padding-bottom: clamp(250px, 70vw, 370px);
  }

  .case-scene {
    top: auto;
    height: clamp(310px, 88vw, 460px);
    object-position: right bottom;
    mask-image: linear-gradient(transparent, black 36%);
    transform-origin: 80% bottom;
  }

  .headline-part {
    display: block;
    font-size: min(1em, 10vw);
  }
}

button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
}

button:focus-visible {
  outline: 3px solid #3587ff;
  outline-offset: 3px;
}

svg {
  width: 1em;
  height: 1em;
}

.screens>section.directory {
  justify-content: flex-start;
  padding-top: calc(var(--header-height) + 8px);
}

@media (max-width: 1000px) {
  .screens>section.directory {
    padding-top: 8px;
  }
}

.directory .container {
  max-width: 1200px;
  color: #16345d;
}

.filters {
  position: sticky;
  top: calc(var(--header-height) + 8px);
  z-index: 2;
  box-shadow: 0 0 0 8px white;
}

.filters {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: #f4f7fc;
  border-radius: 14px;
  padding: 6px;
}

.filters button {
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: 10px 0;
  color: #526681;
  font-size: 15px;
  border-radius: 10px;
}

.filters svg {
  font-size: 26px;
}

.filters button:hover,
.filters button[aria-pressed=true] {
  color: #105ed5;
  background: white;
  box-shadow: 0 3px 12px #17467d0e;
}

.filters button[aria-pressed=true] {
  font-weight: 700;
}

.notice {
  text-align: center;
  font-size: 13px;
  color: #61748e;
  margin: 16px 0;
}

.cards,
.reasons {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 22px;
  background: white;
  border: 1px solid #dae4f0;
  border-radius: 14px;
}

.mark {
  position: absolute;
  top: 16px;
  right: 16px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 9%, white);
  font-size: 19px;
}

.client {
  margin: 6px 0 10px;
  font-size: 14px;
  color: #506580;
}

.summary {
  margin: 0;
  flex: 1;
  font-size: 15px;
  line-height: 1.7;
  color: #506580;
  text-align: left;
  width: 100%;
}

.tags {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  padding-right: 38px;
  margin-bottom: 16px;
}

.tags span {
  font-size: 12px;
  padding: 4px 7px;
  color: #365c90;
  background: #f0f5fc;
  border-radius: 5px;
}



.reasons-section {
  --screen-width: min(93%, 1480px);
}

.reasons-section>.container {
  position: relative;
  z-index: 1;
}

.reasons-section::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: url("/website/wave.webp") center bottom / cover no-repeat;
  opacity: .26;
  mask-image: linear-gradient(to top, #000 0%, #000 14%, transparent 74%);
}

.reasons-deco {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.reasons-ribbons {
  position: absolute;
  inset: 0;
  opacity: .24;
}

.reasons-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(96px);
}

.reasons-glow-a {
  width: 460px;
  height: 460px;
  left: -140px;
  top: -120px;
  background: #1a5ad4;
  opacity: .34;
}

.reasons-glow-b {
  width: 520px;
  height: 520px;
  right: -160px;
  bottom: -160px;
  background: #0d8fd6;
  opacity: .26;
}

.reasons {
  grid-template-columns: repeat(3, 1fr);
  max-width: none;
  margin: auto;
  text-align: center;
  color: white;
  gap: clamp(36px, 5vh, 60px) clamp(28px, 4vw, 72px);
}

.reasons>div {
  position: relative;
}

.reasons svg {
  color: #51def4;
  font-size: 38px;
  filter: drop-shadow(0 0 14px #51def466);
}

.reasons h3 {
  margin: 14px 0 10px;
  font-size: 22px;
  letter-spacing: .02em;
}

.reasons p {
  max-width: 22em;
  margin: 0 auto;
  font-size: 16px;
  color: #c4d3ea;
  line-height: 1.75;
  text-wrap: balance;
}

@media (min-width: 1001px) and (max-height: 820px) {
  .card {
    padding: 14px;
  }

  .tags {
    margin-bottom: 12px;
  }

  .notice {
    margin: 10px 0;
  }
}

@media (max-width: 1000px) {

  .cards,
  .reasons {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .directory-head {
    gap: 6px;
  }



  .filters {
    grid-template-columns: repeat(4, 1fr);
    top: var(--header-height);
  }

  .filters button {
    font-size: clamp(12px, 3vw, 14px);
    padding-inline: 0;
  }

  .cards {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .card {
    padding: 18px;
  }

  .summary {
    font-size: 14px;
  }

  .reasons {
    gap: 28px 14px;
  }

  .reasons p {
    font-size: 14px;
  }

  .reasons h3 {
    font-size: 17px;
  }
}
</style>
