<template>
  <!-- 首屏 -->
  <section class="hero night" id="hero">
    <div class="container hero-layout">
      <div class="hero-content">
        <div class="geo-brand">
          <h1 class="geo-wordmark">新熙 <strong>GEO</strong></h1>
          <div class="hero-kicker" lang="en">Agentic MarTech</div>
          <p class="geo-promise"><span>让世界看见你 让增长可衡量</span></p>
          <p class="geo-platform">面向全球与本土市场的 AI 全域增长平台，以 AI 搜索营销、智能内容生产与数智化经营，<br>帮助企业提升品牌曝光、获取更多有效询盘，让每一次营销投入和商机进展都有迹可循
            AI 全域增长平台</p>
        </div>
        <!-- <p class="hero-sub">通过 AI 搜索营销、智能内容生产与数智化经营<br>帮助企业提升品牌曝光，获取更多有效询盘，让每一次营销投入和商机进展都有迹可循。</p> -->
      </div>
      <div class="hero-actions">
        <div class="hero-btns reveal">
          <RouterLink class="btn btn-primary btn-lg" to="/contact.html?topic=geo#book">申请免费 GEO 诊断
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </RouterLink>
          <RouterLink class="btn btn-outline-light btn-lg" to="/solutions.html">了解行业解决方案</RouterLink>
        </div>
      </div>
    </div>
    <div class="hero-stats">
      <div class="hero-stats-inner">
        <div class="hero-stat">
          <div class="hero-stat-num"><span>14</span>+</div>
          <div class="hero-stat-label"> 主流 AI 引擎覆盖</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>60</span>+</div>
          <div class="hero-stat-label">多语言建站支持</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>12</span> 款</div>
          <div class="hero-stat-label">标准化产品</div>
        </div>
      </div>
    </div>
  </section>

  <PainPoints />

  <section class="section section-white about-section" id="about">
    <div class="container identity">
      <div class="identity-intro reveal">
        <div class="sec-tag">WHO WE ARE</div>
        <h2>致力于成为一家在 AI 时代，为企业智慧经营与全域增长全面赋能的营销科技公司。</h2>
        <p class="intro-sub">从品牌曝光、内容生产到客户转化，让 AI 融入企业营销与经营的每一个关键环节</p>
      </div>

      <div class="capabilities">
        <div class="capability-list" role="group" aria-label="企业能力">
          <div v-for="(item, i) in capabilities" :key="item.name" class="capability-row reveal"
            :class="{ open: openIndex === i }">
            <button type="button" class="capability-row-head" :aria-expanded="openIndex === i"
              @pointerenter="$event.pointerType === 'mouse' && (openIndex = i)" @click="toggleCapability(i)">
              <span class="row-title">{{ item.name }}<small lang="en">{{ item.en }}</small></span>
              <span class="row-desc">{{ item.desc }}{{ item.detail }}</span>
              <span class="row-toggle" aria-hidden="true">{{ openIndex === i ? "−" : "+" }}</span>
            </button>
            <div v-show="openIndex === i" class="capability-row-detail">
              <div class="detail-tags">
                <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
              </div>
              <RouterLink class="btn btn-primary" :to="item.to">
                {{ item.action }} <span aria-hidden="true">→</span>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 旗舰产品 GEO -->
  <section id="geo" class="section section-dark">
    <div class="container featured">
      <div class="featured-intro reveal">
        <div class="sec-tag">FEATURED PRODUCT / XINXI GEO</div>
        <h2>让品牌在 AI 搜索中<br><span class="geo-h2-line">被看见、被推荐、被选择</span></h2>
        <p>新熙全栈 GEO 智擎监测品牌在主流 AI 搜索平台中的提及、引用与推荐表现，结合竞品分析、内容优化与持续复测，帮助企业提升品牌可见度。</p>
        <div class="metrics">
          <RouterLink to="/geo.html#avi">品牌可见度评估 <span>↗</span></RouterLink>
          <RouterLink to="/geo.html#monitor">AI 引用来源分析 <span>↗</span></RouterLink>
        </div>
        <div class="geo-actions">
          <RouterLink class="btn btn-primary" to="/geo.html">深入了解 GEO 营销</RouterLink>
          <RouterLink class="btn btn-outline-light" to="/contact.html?topic=geo#book">申请免费 GEO 诊断
          </RouterLink>
        </div>
      </div>
      <div class="geo-flow reveal" aria-label="GEO 营销四步流程">
        <svg class="geo-flow-curve" viewBox="0 0 720 320" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="geo-curve-stroke" x1="40" y1="0" x2="680" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stop-color="#3f8fe0" stop-opacity=".15" />
              <stop offset=".18" stop-color="#58b6ff" />
              <stop offset=".5" stop-color="#9beaff" />
              <stop offset=".82" stop-color="#58b6ff" />
              <stop offset="1" stop-color="#3f8fe0" stop-opacity=".15" />
            </linearGradient>
          </defs>
          <path class="geo-flow-path"
            d="M90 105C150 105 210 175 270 175C330 175 390 105 450 105C510 105 570 175 630 175" />
          <path class="geo-flow-path-flow"
            d="M90 105C150 105 210 175 270 175C330 175 390 105 450 105C510 105 570 175 630 175" />
          <g class="geo-flow-chevron" transform="translate(180 140) rotate(30.3)">
            <path d="M-7 -6 0.5 0 -7 6" />
          </g>
          <g class="geo-flow-chevron" transform="translate(360 140) rotate(-30.3)">
            <path d="M-7 -6 0.5 0 -7 6" />
          </g>
          <g class="geo-flow-chevron" transform="translate(540 140) rotate(30.3)">
            <path d="M-7 -6 0.5 0 -7 6" />
          </g>
        </svg>
        <template v-for="(step, i) in geoSteps" :key="step.name">
          <div class="geo-flow-node">
            <span class="geo-flow-icon" aria-hidden="true">
              <svg v-if="i === 0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" stroke-linejoin="round">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.4 15.4 21 21" />
              </svg>
              <svg v-else-if="i === 1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 3.5h8.5L19 8v12.5H6z" />
                <path d="M14.5 3.5V8H19" />
                <path d="M9 12.5h6M9 16.5h6" />
              </svg>
              <svg v-else-if="i === 2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M6.8 17.8a3.7 3.7 0 0 1 .3-7.35 5.2 5.2 0 0 1 9.9-1.1 3.75 3.75 0 0 1 .4 7.45" />
                <path d="M12 20v-7M9.3 15.2 12 12.5l2.7 2.7" />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 19.5V5M4 19.5h16" />
                <path d="m7.5 14.5 4-4 3 2.5 5-6" />
                <path d="M16.5 7h3v3" />
              </svg>
            </span>
            <strong class="geo-flow-title">{{ step.name }}</strong>
            <span class="geo-flow-desc">{{ step.question }}</span>
          </div>
        </template>
      </div>
    </div>
  </section>

  <!-- 产品矩阵 -->
  <section class="section section-light" id="products">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">PRODUCT PORTFOLIO</div>
        <h2 class="sec-title">三大业务云，12 款标准产品</h2>
        <p class="sec-desc">覆盖企业获客、内容生产与销售管理，支持单独使用或灵活组合，满足不同阶段的业务需求。</p>
      </div>
      <div class="cloud-directory">
        <div v-for="cloud in clouds" :key="cloud.id" class="cloud-band reveal">
          <div class="cloud-heading">
            <h3>{{ cloud.label.split(" · ")[1] }}</h3>
            <RouterLink :to="'/products.html#' + cloud.id">
              了解{{ categories[cloud.id] }}产品 <span aria-hidden="true">→</span>
            </RouterLink>
          </div>
          <ProductGrid :products="cloud.products" compact />
        </div>
      </div>
      <div class="reveal home-more">
        <RouterLink class="btn btn-outline" to="/products.html">查看全部产品
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 行业解决方案 -->
  <section id="solutions" class="section section-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">INDUSTRY SOLUTIONS</div>
        <h2 class="sec-title">多元行业，一体化 AI 增长方案</h2>
        <p class="sec-desc">面向不同行业与业务场景，从生产制造到消费零售，从本地服务到全球市场，新熙科技结合不同行业的业务特点，提供灵活、可落地的 AI 解决方案。</p>
      </div>
      <div class="solutions-frame">
        <div class="frame-lines" aria-hidden="true">
          <span class="frame-rail frame-rail--top"></span>
          <span class="frame-rail frame-rail--bottom"></span>
          <span class="frame-stem frame-stem--1"></span>
          <span class="frame-stem frame-stem--2"></span>
          <span class="frame-cap frame-cap--tl"></span>
          <span class="frame-cap frame-cap--tr"></span>
          <span class="frame-cap frame-cap--bl"></span>
          <span class="frame-cap frame-cap--br"></span>
          <span class="frame-node frame-node--1"></span>
          <span class="frame-node frame-node--2"></span>
          <span class="frame-node frame-node--3"></span>
          <span class="frame-node frame-node--4"></span>
        </div>
        <IndustrySuites />
      </div>
      <div class="reveal home-more">
        <RouterLink class="btn btn-outline-light" to="/solutions.html#industries">查看更多行业解决方案 →</RouterLink>
      </div>
    </div>
  </section>

  <ServicePlans />
  <TechnologyExplorer />

  <!-- 新闻动态与行业洞察 -->
  <section class="section section-light" id="news">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">News &amp; Insights</div>
        <h2 class="sec-title">新闻动态与行业洞察</h2>
        <p class="sec-desc">了解新熙科技的产品动态、行业观察与客户实践。</p>
      </div>
      <div id="news-list" class="news-index">
        <RouterLink class="news-row reveal" to="/news.html#post1">
          <span class="news-meta">
            <span class="news-date">2026.11.25</span>
            <span class="news-cat" lang="en">AGENTIC MARTECH</span>
          </span>
          <span class="news-main">
            <span class="news-title">新熙科技发布《面向全球与本土的 AI 全域增长平台完整解决方案》</span>
            <span class="news-excerpt">依托 Agentic OS 企业智能体平台，整合三大业务云与12款标准产品，覆盖企业获客、内容生产和销售管理。</span>
          </span>
          <span class="news-arrow" aria-hidden="true">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </RouterLink>
        <RouterLink class="news-row reveal reveal-delay-1" to="/news.html#post2">
          <span class="news-meta">
            <span class="news-date">2026.10.18</span>
            <span class="news-cat" lang="en">GLOBAL GROWTH</span>
          </span>
          <span class="news-main">
            <span class="news-title">全栈 GEO 智擎升级：覆盖海内外 14+ 主流 AI 引擎</span>
            <span class="news-excerpt">支持跨平台品牌监测、竞品对比与引用来源分析，帮助企业了解品牌在国内外 AI 搜索中的表现。</span>
          </span>
          <span class="news-arrow" aria-hidden="true">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </RouterLink>
        <RouterLink class="news-row reveal reveal-delay-2" to="/news.html#post3">
          <span class="news-meta">
            <span class="news-date">2026.09.12</span>
            <span class="news-cat" lang="en">INDUSTRY SUITE</span>
          </span>
          <span class="news-main">
            <span class="news-title">新熙科技推出多项行业解决方案，拓展 AI 在企业业务中的应用</span>
            <span class="news-excerpt">围绕海外获客、AI 业务成本管理与政企可信传播，为不同行业提供针对性的产品组合与实施方案。</span>
          </span>
          <span class="news-arrow" aria-hidden="true">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </RouterLink>
      </div>
      <div class="news-more reveal">
        <RouterLink class="link-arrow" to="/news.html">查看全部动态
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- H11 预约咨询与页脚合并为同一屏 -->
  <PageClosing>
    <PageContact eyebrow="GET IN TOUCH" title="让增长，在全球与本土同时发生" desc="告诉我们您的目标市场与业务需求，我们将结合实际场景，为您安排针对性的产品演。"
      primary-text="预约产品演示" primary-to="/contact.html#book" secondary-text="申请免费 GEO 诊断"
      secondary-to="/contact.html?topic=geo#book" />
  </PageClosing>
