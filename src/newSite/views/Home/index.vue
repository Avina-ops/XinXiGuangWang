<template>
  <!-- 首屏 -->
  <section class="hero night brand-hero" id="hero">
    <div class="container hero-layout">
      <div class="hero-content">
        <div class="geo-brand">
          <div class="brand-line"><span>新熙</span> GEO　AGENTIC MARKETING</div>
          <h1 class="brand-title">让世界看见你<br>让增长可衡量</h1>
          <div class="heading-rule" aria-hidden="true"></div>
          <p class="geo-platform">新熙科技是一家 AI 驱动的营销科技公司。我们以 AI
            智能体打通企业经营全链路，面向通信运营商、制造业等出海企业与政企机构，提供渠道拓客、品牌管理、出海推广、质量溯源等合规可控、效果可归因的智能增长服务。从市场洞察、内容生产到客户触达与商机成交，我们把行业知识、业务流程与智能体工程能力沉淀为可复用的能力资产，让
            AI 不只是一套工具，而是长进业务流程的增长引擎。</p>
        </div>
      </div>
      <div class="hero-actions">
        <div class="banner-actions">
          <RouterLink class="btn btn-lg btn-primary" to="/contact.html?topic=geo#book">申请 GEO 诊断</RouterLink>

        </div>
      </div>
    </div>
    <div class="hero-stats">
      <HeroStats :stats="stats" />
    </div>
  </section>

  <PainPoints />

  <GeoInsights />

  <!-- 旗舰产品 GEO -->
  <section id="geo" class="section section-dark">
    <div class="container featured">
      <div class="featured-intro reveal">
        <div class="sec-tag geo-brand-label">新熙 GEO<span class="flagship-badge">旗舰服务</span></div>
        <h2>新熙 GEO，<br>让品牌在 AI 搜索中建立竞争优势</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p>了解 AI 如何介绍品牌、引用哪些资料，以及客户在比较产品时关心什么。新熙 GEO 将这些发现转化为内容优化与营销行动，持续跟踪品牌表现和客户咨询的变化。</p>
        <div class="metrics">
          <!-- <RouterLink to="/geo.html#avi">品牌可见度评估 <span>↗</span></RouterLink> -->
          <!-- <RouterLink to="/geo.html#why-geo">AI 引用来源分析 <span>↗</span></RouterLink> -->
        </div>
        <div class="geo-actions">
          <RouterLink class="btn btn-primary" to="/geo.html">了解新熙 GEO</RouterLink>
          <RouterLink class="btn btn-outline-light" to="/contact.html?topic=geo#book">申请 GEO 诊断
          </RouterLink>
        </div>
      </div>
      <div class="geo-panel">
        <p class="panel-label">新熙 GEO 六大差异化能力</p>
        <div class="geo-flow reveal" aria-label="新熙 GEO 六大差异化能力">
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
                  <path d="M4 19.5h16" />
                  <rect x="6" y="12" width="3.2" height="7.5" rx="1" />
                  <rect x="11" y="8" width="3.2" height="11.5" rx="1" />
                  <rect x="16" y="10" width="3.2" height="9.5" rx="1" />
                </svg>
                <svg v-else-if="i === 2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6 3.5h8.5L19 8v12.5H6z" />
                  <path d="M14.5 3.5V8H19" />
                  <path d="M9 12.5h6M9 16.5h6" />
                </svg>
                <svg v-else-if="i === 3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6.8 17.8a3.7 3.7 0 0 1 .3-7.35 5.2 5.2 0 0 1 9.9-1.1 3.75 3.75 0 0 1 .4 7.45" />
                  <path d="M12 20v-7M9.3 15.2 12 12.5l2.7 2.7" />
                </svg>
                <svg v-else-if="i === 4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 19.5V5M4 19.5h16" />
                  <path d="m7.5 14.5 4-4 3 2.5 5-6" />
                  <path d="M16.5 7h3v3" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19.5 12a7.5 7.5 0 0 1-13.3 4.7" />
                  <path d="M4.5 12a7.5 7.5 0 0 1 13.3-4.7" />
                  <path d="M17.5 3.8v3.5H14" />
                  <path d="M6.5 20.2v-3.5H10" />
                  <path d="m9.6 11.8 1.8 1.8 3.3-3.5" />
                </svg>
              </span>
              <strong class="geo-flow-title"><span class="geo-flow-index" aria-hidden="true">0{{ i + 1 }}</span>{{
                step.name }}</strong>
              <span class="geo-flow-desc">{{ step.question }}</span>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-white about-section" id="about">
    <div class="container identity" id="products">
      <div class="identity-intro reveal">
        <div class="sec-tag">PRODUCTS &amp; SERVICES</div>
        <h2>三大业务云，构建企业智能营销产品体系</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="intro-sub">围绕市场开拓、内容营销与客户经营，十二款标准化产品可独立使用，也可按业务需求灵活组合，支持企业在不同发展阶段逐步扩展能力。</p>
        <div class="product-actions" id="sku">
          <RouterLink class="btn btn-primary" to="/products.html">查看全部产品</RouterLink>
          <RouterLink class="btn btn-outline" to="/products.html#sku">对比服务版本</RouterLink>
        </div>
      </div>

      <div class="capabilities">
        <p class="panel-label">我们的产品与平台</p>
        <div class="capability-list" role="group" aria-label="产品与平台能力">
          <div v-for="(item, i) in capabilities" :key="item.name" class="capability-row reveal"
            :class="{ open: openIndex === i }"
            @pointerleave="$event.pointerType === 'mouse' && openIndex === i && (openIndex = -1)">
            <button type="button" class="capability-row-head" :aria-expanded="openIndex === i"
              @pointerenter="$event.pointerType === 'mouse' && (openIndex = i)" @click="toggleCapability(i)">
              <span class="row-title">{{ item.name }}<small lang="en">{{ item.en }}</small></span>
              <span class="row-desc">{{ item.desc }}</span>
              <span class="row-toggle" aria-hidden="true">{{ openIndex === i ? "−" : "+" }}</span>
            </button>
            <div class="expand-panel" :inert="openIndex !== i">
              <div class="expand-clip">
                <div class="capability-row-detail">
                  <div class="detail-tags">
                    <RouterLink v-for="product in item.products" :key="product.code" class="series-product"
                      :to="product.to || '/products.html#product-' + product.icon">
                      <span>{{ product.name }}<template v-if="product.to"> ↗</template></span>
                      <small>{{ (product.homeTags || product.tags).slice(0, 2).join(" · ") }}</small>
                    </RouterLink>
                  </div>
                  <RouterLink class="btn btn-primary" :to="item.to">
                    {{ item.action }} <span aria-hidden="true">→</span>
                  </RouterLink>
                </div>
              </div>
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
        <h2 class="sec-title">面向不同行业，提供契合业务需求的 AI 解决方案</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">跨越行业与地域，连接技术与商业。新熙以人工智能为核心，持续拓展多行业、多场景的创新应用，为不同发展阶段的企业创造长期价值。</p>
      </div>
      <div class="solutions-frame">
        <IndustrySuites />
      </div>
      <nav class="sector-links reveal" aria-label="更多行业应用">
        <RouterLink v-for="[id, name, scene] in sectors" :key="id" :to="'/solutions.html?sector=' + id + '#industries'">
          <strong>{{ name }} ↗</strong>{{ scene }}
        </RouterLink>
      </nav>
      <div class="reveal home-more">
        <RouterLink class="btn btn-outline-light" to="/solutions.html#industries">查看更多行业解决方案 →</RouterLink>
      </div>
    </div>
  </section>

  <section id="partners" class="section section-white" aria-labelledby="partners-title">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">CUSTOMER STORIES</div>
        <h2 id="partners-title" class="sec-title">从实际业务出发，让改变清晰可见</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">每一次业务创新，都源于对真实需求的深入理解。新熙与客户共同探索 AI 在不同业务场景中的应用，让技术价值在实践中得到验证。</p>
      </div>
      <p class="center">合作客户展示 · 以下名称仅为排版示例，合作名单待确认</p>
      <ul class="partner-grid reveal">
        <li v-for="partner in partners" :key="partner"><span>{{ partner }}</span></li>
      </ul>
      <div class="home-more reveal">
        <RouterLink class="btn btn-outline" to="/solutions.html#applications">查看客户案例 →</RouterLink>
      </div>
    </div>
  </section>

  <TechnologyExplorer />

  <!-- 新闻与行业洞察 -->
  <section class="section section-light" id="news">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">NEWS &amp; INSIGHTS</div>
        <h2 class="sec-title">新熙动态与行业洞察</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">关注 AI 搜索、智能营销与全球市场的变化，了解新熙的产品进展、行业研究与业务实践。</p>
      </div>
      <div id="news-list" class="news-index">
        <RouterLink class="news-row reveal" to="/news.html#post1">
          <span class="news-meta">
            <span class="news-date">2026.11.25</span>
            <span class="news-cat">公司动态</span>
          </span>
          <span class="news-main">
            <span class="news-title">新熙科技发布《面向全球与本土的 AI 全域增长平台完整解决方案》</span>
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
            <span class="news-cat">产品发布</span>
          </span>
          <span class="news-main">
            <span class="news-title">全栈 GEO 智擎升级：覆盖海内外 14+ 主流 AI 引擎</span>
          </span>
          <span class="news-arrow" aria-hidden="true">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </RouterLink>
        <RouterLink class="news-row reveal reveal-delay-2" to="/news.html#post4">
          <span class="news-meta">
            <span class="news-date">2026.08.30</span>
            <span class="news-cat">行业洞察</span>
          </span>
          <span class="news-main">
            <span class="news-title">Agentic MarTech：营销科技的下一站</span>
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

  <!-- 预约咨询与页脚合并为同一屏 -->
  <PageClosing>
    <PageContact eyebrow="GET IN TOUCH" title="您的增长难题，我们一起解决"
      desc="无论是开拓全球市场、提升品牌影响力，还是优化客户经营与业务效率，新熙都愿与您深入交流，共同制定契合企业发展需求的解决方案。" primary-text="预约产品演示"
      primary-to="/contact.html#book" secondary-text="申请 GEO 诊断" secondary-to="/contact.html?topic=geo#book">
      <template #actions>
        <RouterLink class="btn btn-outline-light btn-lg" to="/contact.html?topic=technology#book">预约技术交流</RouterLink>
      </template>
    </PageContact>
  </PageClosing>
