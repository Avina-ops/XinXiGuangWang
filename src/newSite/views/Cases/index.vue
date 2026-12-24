<template>
  <PageBanner class="cases-banner" label="CUSTOMER CASES" title="客户案例"
    intro="以技术创新驱动业务增长，以行业实践创造客户价值。从客户真实需求出发，依托 AI 全域增长平台，将技术能力落地于企业经营场景，助力客户提效降本，探索更多增长可能。">
    <template #backdrop>
      <img class="case-scene" src="/website/industry.webp" alt="" fetchpriority="high" />
    </template>
    <template #headline><span>与客户同行，让增长看得见</span></template>
    <RouterLink class="browse" to="#applications">查看全部客户案例 ↓</RouterLink>
  </PageBanner>

  <section id="applications" class="section section-white directory" aria-label="客户案例库">
    <div ref="directory" class="container">
      <header class="directory-head">
        <h2>客户案例</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p>按行业查找相似项目，了解客户遇到的难题、实施过程和交付内容。</p>
      </header>
      <div ref="filterBar" class="filters" role="group" aria-label="按行业筛选">
        <button v-for="filter in filters" :key="filter.name" type="button" :aria-pressed="industry === filter.name"
          @click="selectIndustry(filter.name)">
          <component :is="filter.icon" aria-hidden="true" />{{ filter.name }}
        </button>
      </div>
      <p class="notice" aria-live="polite">共 {{ visibleCases.length }} 个案例</p>
      <div class="cards">
        <button v-for="item in visibleCases" :key="item.client" type="button" class="card"
          :style="{ '--accent': item.color }" aria-haspopup="dialog" @click="openCase(item)">
          <span class="mark" aria-hidden="true">
            <component :is="item.icon" />
          </span>
          <strong>{{ item.client }}</strong>
          <span class="project-title">{{ item.title }}</span>
          <span class="summary">{{ item.summary }}</span>
          <span class="tags"><span>{{ item.industry }}</span><span>{{ item.service }}</span>
            <Right aria-hidden="true" />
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
        <div class="sec-tag cyan">CUSTOMER VALUE</div>
        <h2 class="sec-title">为什么选择<span class="hl">新熙科技？</span></h2>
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
    <PageContact title="下一个增长故事，从您开始" desc="告诉我们您想改善的业务环节，一起梳理现有流程，确定适合先试用的产品。" primary-text="预约专属咨询"
      primary-to="/contact.html#book" secondary-text="查看行业解决方案" secondary-to="/solutions.html" />
  </PageClosing>

  <Teleport to="body">
    <dialog class="case-modal" ref="dialog" aria-labelledby="case-title" @click.self="dialog.close()"
      @close="selected = null">
      <div v-if="selected" class="detail">
        <button class="dismiss" type="button" aria-label="关闭案例" autofocus @click="dialog.close()">
          <Close />
        </button>
        <strong>{{ selected.industry }} · {{ selected.client }}</strong>
        <h2 id="case-title">{{ selected.title }}</h2>
        <h3>客户背景</h3>
        <p>{{ selected.background }}</p>
        <h3>业务挑战</h3>
        <p>{{ selected.problem }}</p>
        <h3>项目实施</h3>
        <p>{{ selected.solution }}</p>
        <h3>核心交付示例</h3>
        <p>{{ selected.delivery }}</p>
        <h3>预期价值</h3>
        <p>{{ selected.value }}</p>
        <h3>相关产品与能力</h3>
        <p>{{ selected.features }}</p>
        <div class="case-actions">
          <RouterLink class="btn btn-primary" :to="destinations.contact" @click="dialog.close()">咨询同类项目 →</RouterLink>
          <RouterLink :to="destinations.solution" @click="dialog.close()">查看相关解决方案 →</RouterLink>
        </div>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, ref, shallowRef } from "vue";