</template>

<script setup>
import PainPoints from "./PainPoints.vue";
import IndustrySuites from "../../layout/IndustrySuites.vue";
import ProductGrid from "../../layout/ProductGrid.vue";
import { ref } from "vue";
import { RouterLink } from "vue-router";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";
import ServicePlans from "./ServicePlans.vue";
import TechnologyExplorer from "./TechnologyExplorer.vue";
import { clouds } from "../../data/products";

const capabilities = [
  {
    name: "全域获客", en: "CUSTOMER GROWTH",
    desc: "从搜索曝光到销售跟进，追踪每条商机的来源与进展。",
    detail: "整合 AI 搜索、官网询盘与销售跟进记录，了解哪些渠道带来了有效商机，哪些客户需要及时跟进。",
    tags: ["AI 搜索洞察", "渠道效果分析", "销售跟进"],
    to: "#products", action: "查看产品矩阵",
  },
  {
    name: "智能内容", en: "CONTENT AI",
    desc: "将企业知识转化为风格一致、出处可查的图文与视频。",
    detail: "用同一份产品规格书生成官网文案、海报和视频脚本。发布前，审核人员可回到原文核对参数与表述。",
    tags: ["知识资产", "风格一致", "来源可查"],
    to: "/products.html#cloud2", action: "探索可信内容工场",
  },
  {
    name: "全球市场拓展", en: "GLOBAL EXPANSION",
    desc: "通过多语言官网与海外 AI 搜索营销，帮助企业触达国际买家、获取海外询盘。",
    detail: "根据目标市场的采购习惯调整产品页和常见问答，让海外买家用当地语言查找规格、索取样品并提交询盘。",
    tags: ["多语种站点", "海外 AI 搜索", "询盘承接"],
    to: "/solutions.html#global", action: "查看出海方案",
  },
  {
    name: "智能体底座", en: "AGENTIC OS",
    desc: "连接企业知识库、AI 模型与业务系统，让智能体协同工作，关键环节由人工审核。",
    detail: "智能体从企业知识库查找依据，调用业务工具生成草稿。涉及价格或交付承诺时，交由负责人确认后再发布。",
    tags: ["企业知识库", "模型与工具", "人工审核"],
    to: "#technology", action: "查看技术架构",
  },
];
const categories = { cloud1: "获客", cloud2: "内容", cloud3: "经营" };
const openIndex = ref(-1);
function toggleCapability(i) {
  openIndex.value = openIndex.value === i ? -1 : i;
}