</template>

<script setup>
import PainPoints from "./PainPoints.vue";
import GeoInsights from "./GeoInsights.vue";
import IndustrySuites from "../../layout/IndustrySuites.vue";
import HeroStats from "../../layout/HeroStats.vue";
import { ref } from "vue";
import { RouterLink } from "vue-router";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";
import TechnologyExplorer from "./TechnologyExplorer.vue";
import { clouds } from "../../data/products";

const stats = [
  { value: 14, unit: "+", label: "主流 AI ", tail: "引擎覆盖" },
  { value: 60, unit: "+", label: "建站", tail: "语种支持" },
  { value: 12, unit: " 款", label: "标准化", tail: "产品" },
];

const partners = [
  "中国电信", "中国联通", "文鼎数字科技", "金熙文化传媒",
  "某装备制造集团", "某跨境电商企业", "某消费零售集团", "某企业服务机构",
];

const sectors = [
  ["manufacturing", "工业制造", "采购需求识别与商机跟进"],
  ["retail", "消费零售", "新品上市与多渠道推广"],
  ["healthcare", "医疗健康", "专业健康知识的通俗化表达"],
  ["education", "教育培训", "课程咨询与试听跟进"],
  ["local", "本地生活", "本地服务曝光与到店咨询"],
  ["business", "商务服务", "商务联系与客户持续跟进"],
];

