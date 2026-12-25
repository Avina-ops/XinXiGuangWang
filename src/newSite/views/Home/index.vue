<template>
  <!-- 首屏 -->
  <section class="hero night brand-hero" id="hero">
    <div class="container hero-layout">
      <div class="hero-content">
        <div class="geo-brand">
          <div class="brand-line"><span>新熙</span> GEO　AGENTIC MARKETING</div>
          <h1 class="brand-title">让世界看见你<br>让增长可衡量</h1>
          <div class="heading-rule" aria-hidden="true"></div>
          <p class="geo-platform">面向全球与本土市场，将 AI 搜索营销、内容创作与销售管理融为一体，帮助企业拓展客户来源，衡量从品牌曝光到商机转化的成效。</p>
        </div>
      </div>
      <div class="hero-actions">
        <div class="banner-actions">
          <RouterLink class="btn btn-lg btn-primary" to="/contact.html?topic=geo#book">申请免费 GEO 诊断</RouterLink>
          <RouterLink class="btn btn-lg btn-outline-light" to="/solutions.html">探索解决方案</RouterLink>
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
          <div class="hero-stat-label">建站语种支持</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>12</span> 款</div>
          <div class="hero-stat-label">标准化产品</div>
        </div>
      </div>
    </div>
  </section>

  <PainPoints />

  <!-- 旗舰产品 GEO -->
  <section id="geo" class="section section-dark">
    <div class="container featured">
      <div class="featured-intro reveal">
        <div class="sec-tag">XINXI GEO</div>
        <h2>客户向 AI 寻找供应商时，<br><span class="geo-h2-line">能看到您的品牌吗？</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p>从采购者常问的问题出发，了解 AI 如何介绍您的产品、引用哪些资料，以及同类品牌在哪些问题中更常出现。</p>
        <div class="metrics">
          <RouterLink to="/geo.html#avi">品牌可见度评估 <span>↗</span></RouterLink>
          <RouterLink to="/geo.html#why-geo">AI 引用来源分析 <span>↗</span></RouterLink>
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

  <section class="section section-white about-section" id="about">
    <div class="container identity" id="products">
      <div class="identity-intro reveal">
        <div class="sec-tag">WHO WE ARE</div>
        <h2>以营销科技连接企业与全球客户</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="intro-sub">以 Agentic OS 企业智能体平台为基础，围绕全域获客、可信内容与数智经营打造 12 款产品，帮助企业开拓海内外市场，连接品牌传播、客户开发与销售跟进。</p>
        <div class="product-actions" id="sku">
          <RouterLink class="btn btn-primary" to="/products.html">查看全部产品</RouterLink>
          <RouterLink class="btn btn-outline" to="/products.html#sku">对比服务版本</RouterLink>
        </div>
      </div>

      <div class="capabilities">
        <div class="capability-list" role="group" aria-label="产品与平台能力">
          <div v-for="(item, i) in capabilities" :key="item.name" class="capability-row reveal"
            :class="{ open: openIndex === i }">
            <button type="button" class="capability-row-head" :aria-expanded="openIndex === i"
              @pointerenter="$event.pointerType === 'mouse' && (openIndex = i)" @click="toggleCapability(i)">
              <span class="row-title">{{ item.name }}<small lang="en">{{ item.en }}</small></span>
              <span class="row-desc">{{ item.desc }}</span>
              <span class="row-toggle" aria-hidden="true">{{ openIndex === i ? "−" : "+" }}</span>
            </button>
            <div v-show="openIndex === i" class="capability-row-detail">
              <div class="detail-tags">
                <RouterLink v-for="product in item.products" :key="product.code" class="series-product"
                  :to="product.to || '/products.html#product-' + product.icon">
                  <span>{{ product.name }}<template v-if="product.to"> ↗</template></span>
                  <small>{{ (product.homeTags || product.tags).slice(0, 2).join(" · ") }}</small>
                </RouterLink>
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

  <!-- 行业解决方案 -->
  <section id="solutions" class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">INDUSTRY SOLUTIONS</div>
        <h2 class="sec-title">让 AI 走进具体的行业流程</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">从制造企业拓展海外市场，到运营商核算 AI 服务成本、政企机构审核发布内容，按行业查看工作流程与产品组合。</p>
      </div>
      <div class="solutions-frame">
        <IndustrySuites />
      </div>
      <div class="reveal home-more">
        <RouterLink class="btn btn-outline-light" to="/solutions.html#industries">查看更多行业解决方案 →</RouterLink>
      </div>
    </div>
  </section>

  <section id="partners" class="section section-white" aria-labelledby="partners-title">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">CUSTOMER STORIES</div>
        <h2 id="partners-title" class="sec-title">不同的业务难题，客户如何解决？</h2>
        <div class="heading-rule" aria-hidden="true"></div>
      </div>
      <ul class="partner-grid reveal">
        <li v-for="partner in partners" :key="partner.industry">
          <span>{{ partner.industry }}</span>
          <h3>{{ partner.title }}</h3>
        </li>
      </ul>
      <div class="home-more reveal">
        <RouterLink class="btn btn-outline" to="/cases.html">查看客户案例 →</RouterLink>
      </div>
    </div>
  </section>

  <TechnologyExplorer />

  <!-- 新闻动态与行业洞察 -->
  <section class="section section-light" id="news">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">NEWS &amp; INSIGHTS</div>
        <h2 class="sec-title">新闻动态与行业洞察</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">了解最新产品进展，以及 AI 搜索、内容运营与海外获客的行业观察。</p>
      </div>
      <div id="news-list" class="news-index">
        <RouterLink class="news-row reveal" to="/news.html#post1">
          <span class="news-meta">
            <span class="news-date">2026.11.25</span>
            <span class="news-cat" lang="en">AGENTIC MARTECH</span>
          </span>
          <span class="news-main">
            <span class="news-title">新熙科技发布《面向全球与本土的 AI 全域增长平台完整解决方案》</span>
            <span class="news-excerpt">介绍三大业务云如何协同支持获客、内容生产与销售管理。</span>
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
            <span class="news-excerpt">支持跨平台监测品牌表现、对比竞品并追踪引用来源。</span>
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
            <span class="news-excerpt">聚焦海外获客、AI 业务成本管理与政企可信传播。</span>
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
    <PageContact eyebrow="GET IN TOUCH" title="从您最想解决的业务问题开始" desc="告诉顾问您的目标市场、客户群体与当前难题，围绕实际业务安排产品演示或方案交流。"
      primary-text="预约产品演示" primary-to="/contact.html#book" secondary-text="申请免费 GEO 诊断"
      secondary-to="/contact.html?topic=geo#book" />
    <nav class="governance-links" aria-label="智能体治理能力">
      <RouterLink v-for="[key, label] in governanceLinks" :key="key"
        :to="{ path: '/technology.html', query: { governance: key }, hash: '#governance' }">{{ label }}</RouterLink>
    </nav>
  </PageClosing>