const geoSteps = [
  { name: "品牌智能诊断", question: "客户提出哪些问题时，AI 没有提到您的品牌？" },
  { name: "品牌知识优化", question: "哪些产品信息需要补充或核实？" },
  { name: "多渠道发布", question: "哪些页面和渠道需要更新内容？" },
  { name: "持续监测", question: "优化后，品牌提及与推荐表现有何变化？" },
];
</script>

<style scoped>
#solutions .btn-outline-light {
  background: #ffffff12;
  border-color: #ffffff60;
}

/* H06 行业方案：沿用站内 1px 网格、金色短线与青蓝光线做四周点缀 */
#solutions {
  --frame-gap: clamp(24px, 2.2vw, 54px);
  --frame-pad-t: clamp(16px, 2.2dvh, 32px);
  --frame-pad-b: clamp(22px, 3dvh, 40px);
  --frame-rail-top: calc(var(--frame-pad-t) * -0.5);
  --frame-rail-bottom: calc(var(--copy-size, 16px) * 3.1 + 1px);
}

#solutions::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(141, 190, 255, 0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(141, 190, 255, 0.07) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 75% 85% at 50% 45%, #000 35%, transparent 100%);
  mask-image: radial-gradient(ellipse 75% 85% at 50% 45%, #000 35%, transparent 100%);
}

