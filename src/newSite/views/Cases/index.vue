<template>
  <PageBanner class="cases-banner" label="CUSTOMER CASES" title="客户案例"
    intro="从本土经营到全球市场，了解不同行业的企业如何借助 AI 提升营销效率、拓展市场、改善经营管理。">
    <template #backdrop>
      <img class="case-scene" src="/website/industry.webp" alt="" fetchpriority="high" />
    </template>
    <template #headline><span class="headline-part">探索 AI 在</span><span
        class="headline-part">不同行业的应用实践</span></template>
  </PageBanner>

  <section class="section section-white directory" aria-label="客户案例库">
    <div ref="directory" class="container">
      <div ref="filterBar" class="filters" role="group" aria-label="按行业筛选">
        <button v-for="filter in filters" :key="filter.name" type="button" :aria-pressed="industry === filter.name"
          @click="selectIndustry(filter.name)">
          <component :is="filter.icon" aria-hidden="true" />{{ filter.name }}
        </button>
      </div>
      <p class="notice" aria-live="polite">共 {{ visibleCases.length }} 个行业应用示例 · 以下场景仅用于演示，不代表实际合作。</p>
      <div class="cards">
        <button v-for="item in visibleCases" :key="item.client" type="button" class="card"
          :style="{ '--accent': item.color }" aria-haspopup="dialog" @click="openCase(item)">
          <span class="mark" aria-hidden="true">
            <component :is="item.icon" />
          </span>
          <strong>{{ item.client }}</strong>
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
    <PageContact title="下一个增长故事，从您开始" desc="预约专属顾问，获取适合您企业的数智化解决方案。" primary-text="预约咨询" primary-to="/contact.html#book"
      secondary-text="查看解决方案" secondary-to="/solutions.html" />
  </PageClosing>

  <Teleport to="body">
    <dialog class="case-modal" ref="dialog" aria-labelledby="case-title" @click.self="dialog.close()"
      @close="selected = null">
      <div v-if="selected" class="detail">
        <button class="dismiss" type="button" aria-label="关闭案例" autofocus @click="dialog.close()">
          <Close />
        </button>
        <strong>{{ selected.client }} · 行业场景示例</strong>
        <h2 id="case-title">{{ selected.title }}</h2>
        <h3>客户背景</h3>
        <p>{{ selected.background }}</p>
        <h3>业务挑战</h3>
        <p>{{ selected.problem }}</p>
        <h3>解决方案</h3>
        <p>{{ selected.solution }}</p>
        <h3>预期价值</h3>
        <p>{{ selected.value }}</p>
        <h3>相关产品与能力</h3>
        <p>{{ selected.features }}</p>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, ref, shallowRef } from "vue";
import {
  Grid, Connection, Van, ShoppingBag, OfficeBuilding, Location, Right, Close,
  ChatDotRound, DataAnalysis, Tickets, Ship, SetUp, Shop, Document, MapLocation,
  Link, Cpu, Platform, Lock, TrendCharts, Service,
} from "@element-plus/icons-vue";
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const operators = [
  {
    name: "某省级通信运营商",
    title: "让各地营业厅讲清同一款套餐",
    problem: "省公司推出新套餐，各地市要分别制作海报、短视频和店员问答。资费一变，旧版物料就容易被误用。",
    solution: "省公司统一审核资费和优惠条款。各地市通过可信内容工场生成不同渠道的宣传材料，保留统一条款，按当地活动补充门店信息，审核后分发。",
    value: "减少地市团队重复制作的工作，让客户在线上咨询和到店办理时听到一致的资费说明。",
  },
  {
    name: "某通信运营商客服中心",
    title: "把每笔 AI 用量算到具体项目",
    problem: "客服、营销和政企应用共用多种 AI 模型。月度账单只有总额，项目负责人很难判断哪项服务超出预算。",
    solution: "通过成本管理网关按客户、应用和模型记录用量，根据各项目的计费规则生成费用明细，与业务系统账单逐项核对，标出差异。",
    value: "财务可以直接追查账单差异，业务团队也能根据实际成本调整项目报价和预算。",
  },
];

