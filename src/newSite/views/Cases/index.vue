<template>
  <PageBanner class="cases-banner" label="CUSTOMER STORIES" title="客户案例"
    intro="从本土市场到全球舞台，携手不同行业的客户与合作伙伴，融合人工智能、营销科技与行业经验，共同探索企业数字化转型与业务增长的新路径。">
    <template #backdrop>
      <img class="case-scene" src="/website/industry.webp" alt="" fetchpriority="high" />
    </template>
    <template #headline>与客户同行，<br>创造真实价值</template>
    <div class="banner-actions">
      <RouterLink class="btn btn-lg btn-primary" to="#applications">探索客户案例</RouterLink>
    </div>
  </PageBanner>

  <section id="applications" class="section section-white directory" aria-label="客户案例库">
    <div ref="directory" class="container">
      <header class="directory-head reveal">
        <div class="sec-tag">SUCCESS STORIES</div>
        <h2>汇聚行业实践，见证创新价值</h2>
        <span class="directory-rule" aria-hidden="true"></span>
        <p>从全球市场拓展到数字化经营，从智能内容生产到可信传播，探索人工智能与营销科技在不同行业中的应用实践。</p>
      </header>
      <div class="directory-bar reveal">
        <div ref="filterBar" class="filters" role="group" aria-label="按行业筛选">
          <button v-for="filter in filters" :key="filter.name" type="button" :aria-pressed="industry === filter.name"
            @click="selectIndustry(filter.name)">{{ filter.solution === "global" ? "全球化与出海" : filter.name }}</button>
        </div>
        <p class="notice" aria-live="polite">共 <b>{{ visibleCases.length }}</b> 个案例</p>
      </div>
      <div class="cards">
        <button v-for="item in visibleCases" :key="item.title" type="button" class="card reveal"
          :style="{ '--accent': item.color }" :aria-expanded="active === item"
          :aria-label="item.headline + '，' + item.clientType"
          :aria-describedby="active === item ? 'details-' + item.displayOrder : undefined"
          @pointerenter="$event.pointerType === 'mouse' && (active = item)"
          @pointerleave="$event.pointerType === 'mouse' && closeCard(item)" @click="toggleCard($event, item)"
          @blur="closeCard(item)" @keydown.esc="closeCard(item)">
          <span class="card-front" :aria-hidden="active === item">
            <span class="project-title">{{ item.headline }}</span>
            <span class="client">{{ item.clientType }}</span>
          </span>
          <span class="card-back" :id="'details-' + item.displayOrder" :aria-hidden="active !== item">
            <span class="summary">{{ item.summary }}</span>
            <span class="features"><strong>应用能力</strong>{{ item.features }}</span>
          </span>
        </button>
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
        <div class="sec-tag cyan">SERVICE EXCELLENCE</div>
        <h2 class="sec-title">以专业服务，<span class="hl">成就客户成功</span></h2>
        <p class="delivery-intro">从业务洞察、方案规划到项目实施与持续运营，融合技术、产品与行业服务能力，为企业提供贯穿项目全生命周期的专业支持。</p>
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
    <PageContact eyebrow="PARTNER WITH US" title="携手同行，共创商业新价值" desc="从业务需求到创新实践，携手探索适合您的产品与解决方案，让技术创新成为推动企业发展的持续动力。"
      primary-text="咨询解决方案" :primary-to="consultLink" secondary-text="探索行业方案" :secondary-to="solutionLink" />
  </PageClosing>

</template>

<script setup>
import { computed, ref, shallowRef, watch } from "vue";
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
const orderedCases = [...cases].sort((a, b) => a.displayOrder - b.displayOrder);
const visibleCases = computed(() => industry.value === filters[0].name
  ? orderedCases : orderedCases.filter(item => item.industry === industry.value));