#solutions::after {
  content: "";
  position: absolute;
  inset: clamp(12px, 1.8vw, 26px);
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold));
  background-repeat: no-repeat;
  background-size: 18px 2px, 2px 18px, 18px 2px, 2px 18px, 18px 2px, 2px 18px, 18px 2px, 2px 18px;
  background-position:
    left top, left top,
    right top, right top,
    left bottom, left bottom,
    right bottom, right bottom;
  opacity: .45;
}

#solutions .solutions-frame {
  position: relative;
  padding-block: var(--frame-pad-t) var(--frame-pad-b);
}

#solutions .solutions-frame :deep(.industries) {
  column-gap: var(--frame-gap);
}

#solutions .frame-lines {
  position: absolute;
  top: var(--frame-pad-t);
  bottom: var(--frame-pad-b);
  left: 0;
  right: 0;
  pointer-events: none;
  z-index: 0;
}

#solutions .frame-rail {
  position: absolute;
  height: 1px;
  background: linear-gradient(90deg, #5ddaff66, #9beaffcc 50%, #5ddaff66);
  box-shadow: 0 0 12px #5ddaff40;
}

#solutions .frame-rail--top {
  top: var(--frame-rail-top);
  left: -1.5%;
  right: -1.5%;
}

#solutions .frame-rail--bottom {
  bottom: var(--frame-rail-bottom);
  left: 1.5%;
  right: 4.5%;
}