const stories = [
  {
    name: "出海制造", topic: "海外展会获客",
    title: "让一次参展成为全年获客的起点",
    problem: "展会上收了不少名片，展后却很难把买家和意向产品一一对应。错过展会的海外客户也不容易找到产品资料。",
    solution: "用智站通搭建多语言产品页，买家扫码即可查看参数、提交询价。增长闭环云按区域分配询盘，展后再根据海外买家在 AI 搜索中的常见问题补充选型指南。",
    value: "销售能带着具体需求回访买家，展会产品页也能长期承接海外询盘。",
    features: "60+ 语种建站 · AI 搜索优化 · 询盘跟进",
  },
  {
    name: "实体制造", topic: "线索归集与销售跟进",
    title: "把分散的询盘交到合适的销售手里",
    problem: "官网、直播间和经销商都在收集询盘。同一客户可能被反复联系，新的采购需求却迟迟没人跟进。",
    solution: "用增长闭环云汇总各渠道询盘，核对重复记录，按区域和产品分配负责人。对超时未处理的询盘提醒跟进，必要时重新分配。",
    value: "销售接手时能看到完整咨询记录，主管也能及时发现无人跟进的商机。",
    features: "多渠道线索归集 · 自动分配 · 跟进提醒",
  },
  {
    name: "消费零售", topic: "品牌内容批量制作",
    title: "一份新品资料，做出各渠道需要的内容",
    problem: "新品上市前，电商、门店和短视频团队各自改稿，反复核对卖点、价格和品牌用语。",
    solution: "把审核过的产品资料和品牌规范放入可信内容工场，用智文、智图和智视分别生成商品介绍、门店海报和短视频，统一审核后发布。",
    value: "各渠道可以同步准备上新，减少重复改稿，也降低不同版本宣传信息不一致的风险。",
    features: "文案生成 · 品牌视觉模板 · 短视频制作",
  },
  {
    name: "政企宣传", topic: "政策解读与分众传播",
    title: "同一份政策，让不同读者各取所需",
    problem: "一份申报通知往往包含多个附件。企业想知道能否申报，窗口人员则需要准确回答材料和办理流程问题。",
    solution: "从原文提取适用对象、期限和材料要求，分别生成企业申报指南、窗口问答和公众号简讯。经办人对照原文审核，保留修改与发布记录。",
    value: "企业能更快找到适用条款，窗口人员解答问题时也有原文可查。",
    features: "政策要点提取 · 多版本解读 · 审核留痕",
  },
  {
    name: "通信运营商", topic: "行业应用结算",
    title: "从模型调用到行业应用结算",
    problem: "同一套 AI 服务交付给多家企业，有的按月签约，有的按实际用量付费。结算时，各方常要反复核对明细。",
    solution: "按企业和应用汇总模型调用记录，区分套餐内用量和超额部分。依据合同生成结算清单，再与运营商计费系统核对。",
    value: "客户能看懂超额费用从何而来，渠道经理处理账单异议时也能快速定位对应记录。",
    features: "用量计量 · 套餐核算 · 账单核对",
  },
  {
    name: "本土服务品牌", topic: "AI 搜索优化（GEO）",
    title: "在 AI 搜索时代被看见",
    problem: "顾客通过 AI 比较服务商时，品牌很少被提及。即使出现，服务范围和价格说明也可能已经过时。",
    solution: "用全栈 GEO 智擎跟踪品牌在选购、对比等问题中的表现，查看 AI 引用了哪些网页，再补齐官网上的服务说明、价格条件和常见问答，定期复查。",
    value: "团队能判断哪些内容值得优先更新，帮助潜在客户在比较服务时获得准确的品牌信息。",
    features: "14+ AI 引擎监测 · 引用来源分析 · 品牌提及追踪",
  },
];
const filters = [
  { name: "全部案例", icon: Grid },
  { name: "通信运营商", icon: Connection },
  { name: "制造业出海", icon: Van },
  { name: "消费零售", icon: ShoppingBag },
  { name: "政企机构", icon: OfficeBuilding },
  { name: "生活服务", icon: Location },
];