import { useRoute } from "vue-router";
import {
  Right, Close,
  Link, Cpu, Platform, Lock, TrendCharts, Service,
} from "@element-plus/icons-vue";
import { cases, filters } from "./cases";
import CaseRibbons from "./CaseRibbons.vue";
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const route = useRoute();
const industry = ref(filters.find(f => f.solution && f.solution === route.query.solution)?.name ?? filters[0].name);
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
const selected = shallowRef(null);
const destinations = computed(() => {
  const { solution, sector } = filters.find(f => f.name === selected.value.industry);
  return {
    solution: solution ? '/solutions.html#' + solution : '/solutions.html?sector=' + sector + '#industries',
    contact: { path: '/contact.html', query: { solution, sector, project: selected.value.title }, hash: '#book' },
  };
});
const dialog = ref(null);
async function openCase(item) {
  selected.value = item;
  await nextTick();
  dialog.value.showModal();
  dialog.value.scrollTop = 0;
}

const reasons = [
  { icon: Link, title: "从询盘到销售跟进", text: "销售接手询盘时，能看到客户从哪里来、问过什么产品，以及上一次沟通的内容。" },
  { icon: Cpu, title: "AI 用量与成本核算", text: "多个项目共用模型时，可按应用查用量，按项目核对费用，找出预算变化的原因。" },
  { icon: Platform, title: "多语言产品展示", text: "外贸团队用一份规格书准备多语言产品页，逐项核对型号、参数和计量单位。" },
  { icon: Lock, title: "内容审核与追溯", text: "资费或政策有调整时，编辑可以查到稿件引用的版本、修改意见和审核记录。" },
  { icon: TrendCharts, title: "渠道效果对比", text: "把官网和展会的询盘、报价与成交记录放在一起，判断哪些渠道带来了有效商机。" },
  { icon: Service, title: "试点与验收", text: "以询盘分配为例，先选一个区域试用，再和销售逐项确认分配规则、超时提醒和跟进记录。" },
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
  color: var(--accent);
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
}

.case-actions {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  margin-top: 22px;
}

.case-actions a:last-child {
  color: #145ed7;
  font-weight: 600;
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
  align-items: center;
  padding: 24px 20px 18px;
  background: white;
  border: 1px solid #dae4f0;
  border-radius: 14px;
  transition: transform .2s, box-shadow .2s, border-color .2s;
}

.card:hover {
  border-color: #92bcff;
  box-shadow: 0 12px 28px #153b7214;
}

@media (prefers-reduced-motion: no-preference) {
  .card:hover {
    transform: translateY(-4px);
  }
}

.mark {
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 9%, white);
  font-size: 34px;
}

.card strong {
  margin: 12px 0 8px;
  font-size: 20px;
}

.summary {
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
  width: 100%;
  margin-top: 18px;
}

.tags span {
  font-size: 12px;
  padding: 4px 7px;
  color: #365c90;
  background: #f0f5fc;
  border-radius: 5px;
}

.tags svg {
  margin-left: auto;
  color: #1463de;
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

:global(html:has(dialog[open].case-modal)) {
  overflow: hidden;
}

dialog {
  margin: auto;
  padding: 0;
  border: none;
  border-radius: 18px;
  width: min(640px, 92vw);
  max-height: 85dvh;
  overscroll-behavior: contain;
  color: #17345e;
}

dialog::backdrop {
  background: #061a3b99;
}

.detail {
  padding: clamp(22px, 4vw, 40px);
}

.dismiss {
  float: right;
  display: grid;
  place-items: center;
  font-size: 21px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #eff5ff;
}

.detail strong {
  color: #145ed7;
  font-size: 14px;
}

.detail h2 {
  margin-top: 14px;
  font-size: clamp(21px, 3vw, 26px);
}

.detail h3 {
  font-size: 16px;
  margin: 18px 0 4px;
}

.detail p {
  color: #47617e;
  line-height: 1.75;
  font-size: 15px;
}

@media (min-width: 1001px) and (max-height: 820px) {
  .card {
    padding: 14px;
  }

  .mark {
    width: 48px;
    height: 48px;
    font-size: 26px;
  }

  .tags,
  .card strong {
    margin-top: 8px;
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

  .project-title,
  .summary {
    grid-column: 2;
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
    display: grid;
    grid-template-columns: 48px 1fr;
    gap: 6px 14px;
    padding: 18px;
    text-align: left;
  }

  .mark {
    grid-row: 1 / 3;
    align-self: start;
    width: 48px;
    height: 48px;
    font-size: 26px;
  }

  .card strong {
    margin: 0;
    font-size: 17px;
  }

  .summary {
    font-size: 14px;
  }

  .tags {
    grid-column: 2;
    margin-top: 4px;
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