#solutions .frame-stem {
  position: absolute;
  top: var(--frame-rail-top);
  width: 1px;
  background: linear-gradient(180deg, #9beaffcc, #5ddaff80 70%, #5ddaff33);
  box-shadow: 0 0 10px #5ddaff30;
}

#solutions .frame-stem--1 {
  left: calc(33.3333% - var(--frame-gap) / 6);
  bottom: calc(var(--frame-pad-b) * -0.55);
}

#solutions .frame-stem--2 {
  left: calc(66.6667% + var(--frame-gap) / 6);
  bottom: calc(var(--frame-pad-b) * -0.9);
}

#solutions .frame-cap {
  position: absolute;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: var(--brand-gold);
  opacity: .75;
}

#solutions .frame-cap--tl,
#solutions .frame-cap--tr {
  top: calc(var(--frame-rail-top) - 1px);
}

#solutions .frame-cap--tl {
  left: -1.5%;
}

#solutions .frame-cap--tr {
  right: -1.5%;
}

#solutions .frame-cap--bl,
#solutions .frame-cap--br {
  bottom: calc(var(--frame-rail-bottom) - 1px);
}

#solutions .frame-cap--bl {
  left: 1.5%;
}

#solutions .frame-cap--br {
  right: 4.5%;
}

#solutions .frame-node {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #dff6ff;
  box-shadow: 0 0 8px #5ddaffcc;
}

#solutions .frame-node--1,
#solutions .frame-node--2 {
  top: calc(var(--frame-rail-top) - 2px);
}

#solutions .frame-node--3,
#solutions .frame-node--4 {
  bottom: calc(var(--frame-rail-bottom) - 2px);
}

#solutions .frame-node--1,
#solutions .frame-node--3 {
  left: calc(33.3333% - var(--frame-gap) / 6 - 2px);
}

#solutions .frame-node--2,
#solutions .frame-node--4 {
  left: calc(66.6667% + var(--frame-gap) / 6 - 2px);
}

@media (max-width: 1000px) {
  #solutions .frame-lines {
    display: none;
  }
}

/* Shared by the eleven home sections, including child component roots. */
section {
  --home-width: var(--screen-width, 90%);
  --home-gap: clamp(20px, 1.8vw, 40px);
  --home-inset: clamp(22px, 2vw, 42px);
  --home-space: clamp(24px, 4dvh, 64px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 100vh;
  min-height: 100dvh;
}

section[id]:not(.hero) {
  padding-block: calc(var(--header-height) + var(--home-space)) var(--home-space);
}

section[id] :deep(.container),
section[id] :deep(.tech-wrap),
section[id] .hero-stats-inner {
  width: var(--home-width);
  margin-inline: auto;
  min-width: 0;
}

#hero {
  padding-top: var(--header-height);
}

#hero>.hero-layout {
  display: block;
  margin-block: auto;
  padding-bottom: 0;
}

.hero-layout>.hero-content {
  left: auto;
  max-width: min(48vw, 740px);
}

.hero-layout .hero-actions {
  width: auto;
  justify-self: start;
}

.hero-layout .hero-btns {
  display: flex;
  margin: 32px 0 0;
}

.hero-layout .btn {
  width: auto;
  min-height: 52px;
  font-size: 16px;
}

.geo-brand .geo-promise {
  flex-direction: column;
  gap: 0;
  font-size: clamp(26px, 3.8dvh, 40px);
  line-height: 1.25;
}

.hero-layout .hero-content .hero-sub {
  font-size: clamp(15px, 1vw, 18px);
  text-wrap: pretty;
}

@media (max-width: 1000px) {
  #hero>.hero-layout {
    margin-top: 0;
    padding-bottom: max(170px, 26dvh);
  }

  .hero-layout>.hero-content {
    max-width: 590px;
  }

  .hero-layout .hero-btns {
    flex-wrap: wrap;
    margin-top: 22px;
  }

  .hero-layout .btn {
    min-height: 44px;
    font-size: 14px;
  }
}

@media (max-width: 760px) {
  section {
    --home-width: calc(100% - 40px);
    --home-gap: 18px;
    --home-inset: 20px;
  }

  .hero-layout .btn {
    padding-inline: 10px;
  }

  .geo-brand .geo-platform {
    white-space: normal;
  }

  .hero-stat-num {
    font-size: 28px;
  }
}

.hero-stats {
  padding-block: 12px;
  background: #020c20a6;
}