const cases = [
  {
    ...stories[5], client: "某本地服务品牌", industry: "生活服务", service: "AI 搜索优化",
    icon: MapLocation, color: "#008668",
    background: "品牌在多个城市提供服务，顾客常用 AI 搜索比较服务范围和价格。",
    summary: "追踪 AI 搜索引用的网页，找出需要更新的服务信息。",
  },
  {
    ...stories[0], client: "某装备制造企业", industry: "制造业出海", service: "海外获客",
    icon: Ship, color: "#375acc",
    background: "企业通过海外展会拓展市场，销售团队按地区跟进不同语言的买家。",
    summary: "用多语言产品页承接展会询盘，让海外买家离开展台后也能询价。",
  },
  {
    ...stories[1], client: "某工业设备厂商", industry: "制造业出海", service: "线索管理",
    icon: SetUp, color: "#387195",
    background: "销售团队同时接收官网、直播间和经销商转来的采购需求。",
    summary: "汇总多个渠道的询盘，按区域分配销售，减少漏跟和重复联系。",
  },
  {
    ...stories[2], client: "某连锁零售品牌", industry: "消费零售", service: "内容制作",
    icon: Shop, color: "#d47922",
    background: "品牌定期推出新品，需要线上商城和线下门店同步开展推广。",
    summary: "用同一份新品资料制作商品介绍、门店海报和短视频。",
  },
  {
    ...operators[0], client: "某省级通信运营商", industry: "通信运营商", service: "可信内容",
    icon: ChatDotRound, color: "#155ed7", features: "可信内容工场 · 多渠道物料制作 · 发布审核",
    background: "省公司负责制定套餐规则，各地市团队负责推广和门店培训。",
    summary: "统一套餐资费说明，让各地营业厅更快制作海报和销售问答。",
  },
  {
    ...operators[1], client: "某通信运营商客服中心", industry: "通信运营商", service: "数智经营",
    icon: DataAnalysis, color: "#008d94", features: "成本管理网关 · 模型用量统计 · 项目对账",
    background: "多个项目共用 AI 模型服务，财务和业务团队需要按项目管理预算。",
    summary: "按项目核算 AI 服务费用，帮业务团队查清预算花在哪里。",
  },
  {
    ...stories[4], client: "某运营商政企事业部", industry: "通信运营商", service: "应用结算",
    icon: Tickets, color: "#d94857",
    background: "面向企业客户提供 AI 服务，合同包含包月和按量计费等多种结算方式。",
    summary: "为企业客户生成分项账单，让套餐用量和额外费用一目了然。",
  },
  {
    ...stories[3], client: "某政务服务中心", industry: "政企机构", service: "政策解读",
    icon: Document, color: "#7255bf",
    background: "中心负责发布企业申报通知，并为窗口工作人员提供办事指引。",
    summary: "把申报通知整理成企业办事指南和窗口问答，让政策更易读。",
  },
];
const industry = ref(filters[0].name);
const directory = ref(null);
const filterBar = ref(null);
function selectIndustry(name) {
  if (industry.value === name) return;
  const delta = directory.value.getBoundingClientRect().top - filterBar.value.getBoundingClientRect().top;
  if (delta < 0) window.scrollBy({ top: delta, behavior: "instant" });
  industry.value = name;
}
const visibleCases = computed(() => industry.value === filters[0].name
  ? cases : cases.filter(item => item.industry === industry.value));
const selected = shallowRef(null);
const dialog = ref(null);
async function openCase(item) {
  selected.value = item;
  await nextTick();
  dialog.value.showModal();
}

const reasons = [
  { icon: Link, title: "全链路覆盖", text: "从内容发布到销售跟进，随时查看商机进展。" },
  { icon: Cpu, title: "技术实力", text: "监测 AI 应用的运行状态，帮助团队及时排查异常。" },
  { icon: Platform, title: "全球化能力", text: "用多语言网站和本地化内容触达海外买家。" },
  { icon: Lock, title: "安全可信", text: "按岗位设置访问权限，保留审核和操作记录。" },
  { icon: TrendCharts, title: "数据驱动", text: "对比渠道投入、询盘和成交情况，优化预算分配。" },
  { icon: Service, title: "持续服务", text: "从需求梳理到试点验收，分阶段推进项目落地。" },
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
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
  pointer-events: none;
  z-index: -2;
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
  grid-template-columns: repeat(6, 1fr);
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
  .filters {
    grid-template-columns: repeat(3, 1fr);
  }

  .filters button {
    font-size: 14px;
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