const series = {
  cloud1: { en: "CUSTOMER ACQUISITION", desc: "通过 AI 搜索、多语言官网与主动拓客，连接全球及本土市场的潜在客户。", names: ["全栈 GEO 智擎", "智站通", "商机引擎"] },
  cloud2: { en: "CONTENT STUDIO", desc: "将企业知识与品牌素材转化为可持续复用的图文和视频内容。", names: ["智文工场", "智图工场", "智视工场"] },
  cloud3: { en: "SALES & ANALYTICS", desc: "统一管理客户线索与销售进展，帮助管理者判断各渠道的业务贡献。", names: ["增长闭环云", "经营驾驶舱 BI"] },
};
const capabilities = clouds.map(cloud => ({
  name: cloud.label.split(" · ")[1],
  ...series[cloud.id],
  products: series[cloud.id].names.map(name => cloud.products.find(product => product.name === name)),
  to: "/products.html#" + cloud.id,
  action: "查看系列产品",
}));
const openIndex = ref(0);
function toggleCapability(i) {
  openIndex.value = openIndex.value === i ? -1 : i;
}

const geoSteps = [
  { name: "AI 搜索与社媒双洞察", question: "对照 AI 对品牌的描述与用户在社交媒体上的真实讨论，发现客户关心却尚未得到充分解答的问题。" },
  { name: "可信监测和证据追溯", question: "从监测指标追溯到原始问题、AI 回答、引用来源与监测时间，核实分析依据。" },
  { name: "企业品牌事实引擎", question: "以企业确认的资料为准，识别错误、过期或相互矛盾的品牌信息。" },
  { name: "AI 营销策略决策", question: "根据竞争差距与内容缺口，明确优先优化的页面、选题和执行任务。" },
  { name: "多模态营销内容工厂", question: "围绕同一营销主题，制作适合官网、社交媒体、短视频与直播的不同内容。" },
  { name: "内容到销售线索闭环", question: "在具备可靠来源记录时，关联内容访问、客户咨询与销售进展，评估营销活动对商机的贡献。" },
];
</script>