.about-section {
  --cap-accent: #2f7cf6;
  background:
    linear-gradient(128deg, transparent 0 26%, #e9f2ff80 26% 40%, transparent 40%),
    linear-gradient(312deg, transparent 0 56%, #eef5ff75 56% 70%, transparent 70%),
    #ffffff;
}

.identity {
  display: grid;
  grid-template-columns: var(--equal-columns);
  align-items: center;
  gap: var(--column-gap);
}

.intro-sub {
  margin: 0;
  color: #6a7f9c;
  font-size: clamp(14px, 1.15vw, 16px);
  line-height: 1.85;
}

.capabilities {
  min-width: 0;
}

.capability-list {
  border-top: 1px solid #dbe5f2;
}

.capability-row {
  border-bottom: 1px solid #dbe5f2;
}

.capability-row-head {
  font: inherit;
  color: inherit;
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr) 28px;
  align-items: center;
  gap: clamp(12px, 1.2vw, 20px);
  width: 100%;
  padding: clamp(16px, 1.7vw, 24px) 4px;
  background: none;
  border: 0;
  text-align: left;
  cursor: pointer;
  transition: background .2s;
}

.capability-row-head:hover {
  background: #f5f9ff;
}

.row-title {
  font-size: clamp(17px, 1.45vw, 20px);
  font-weight: 700;
  color: #17345f;
  line-height: 1.4;
}

.capabilities small {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  letter-spacing: .04em;
  color: #6f88ab;
  font-weight: 600;
  text-align: left;
  white-space: nowrap;
}

.row-desc {
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #5a7091;
  font-size: clamp(15px, 1vw, 21px);
  line-height: 1.7;
}

.capability-row.open .row-desc {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}

.row-toggle {
  justify-self: end;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: var(--cap-accent);
  font-size: 20px;
  line-height: 1;
}

.capability-row.open .row-toggle {
  background: var(--cap-accent);
  color: #fff;
}

.capability-row-detail {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr) 28px;
  gap: clamp(12px, 1.2vw, 20px);
  padding: 0 4px clamp(20px, 2vw, 28px);
}

.capability-row-detail> :not(.detail-tags) {
  grid-column: 2 / 3;
}

.detail-tags {
  grid-column: 2 / 3;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 20px;
}

.detail-tags span {
  padding: 5px 11px;
  border-radius: 20px;
  background: #e7f1ff;
  color: #2c63b8;
  font-size: 12px;
  font-weight: 600;
}

.capability-row-detail .btn {
  gap: 12px;
  justify-self: start;
}

@media (prefers-reduced-motion:no-preference) {
  .capability-row-detail> :not(.detail-tags) {
    animation: settle-copy .28s ease-out backwards;
  }
}

@keyframes settle-copy {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
}

.cloud-directory {
  border-block: 1px solid #d6e1ef;
}

.cloud-band {
  display: grid;
  grid-template-columns: 20% 1fr;
  align-items: start;
  gap: 28px;
  padding: clamp(20px, 3.6dvh, 46px) 0;
}

.cloud-band+.cloud-band {
  border-top: 1px solid #d6e1ef;
}

.cloud-heading h3 {
  margin: 0 0 6px;
  font-size: clamp(22px, 2vw, 28px);
  line-height: 1.4;
}

.cloud-heading a {
  color: #165dda;
  font-size: 15px;
}

.cloud-heading a:hover {
  text-decoration: underline;
}

@media (min-width: 1001px) {

  .identity-intro,
  .featured-intro {
    order: 1;
  }

  .featured {
    --intro-columns: minmax(0, 3fr) minmax(0, 2fr);
  }

}

@media (min-width: 1001px) and (max-width: 1340px) {
  .identity {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  }

  .capability-row-head,
  .capability-row-detail {
    grid-template-columns: 138px minmax(0, 1fr) 24px;
    gap: 12px;
  }

  .capabilities small {
    font-size: 11px;
  }
}

@media(max-width:1000px) {
  .identity {
    grid-template-columns: 1fr;
    gap: clamp(26px, 4vh, 44px);
  }

}