</template>

<script setup>
import PainPoints from "./PainPoints.vue";
import IndustrySuites from "../../layout/IndustrySuites.vue";
import { ref } from "vue";
import { RouterLink } from "vue-router";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";
import TechnologyExplorer from "./TechnologyExplorer.vue";
import { clouds } from "../../data/products";

import { cases } from "../Cases/cases";

const governanceLinks = [
  ["security", "安全与权限管理"], ["observability", "全链路追踪"],
  ["quality", "质量评测"], ["cost", "成本治理"],
];

const partners = cases.filter((item, index) =>
  cases.findIndex(entry => entry.industry === item.industry) === index
).slice(0, 6);

const series = {
  cloud1: { en: "CUSTOMER ACQUISITION", desc: "拓展获客渠道，识别有效商机。" },
  cloud2: { en: "CONTENT STUDIO", desc: "统一品牌表达，协同制作图文与视频。" },
  cloud3: { en: "SALES & ANALYTICS", desc: "跟进客户需求，分析销售转化与经营成效。" },
};
const capabilities = [
  ...clouds.map(cloud => ({
    name: cloud.label.split(" · ")[1],
    ...series[cloud.id],
    products: cloud.products,
    to: "/products.html#" + cloud.id,
    action: "查看系列产品",
  })),
  {
    name: "企业智能体平台", en: "AGENTIC OS",
    desc: "连接企业知识与业务系统，让智能体协同执行任务。",
    tags: ["企业知识库", "模型与工具", "人工审核"],
    to: "#technology", action: "了解智能体协同",
  },
];
const openIndex = ref(0);
function toggleCapability(i) {
  openIndex.value = openIndex.value === i ? -1 : i;
}

const geoSteps = [
  { name: "品牌诊断", question: "客户提出哪些问题时，AI 没有提到您的品牌？" },
  { name: "知识优化", question: "哪些产品信息需要补充或核实？" },
  { name: "多渠道发布", question: "哪些页面和渠道需要更新内容？" },
  { name: "持续监测", question: "优化后，品牌提及与推荐表现有何变化？" },
];
</script>