<style scoped>
#hero .hero-stats-inner {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.report {
  margin-top: 20px;
  color: #c3d3e9;
  line-height: 1.8;
}

.report strong,
.sector-links strong {
  display: block;
  color: white;
}

.sector-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 12px 24px;
  margin-top: 28px;
}

.sector-links a {
  border-top: 1px solid #ffffff36;
  padding: 12px 0;
  color: #c3d3e9;
  line-height: 1.8;
}

.sector-links a:hover strong {
  color: #8ceaff;
}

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

@media (max-width: 1000px) {
  #solutions {
    --frame-pad-t: 16px;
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
  background: #040a1b;
}

#hero::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 32% 38% at 50% 44%, #030716dd, #040a1b77 62%, transparent),
    url("/website/hero-constellation.svg") center / 100% 100% no-repeat;
}

@media (prefers-reduced-motion: no-preference) {
  #hero::before {
    animation: hero-sky-enter 2.6s ease-in-out .2s backwards;
  }
}

@keyframes hero-sky-enter {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@media (max-width: 760px) {
  #hero::before {
    background-size: 160% 100%, 135% 100%;
  }
}

#hero .hero-stats {
  background: linear-gradient(#03091933, #03091988);
  border-top: 1px solid #a8cdff18;
}

#hero .hero-stats .hero-stats-inner {
  width: 100%;
  max-width: none;
}

@media (min-width: 1001px) {
  #hero>.container.hero-layout {
    width: 74%;
  }

}

#hero>.hero-layout {
  display: block;
  margin-block: auto;
  padding-bottom: 0;
}

.hero-layout>.hero-content {
  left: auto;
  max-width: 740px;
  margin-inline: auto;
  text-align: center;
}

#site-content #hero .geo-brand :is(.heading-rule, .geo-platform) {
  margin-inline: auto;
}

#site-content #hero .banner-actions {
  justify-content: center;
  align-items: center;
}

.hero-layout .hero-actions {
  width: auto;
  justify-self: center;
}

.hero-layout .btn {
  width: auto;
  min-height: 52px;
  font-size: 16px;
}