@media(max-width:900px) {
  .cloud-band {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .cloud-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .cloud-heading h3 {
    margin: 0;
  }
}

@media(max-width:760px) {

  .capability-row-head,
  .capability-row-detail {
    grid-template-columns: 120px minmax(0, 1fr) 28px;
  }
}

@media(max-width:520px) {
  .capability-row-head {
    grid-template-columns: 1fr 28px;
    row-gap: 8px;
  }

  .capability-row-head .row-title {
    grid-column: 1;
  }

  .capability-row-head .row-desc {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .capability-row-head .row-toggle {
    grid-column: 2;
    grid-row: 1;
  }

  .capability-row-detail {
    grid-template-columns: 1fr;
  }

  .capability-row-detail> :not(.detail-tags) {
    grid-column: 1;
  }

  .detail-tags {
    grid-column: 1;
  }
}

.home-more {
  margin-top: var(--home-space);
  text-align: center;
}

#geo {
  background: radial-gradient(ellipse at left center, #123766, transparent 70%), #07182f;
  color: white;
}

.featured {
  display: grid;
  grid-template-columns: var(--intro-columns);
  align-items: center;
  gap: var(--column-gap);
  font-size: clamp(16px, 1.35vw, 18px);
}

.featured .sec-tag,
.metrics span {
  color: #83d8ff;
}

.featured p,
.geo-flow-desc {
  color: #c3d3e9;
  line-height: 1.75;
}

.metrics,
.geo-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.metrics {
  margin: 32px 0;
  gap: 12px 32px;
}

.metrics a {
  border-bottom: 1px solid #83d8ff66;
  padding-bottom: 6px;
}

.metrics a:hover {
  color: #83d8ff;
}

.geo-flow {
  --geo-icon: clamp(50px, 4.4vw, 66px);
  position: relative;
  width: 100%;
  min-width: 0;
  aspect-ratio: 720 / 320;
}

.geo-flow-curve {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.geo-flow-path {
  fill: none;
  stroke: url(#geo-curve-stroke);
  stroke-width: 1.8;
  vector-effect: non-scaling-stroke;
  filter: drop-shadow(0 0 6px #4aa8ff80);
}

.geo-flow-path-flow {
  fill: none;
  stroke: #dff6ff;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-dasharray: .5 20;
  vector-effect: non-scaling-stroke;
  opacity: .85;
  animation: geoFlowDash 1.5s linear infinite;
}

.geo-flow-chevron {
  fill: none;
  stroke: #c6eeff;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
  filter: drop-shadow(0 0 4px #4aa8ffcc);
}

@keyframes geoFlowDash {
  to {
    stroke-dashoffset: -20.5;
  }
}

.geo-flow-node {
  position: absolute;
  left: var(--x);
  top: var(--y);
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 23%;
  transform: translate(-50%, calc(var(--geo-icon) / -2));
  text-align: center;
}

.geo-flow-node:nth-of-type(1) {
  --x: 12.5%;
  --y: 32.8125%;
}

.geo-flow-node:nth-of-type(2) {
  --x: 37.5%;
  --y: 54.6875%;
}

.geo-flow-node:nth-of-type(3) {
  --x: 62.5%;
  --y: 32.8125%;
}

.geo-flow-node:nth-of-type(4) {
  --x: 87.5%;
  --y: 54.6875%;
}

.geo-flow-icon {
  display: grid;
  place-items: center;
  width: var(--geo-icon);
  height: var(--geo-icon);
  border-radius: 50%;
  background: linear-gradient(160deg, #ffffff, #eaf4ff);
  color: #1f6fd0;
  box-shadow: 0 10px 26px -10px #4aa8ff99, inset 0 0 0 1px #cfe4ff;
  transition: transform .28s ease, box-shadow .28s ease;
}

.geo-flow-icon svg {
  width: 52%;
  height: 52%;
}

.geo-flow-node:hover .geo-flow-icon {
  transform: translateY(-4px);
  box-shadow: 0 16px 30px -10px #4aa8ffbb, inset 0 0 0 1px #cfe4ff;
}

.geo-flow-title {
  margin-top: 16px;
  font-size: clamp(14px, 1.2vw, 18px);
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
}

.geo-flow-desc {
  margin-top: 6px;
  font-size: clamp(11px, 0.95vw, 14px);
  text-wrap: balance;
}

@media(max-width:960px) {
  .featured {
    grid-template-columns: 1fr;
    gap: 36px;
  }
}

@media(max-width:620px) {
  .geo-flow {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 26px 0;
    aspect-ratio: auto;
  }

  .geo-flow-curve {
    display: none;
  }

  .geo-flow-node {
    position: static;
    width: auto;
    transform: none;
  }

  .geo-flow-title {
    margin-top: 12px;
  }
}

@media(max-width:520px) {

  .geo-actions .btn {
    width: 100%;
  }

  .metrics {
    gap: 14px;
  }
}

@media(prefers-reduced-motion:reduce) {
  .geo-flow-path-flow {
    animation: none;
  }
}

#news .sec-head {
  display: block;
  margin-bottom: clamp(20px, 3dvh, 36px);
}

#news .news-index {
  border-top: 1px solid #dbe5f2;
}

#news .news-row {
  display: grid;
  grid-template-columns: clamp(150px, 13vw, 200px) minmax(0, 1fr) 32px;
  align-items: center;
  gap: clamp(12px, 1.4vw, 24px);
  padding: clamp(18px, 2.6dvh, 30px) clamp(8px, .8vw, 14px);
  border-bottom: 1px solid #dbe5f2;
  color: inherit;
  text-decoration: none;
  transition: background .2s;
}

#news .news-row:hover {
  background: #f5f9ff;
}

#news .news-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

#news .news-date {
  color: #2c63b8;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .02em;
}

#news .news-cat {
  color: #6f88ab;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .05em;
}

#news .news-main {
  display: block;
  min-width: 0;
}