<style scoped>
#solutions .btn-outline-light {
  background: #ffffff12;
  border-color: #ffffff60;
}

/* H06 行业方案：沿用站内 1px 网格与四角金色短线点缀 */
#solutions {
  --frame-gap: clamp(24px, 2.2vw, 54px);
  --frame-pad-t: clamp(16px, 2.2dvh, 32px);
  --frame-pad-b: clamp(22px, 3dvh, 40px);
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
  background: radial-gradient(ellipse 55% 48% at center, #287eff36, transparent);
}

#solutions .solutions-frame :deep(.industries) {
  column-gap: var(--frame-gap);
}

#solutions :deep(.industry)::before,
#solutions :deep(.industry)::after {
  content: "";
  position: absolute;
  pointer-events: none;
}

#solutions :deep(.industry)::before {
  inset: calc(-1 * var(--frame-pad-t)) 10% auto;
  height: 1px;
  background: linear-gradient(90deg, transparent, #a4e4ff, transparent);
}

#solutions :deep(.industry)::after {
  inset: auto 0 -16px;
  height: 4px;
  background: radial-gradient(circle, #9adaff 1px, transparent 2px) center / 10px 4px;
  filter: drop-shadow(0 0 4px #328aff);
  mask-image: linear-gradient(90deg, transparent, black, transparent);
}

#solutions .frame-divider {
  position: absolute;
  top: -3%;
  bottom: -3%;
  width: var(--divider-width);
  margin-left: calc(var(--divider-width) * -0.5);
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
  background: linear-gradient(180deg, #2b8cff00, #176aff 36%, #cfe9ff 50%, #176aff 64%, #2b8cff00);
  filter: drop-shadow(0 0 3px #207aff99) drop-shadow(0 0 10px #176aff66);
}

#solutions .frame-divider--1 {
  left: calc(33.3333% - var(--frame-gap) / 6);
}

#solutions .frame-divider--2 {
  left: calc(66.6667% + var(--frame-gap) / 6);
}

#solutions .frame-divider {
  position: absolute;
  top: -3%;
  bottom: -3%;
  width: var(--divider-width);
  margin-left: calc(var(--divider-width) * -0.5);
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
  background: linear-gradient(180deg, #2b8cff00, #176aff 36%, #cfe9ff 50%, #176aff 64%, #2b8cff00);
  filter: drop-shadow(0 0 3px #207aff99) drop-shadow(0 0 10px #176aff66);
}

#solutions .frame-divider--1 {
  left: calc(33.3333% - var(--frame-gap) / 6);
}

#solutions .frame-divider--2 {
  left: calc(66.6667% + var(--frame-gap) / 6);
}

@media (max-width: 1000px) {
  #solutions {
    --frame-pad-t: 16px;
  }
  #solutions .frame-lines {
    display: none;
  }
}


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