@media (max-width: 1000px) {
  #hero>.hero-layout {
    margin-top: 0;
    padding-bottom: max(170px, 26dvh);
  }

  .hero-layout>.hero-content {
    max-width: 590px;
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

  .hero-layout .hero-actions {
    justify-self: stretch;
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

  .hero-stats :deep(.hero-stat-num) {
    font-size: clamp(20px, 5.8vw, 28px);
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

/* 展开时整行用浅蓝底，和上下的收起态区分层级 */
.capability-row.open {
  background: #eaf3ff;
}

.capability-row.open .capability-row-head:hover {
  background: transparent;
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
  -webkit-line-clamp: unset;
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

  .featured-intro {
    order: 1;
  }

  .featured {
    --intro-columns: minmax(0, 3fr) minmax(0, 2fr);
  }

}

@media (min-width: 1001px) and (max-width: 1340px) {
  .identity {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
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

.geo-panel {
  min-width: 0;
  width: 100%;
}

#geo .panel-label {
  color: #83d8ff;
}

.featured {
  display: grid;
  grid-template-columns: var(--intro-columns);
  align-items: center;
  gap: var(--column-gap);
  font-size: clamp(16px, 1.35vw, 18px);
}

.geo-brand-label {
  white-space: nowrap;
}

.flagship-badge {
  display: inline-block;
  vertical-align: middle;
  margin-left: 12px;
  padding: 3px 10px;
  border: 1px solid #ffcf6970;
  border-radius: 999px;
  background: #ffcf6914;
  color: #ffda8a;
  font: 600 13px/1.4 "Microsoft YaHei", sans-serif;
  letter-spacing: .08em;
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
  display: grid;
  grid-template-columns: 1fr 1fr;
  /* 1px 缝隙露出底色，只在相邻卡片之间形成分隔线 */
  gap: 1px;
  width: 100%;
  min-width: 0;
  border-radius: 16px;
  overflow: hidden;
  background: #8bbfff3d;
}

.geo-flow-node {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: clamp(12px, 1.1vw, 16px);
  row-gap: clamp(12px, 1.6vh, 18px);
  padding: clamp(18px, 1.7vw, 26px) clamp(16px, 1.5vw, 24px);
  /* 左上角一层淡蓝光晕，叠加在深色玻璃底上 */
  background:
    radial-gradient(ellipse 72% 62% at 10% 0%, #2f86ff2e, transparent 70%),
    linear-gradient(160deg, #16253fe6, #0c1a30e6);
  text-align: left;
  transition: background .25s ease;
}

/* 卡片顶部一道渐隐光线 */
.geo-flow-node::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 64%;
  height: 1px;
  background: linear-gradient(90deg, #7fd4ffb3, transparent);
  opacity: .55;
  transition: opacity .25s ease;
}

.geo-flow-node:hover {
  background:
    radial-gradient(ellipse 72% 62% at 10% 0%, #3f9bff40, transparent 72%),
    linear-gradient(160deg, #1c3357f2, #0e2138f2);
}

.geo-flow-node:hover::before {
  opacity: 1;
}

/* 标题左侧序号，增强数据面板的观感 */
.geo-flow-index {
  margin-right: 10px;
  font: 700 19px/1 var(--font-en);
  letter-spacing: .08em;
  color: #5b8fc7;
  transition: color .25s ease;
}

.geo-flow-node:hover .geo-flow-index {
  color: #7fd4ff;
}

.geo-flow-icon {
  display: grid;
  place-items: center;
  width: clamp(50px, 3.4vw, 60px);
  height: clamp(50px, 3.4vw, 60px);
  border: 1px solid #6fc3ff40;
  border-radius: 14px;
  background: linear-gradient(150deg, #a9dcff1f, #0f264114);
  box-shadow: inset 0 1px 0 #ffffff26, 0 8px 20px -12px #4aa8ffcc;
  color: #7fd4ff;
  transition: transform .28s ease, border-color .28s ease, box-shadow .28s ease;
}

.geo-flow-icon svg {
  width: 52%;
  height: 52%;
}

.geo-flow-node:hover .geo-flow-icon {
  transform: translateY(-4px);
  border-color: #7fd4ff8c;
  box-shadow: inset 0 1px 0 #ffffff33, 0 12px 26px -12px #4aa8ffee;
}

.geo-flow-title {
  font-size: clamp(17px, 1.35vw, 21px);
  font-weight: 700;
  color: #fff;
}

.geo-flow-desc {
  grid-column: 1 / -1;
  font-size: clamp(14px, 1.05vw, 16px);
  line-height: 1.7;
  color: #b9cde6;
  text-wrap: pretty;
}

@media(max-width:960px) {
  .featured {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .geo-flow {
    justify-self: center;
  }
}

@media(max-width:620px) {
  .geo-flow {
    border-radius: 12px;
  }
}

@media(max-width:520px) {
  .geo-flow {
    grid-template-columns: 1fr;
  }

  .geo-actions .btn {
    width: 100%;
  }

  .metrics {
    gap: 14px;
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

#partners {
  background: linear-gradient(180deg, #edf5ff, white 72%);
}

.partner-grid {
  list-style: none;
  padding: 0;
  margin: clamp(24px, 5vh, 64px) auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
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
  color: #165cc9;
  font-size: var(--subheading-size);
  font-weight: 700;
  letter-spacing: .1em;
}


@media(max-width:760px) {
  .partner-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .partner-grid li {
    padding: 24px 6px;
  }

}
</style>