#news .news-title {
  display: block;
  margin: 0;
  color: #17345f;
  font-size: clamp(17px, 1.45vw, 20px);
  font-weight: 700;
  line-height: 1.45;
  transition: color .2s;
}

#news .news-row:hover .news-title {
  color: var(--primary);
}

#news .news-excerpt {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 6px 0 0;
  color: #5a7091;
  font-size: clamp(14px, 1vw, 16px);
  line-height: 1.7;
}

#news .news-row:hover .news-excerpt {
  -webkit-line-clamp: 2;
}

#news .news-arrow {
  display: grid;
  place-items: center;
  justify-self: end;
  width: 26px;
  height: 26px;
  color: var(--primary);
  transition: transform .2s;
}

#news .news-arrow svg {
  width: 20px;
  height: 20px;
}

#news .news-row:hover .news-arrow {
  transform: translateX(4px);
}

.news-more {
  margin-top: clamp(18px, 2.6dvh, 30px);
  text-align: center;
}

.news-more .link-arrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.news-more .link-arrow svg {
  width: 18px;
  height: 18px;
}

.news-more .link-arrow:hover {
  text-decoration: underline;
}

@media (max-width: 760px) {
  #news .news-row {
    grid-template-columns: minmax(0, 1fr) 28px;
    row-gap: 8px;
  }

  #news .news-meta {
    grid-column: 1;
    flex-direction: row;
    align-items: center;
    gap: 10px;
  }

  #news .news-main {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  #news .news-arrow {
    grid-column: 2;
    grid-row: 1;
  }

  #news .news-excerpt {
    -webkit-line-clamp: 2;
  }
}

@media (min-width: 1001px) and (max-height: 820px) {
  #news .news-row {
    padding-block: 14px;
  }
}

@media (min-width: 1001px) {

  #products :deep(.product-list) {
    gap: clamp(16px, 3dvh, 38px) var(--home-gap);
  }

  #sku :deep(.versions) {
    gap: var(--home-gap);
  }
}

@media (min-width: 1001px) and (max-height: 900px) {
  section {
    --home-space: clamp(14px, 2dvh, 18px);
  }

  .sec-head {
    margin-bottom: 20px;
  }

}

@media (min-width: 1001px) and (max-height: 800px) {
  .cloud-band {
    padding-block: 2.6dvh;
  }
}

@media (min-width: 1001px) and (max-width: 1100px) {
  #sku :deep(.versions) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  #sku :deep(.versions article) {
    padding-inline: 16px;
  }

  #products .cloud-band {
    padding-block: 2.2dvh;
  }
}

@media (min-width: 1001px) and (max-height: 960px) {
  #products .cloud-band {
    padding-block: 1.6dvh;
  }

  #products :deep(.product-list) {
    row-gap: 12px;
  }

  #products :deep(.product-list li) {
    padding-block: 8px;
  }
}

@media (min-width: 1001px) and (max-height: 820px) {
  #sku :deep(.plan-links) {
    margin-top: 12px;
  }

  #products .sec-desc {
    max-width: 52em;
  }

  #products :deep(.product-list li) {
    padding: 6px 10px;
  }
}
</style>