const active = shallowRef(null);
watch(industry, () => { active.value = null; });
function closeCard(item) {
  if (active.value === item) active.value = null;
}
function toggleCard(event, item) {
  if (event.pointerType === "mouse" && event.detail) return;
  active.value = active.value === item ? null : item;
}
const reasons = [
  { icon: Search, title: "业务洞察", text: "深入了解企业发展目标、业务现状与核心需求，明确项目方向与优先事项。" },
  { icon: Document, title: "方案规划", text: "融合行业经验与产品能力，制定契合企业实际需求的解决方案与实施计划。" },
  { icon: CircleCheck, title: "场景验证", text: "围绕关键业务场景开展试点验证，通过实际应用反馈优化方案设计。" },
  { icon: SetUp, title: "项目实施", text: "协同推进系统部署、数据对接与业务配置，确保各环节有序衔接。" },
  { icon: Reading, title: "培训与验收", text: "提供面向不同岗位的应用培训，依据项目目标与验收标准完成交付。" },
  { icon: Service, title: "持续运营", text: "结合业务数据与客户反馈，持续优化产品应用与运营策略。" },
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

.directory {
  background:
    radial-gradient(ellipse 42% 46% at 98% 14%, #d5e7ff 0%, transparent 70%),
    radial-gradient(ellipse 52% 40% at 4% 74%, #d9eaff 0%, transparent 72%),
    radial-gradient(ellipse 74% 34% at 52% 102%, #cfe5ff 0%, transparent 76%),
    linear-gradient(180deg, #fbfdff 0%, #f4f8ff 58%, #eaf3ff 100%);
}

.directory::before {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 34%;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 18% 62%, #ffffff 1.4px, transparent 2.8px) 0 0 / 118px 96px,
    radial-gradient(circle at 72% 34%, #ffffffcc 1px, transparent 2.4px) 0 0 / 163px 131px,
    radial-gradient(ellipse 72% 56% at 50% 108%, #ffffff 0%, #cfe7ff77 42%, transparent 76%);
  mask-image: linear-gradient(to top, #000 0%, #000a 55%, transparent 100%);
}

.directory-head {
  display: block;
  margin: 0 0 18px;
}

.directory-head h2 {
  font-size: clamp(28px, 2.6vw, 38px);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: .01em;
  color: #0c2748;
  margin: 0;
}

.directory-rule {
  position: relative;
  display: block;
  width: 100%;
  height: 1px;
  margin: 16px 0 14px;
  background: linear-gradient(90deg, #c2d3e8, #d3e0f0 78%, #c7d7ec);
}

.directory-rule::after {
  content: "";
  position: absolute;
  right: 2.4%;
  top: 50%;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #2f6fd6;
  transform: translateY(-50%);
}

.directory-head p {
  color: #5b6d85;
  font-size: 16px;
  margin: 0;
}

.project-title {
  color: #10233f;
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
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
  --screen-width: min(96%, 1680px);
  justify-content: flex-start;
  padding-top: calc(var(--header-height) + 8px);
}

@media (min-width: 1001px) {
  .directory>.container {
    display: flex;
    flex-direction: column;
    margin-block: auto;
  }

  .directory .cards {
    flex: 1;
    min-height: 0;
    align-content: center;
    row-gap: clamp(26px, 4.6vh, 46px);
    column-gap: clamp(20px, 2vw, 32px);
  }
}

@media (max-width: 1000px) {
  .screens>section.directory {
    padding-top: 8px;
  }
}

.directory .container {
  color: #16345d;
}

.directory-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin: 20px 0 24px;
  border-bottom: 1px solid #d7e4f4;
}

.filters {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2.4vw, 34px);
  flex-wrap: wrap;
}

.filters button {
  position: relative;
  padding: 0 0 11px;
  color: #6a7c95;
  font-size: 16px;
  white-space: nowrap;
  transition: color .2s ease;
}

.filters button:hover {
  color: #1b64d6;
}

.filters button[aria-pressed=true] {
  color: #1b64d6;
  font-weight: 700;
}

.filters button[aria-pressed=true]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: #1b64d6;
}

.notice {
  font-size: 15px;
  color: #61748e;
  margin: 0 0 11px;
  white-space: nowrap;
}

.notice b {
  color: #16345d;
  font-weight: 700;
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 18px;
}

.card {
  display: grid;
  text-align: left;
  min-height: clamp(190px, 24vh, 260px);
  padding: clamp(16px, 1.5vw, 26px);
  border: 1px solid #dce8fa;
  border-radius: 16px;
  font: inherit;
  background: white;
  box-shadow: 0 10px 32px -12px #28569938;
  cursor: pointer;
  transition: box-shadow .2s;
}

.card:focus-visible {
  outline: 3px solid #2872da;
  outline-offset: 3px;
}

.card-front,
.card-back {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
}

.card [aria-hidden="true"] {
  visibility: hidden;
}

.client {
  font-size: 14px;
  color: #526987;
}

.client::before {
  content: "";
  display: block;
  width: 34px;
  height: 2px;
  margin-bottom: 14px;
  background: var(--accent);
}

.card[aria-expanded="true"] {
  background: #102f61;
  box-shadow: 0 12px 34px -10px #153f7955;
}

.summary {
  color: white;
  font-size: 15px;
  line-height: 1.7;
}

.features {
  color: #dbeaff;
  font-size: 13px;
  line-height: 1.65;
}

.features strong {
  display: block;
  color: #efc982;
  margin-bottom: 3px;
}

@media (prefers-reduced-motion: no-preference) {
  .card [aria-hidden="false"] {
    animation: case-in .2s ease-out;
  }

  @keyframes case-in {
    from {
      opacity: .4;
      transform: translateY(4px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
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
  display: grid;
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

@media (min-width: 1001px) and (max-width: 1180px) {
  .screens>section.directory {
    --screen-width: min(98%, 1680px);
  }

  .directory-head {
    margin-bottom: 12px;
  }

  .directory-rule {
    margin: 12px 0 10px;
  }

  .directory-bar {
    margin: 12px 0 12px;
  }

  .card {
    padding: 14px 16px;
  }

  .project-title {
    font-size: 19px;
  }
}

@media (max-width: 1000px) {

  .cards,
  .reasons {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .directory-bar {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .filters {
    gap: 16px;
    width: 100%;
  }

  .filters button {
    font-size: 12px;
    padding-bottom: 9px;
  }

  .notice {
    margin: 0;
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