/* 首屏左侧点缀：沿用客户案例页首屏的星点与柔光，减轻深色区域过暗 */
#hero::after {
  content: "";
  position: absolute;
  inset: var(--header-height) 34% 0 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 14% 27%, #fff 1px, #59acff66 2px, transparent 6px),
    radial-gradient(circle at 51% 17%, #c6efff 1px, #428eff55 2px, transparent 5px),
    radial-gradient(circle at 6% 68%, #cffaff 1px, #448aff66 2px, transparent 7px),
    radial-gradient(circle at 37% 79%, #fff 1px, #77caff55 2px, transparent 5px),
    radial-gradient(circle at 73% 66%, #c3eeff 1px, #559aff66 2px, transparent 6px),
    radial-gradient(circle at 23% 37%, #ceeaff .8px, transparent 1.3px) 0 0 / 137px 157px,
    radial-gradient(circle at 71% 62%, #82bdff .7px, transparent 1.2px) 0 0 / 193px 113px,
    radial-gradient(ellipse at 24% 44%, #1d4d9e59, transparent 62%);
  -webkit-mask-image: linear-gradient(90deg, #000, #000b 58%, transparent);
  mask-image: linear-gradient(90deg, #000, #000b 58%, transparent);
}

@media (prefers-reduced-motion: no-preference) {
  #hero::after {
    animation: hero-twinkle 5.5s ease-in-out infinite alternate;
  }
}

@keyframes hero-twinkle {
  from {
    opacity: .42;
    transform: translateY(4px);
  }

  to {
    opacity: .9;
    transform: translateY(-5px);
  }
}

@media (max-width: 1000px) {
  #hero::after {
    inset: var(--header-height) 0 32% 0;
    -webkit-mask-image: radial-gradient(ellipse 85% 80% at 32% 42%, #000 35%, transparent 100%);
    mask-image: radial-gradient(ellipse 85% 80% at 32% 42%, #000 35%, transparent 100%);
  }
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

  #hero .geo-brand .geo-wordmark {
    font-size: clamp(32px, 9.6vw, 44px);
  }

  #hero .hero-kicker {
    color: #9ed2ff;
    -webkit-text-stroke: 0;
  }

  .hero-layout .hero-actions {
    justify-self: stretch;
  }

  .hero-layout .hero-btns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .hero-layout .btn svg {
    display: none;
  }

  .hero-layout .btn {
    padding-inline: 4px;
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
  grid-column: 1 / -1;
}

.detail-tags {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 14px;
  margin: 0 0 20px;
}

.series-product {
  flex: 0 1 auto;
  width: fit-content;
  max-width: 100%;
  padding: 10px 14px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 14px #102c541a, 0 1px 4px #102c540d;
  color: #17243b;
  font-size: 17px;
  line-height: 1.45;
  text-decoration: none;
}

.series-product small {
  margin-top: 4px;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: normal;
  white-space: normal;
  color: #526880;
}

.series-product:is(:hover, :focus-visible) {
  box-shadow: 0 6px 18px #102c5426;
  color: #195bd9;
}

.detail-tags>span {
  text-decoration: none;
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

.product-actions {
  display: flex;
  margin-top: 28px;
  flex-wrap: wrap;
  gap: 12px 24px;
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

  .geo-flow-icon {
    display: none;
  }

  .geo-flow {
    gap: 12px;
  }

  .geo-flow-node {
    padding: 12px 4px;
    background: #ffffff0d;
    border: 1px solid #8bbfff55;
    border-radius: 10px;
  }

  .geo-flow-title {
    margin-top: 0;
    white-space: normal;
  }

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
  max-width: 1080px;
  margin-inline: auto;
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

@media (min-width: 1001px) and (max-height: 900px) {
  section {
    --home-space: clamp(14px, 2dvh, 18px);
  }

  .sec-head {
    margin-bottom: 20px;
  }

}

#hero .geo-brand p {
  white-space: normal;
  line-height: 1.65;
  text-wrap: pretty;
}

#hero .geo-promise {
  font-size: clamp(15px, 4.2cqi, 22px);
}

#hero .geo-wordmark {
  font-size: clamp(26px, 7.6cqi, 44px);
}

#hero .hero-kicker {
  font-size: clamp(16px, 4.8cqi, 26px);
}

#partners {
  background: linear-gradient(180deg, #edf5ff, white 72%);
}

.partner-grid {
  list-style: none;
  padding: 0;
  margin: clamp(24px, 5vh, 64px) auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: #d7e4f5;
  border: 1px solid #d7e4f5;
}

.partner-grid li {
  background: white;
  text-align: center;
  padding: clamp(32px, 6vh, 78px) 8px;
}

.partner-grid span {
  color: #285ca7;
  font-size: 14px;
  letter-spacing: .1em;
}

.partner-grid h3 {
  margin: 12px 0 0;
  color: #122c52;
  font-size: clamp(18px, 1.6vw, 28px);
  text-wrap: balance;
}

@media(max-width:760px) {
  .partner-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .partner-grid li {
    padding: 24px 6px;
  }

  .partner-grid h3 {
    font-size: 16px;
  }
}

.governance-links {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  width: 100%;
  background: linear-gradient(105deg, #092451, #113e75, #092451);
  border-block: 1px solid #89ccff42;
}

.governance-links a {
  text-align: center;
  color: #e1f2ff;
  font-size: clamp(15px, 1.15vw, 20px);
  font-weight: 600;
  padding: clamp(18px, 3vh, 32px) 6px;
  transition: background .2s, color .2s;
}

.governance-links a+a {
  border-left: 1px solid #89ccff42;
}

.governance-links a:is(:hover, :focus-visible) {
  color: white;
  background: #388ee945;
}

@media(max-width: 680px) {
  .governance-links {
    grid-template-columns: repeat(2, 1fr);
  }

  .governance-links a:nth-child(n+3) {
    border-top: 1px solid #89ccff42;
  }
}
</style>
