<template>
  <section
    id="products-hero"
    class="page-banner channel-banner brand-hero products-banner"
  >
    <div class="product-spotlight" aria-hidden="true"></div>
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="container">
      <div class="page-banner-tag">PRODUCT PORTFOLIO</div>
      <h1 class="page-banner-title">企业智能营销与客户增长产品中心</h1>
      <div class="heading-rule" aria-hidden="true"></div>
      <p class="page-banner-desc">
        新熙的 12 款 AI
        产品帮助市场团队制作内容、吸引买家，帮助销售跟进商机，也让管理者看清哪些渠道带来了成交。
      </p>
      <div class="banner-actions">
        <RouterLink class="btn btn-lg btn-primary" to="#product-guide"
          >按需求找产品</RouterLink
        >
        <RouterLink
          class="btn btn-lg btn-outline-light"
          to="/contact.html?intent=demo#book"
          >预约产品演示</RouterLink
        >
      </div>
      <ProductOrbit />
    </div>
    <div class="hero-stats">
      <HeroStats :stats="stats" />
    </div>
  </section>

  <ProductGuide @select="selection = { id: $event }" />

  <section
    v-for="(cloud, i) in displayClouds"
    :key="cloud.id"
    :id="cloud.id"
    class="cloud-screen"
    :class="i === 1 ? 'section-dark' : 'section-light'"
    :style="{ '--cloud-color': cloud.accent }"
    :aria-labelledby="cloud.id + '-title'"
  >
    <span v-if="i === 0" id="clouds" aria-hidden="true"></span>
    <span v-if="i === 0" id="catalog" aria-hidden="true"></span>
    <div class="container">
      <div class="catalog-heading reveal">
        <div class="sec-tag">{{ cloud.en }}</div>
        <h2 :id="cloud.id + '-title'">{{ cloud.label.split(" · ")[1] }}</h2>
        <RouterLink
          class="btn btn-primary catalog-demo"
          to="/contact.html?intent=demo#book"
        >
          预约产品演示
        </RouterLink>
      </div>
      <div class="heading-rule" aria-hidden="true"></div>
      <p class="cloud-intro reveal">
        <strong>{{ cloud.promise }}。</strong>{{ cloud.desc }}
      </p>
      <ProductGrid
        class="catalog-grid"
        :products="cloud.products"
        accordion
        :selection="selection"
      >
        <template #related="{ product }">
          <RouterLink
            v-if="related[product.icon]"
            :to="related[product.icon].to"
          >
            {{ related[product.icon].label }} →
          </RouterLink>
        </template>
      </ProductGrid>
    </div>
    <ul
      v-if="highlights[cloud.id]"
      class="trust"
      :aria-label="cloud.label + '能力'"
    >
      <li v-for="item in highlights[cloud.id]" :key="item">{{ item }}</li>
    </ul>
  </section>

  <section id="product-combinations" class="section section-dark combo-section">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">PRODUCT SOLUTIONS</div>
        <h2 class="sec-title">
          让产品之间的配合，<span class="hl">带来更多业务价值</span>
        </h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">
          从推出一款新品到开拓海外市场，看看团队如何用不同产品完成每一步工作。
        </p>
      </div>
      <table class="combo-grid reveal">
        <thead>
          <tr>
            <th>核心业务场景</th>
            <th>推荐产品组合</th>
            <th>团队如何使用</th>
            <th aria-label="方案咨询"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="combo in combinations" :key="combo.title">
            <th scope="row">{{ combo.title }}</th>
            <td>
              <div class="combo-products">
                <RouterLink
                  v-for="p in combo.products"
                  :key="p.icon"
                  :to="'#product-' + p.icon"
                  @click.exact="selection = { id: p.icon }"
                  >{{ p.name }}</RouterLink
                >
              </div>
            </td>
            <td>{{ combo.desc }}</td>
            <td>
              <RouterLink
                :to="{
                  path: '/contact.html',
                  query: { intent: 'quote', interest: combo.title + '组合' },
                  hash: '#book',
                }"
              >
                咨询产品组合 →</RouterLink
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- 服务版本与选型 -->
  <section class="section sku-section" id="sku">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">SERVICE PLANS</div>
        <h2 class="sec-title">
          您的企业，<span class="hl">适合从哪个版本开始？</span>
        </h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">
          先明确团队需要哪些产品，再比较云端订阅、海外运营托管和专属部署的服务范围与计费方式。
        </p>
      </div>
      <div class="sku-grid">
        <article
          v-for="(plan, i) in plans"
          :key="plan.id"
          class="sku-card reveal"
          :class="[
            { 'is-featured': plan.id === 'growth' },
            i && 'reveal-delay-' + i,
          ]"
        >
          <header class="sku-head">
            <span class="sku-icon" aria-hidden="true">
              <component :is="planIcons[plan.id]" />
            </span>
            <div>
              <h3 class="sku-name">{{ plan.name }}</h3>
              <p class="sku-sub">{{ plan.selectionGuide }}</p>
            </div>
          </header>
          <div class="sku-body">
            <div class="sku-group">
              <div class="sku-label">适用对象</div>
              <p class="sku-audience">{{ plan.audience }}</p>
            </div>
            <div class="sku-group">
              <div class="sku-label">核心产品与服务</div>
              <ul class="sku-list">
                <li v-for="item in plan.products" :key="item">
                  <svg class="sku-check" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8.4 6.4 11.8 13 4.6" />
                  </svg>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
            <p class="sku-scenario">{{ plan.scenario }}</p>
            <div class="sku-meta">
              <div class="sku-meta-row">
                <span>部署与交付</span>
                <strong>{{ plan.deployment }}</strong>
              </div>
              <div class="sku-meta-row">
                <span>计费方式</span>
                <p>{{ plan.price }}</p>
              </div>
            </div>
            <RouterLink class="sku-consult" :to="planLink(plan.id, 'quote')"
              >咨询此版本 →</RouterLink
            >
          </div>
        </article>
      </div>
      <div class="reveal plan-actions">
        <RouterLink class="btn btn-outline" to="/solutions.html"
          >查看行业解决方案 →</RouterLink
        >
        <RouterLink class="btn btn-primary" to="/contact.html?intent=quote#book"
          >获取方案报价
          <svg
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <section id="product-faq" class="section section-light">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">FAQ</div>
        <h2 class="sec-title">选产品前，您可能还想了解</h2>
        <div class="heading-rule" aria-hidden="true"></div>
      </div>
      <div class="selection-questions reveal">
        <details
          v-for="([question, answer], i) in questions"
          :key="question"
          name="product-selection"
          :open="i === 0"
        >
          <summary>{{ question }}</summary>
          <p>{{ answer }}</p>
        </details>
      </div>
    </div>
  </section>

  <!-- 底部 CTA 与页脚合并为同一屏 -->
  <section id="product-demo" class="products-closing">
    <PageContact
      eyebrow="PRODUCT CONSULTATION"
      class="products-cta"
      title="还不确定从哪款产品开始？"
      desc="告诉我们您现在如何获客、团队在哪一步遇到了困难。我们会结合您的业务演示相关产品，说明适用范围、实施方式和费用构成。"
      primary-text="预约产品演示"
      primary-to="/contact.html?intent=demo#book"
      secondary-text="获取方案报价"
      secondary-to="/contact.html?intent=quote#book"
    />
    <SiteFooter />
  </section>
</template>

<script setup>
import {
  Promotion,
  TrendCharts,
  Ship,
  OfficeBuilding,
} from "@element-plus/icons-vue";
import { ref } from "vue";
import { plans } from "../../data/plans";
import ProductGrid from "../../layout/ProductGrid.vue";
import ProductOrbit from "./ProductOrbit.vue";
import ProductGuide from "./ProductGuide.vue";
import HeroStats from "../../layout/HeroStats.vue";
import PageContact from "../../layout/PageContact.vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import { clouds } from "../../data/products";
import { combinations } from "../../data/combinations";

const stats = [
  { value: 3, label: "", tail: "大业务云" },
  { value: 4, label: "", tail: "种服务版本" },
  { value: 12, label: "", tail: "款产品" },
  { display: "N+", label: "", tail: "个组合方案" },
];
const selection = ref(null);
const questions = [
  [
    "已经有官网，想提高 AI 搜索可见度，可以从哪里开始？",
    "先选几个买家常问的问题，用全栈 GEO 智擎查看回答中是否提到您的品牌、引用了哪些页面。再对照现有官网，判断哪些产品参数、应用案例或常见问题需要补充。",
  ],
  [
    "三款产品都和短视频有关，怎么选？",
    "缺少成片，用智视工场剪辑和制作讲解视频。账号多、排期难，用矩阵通统一发布。想知道哪些视频带来咨询，用智播矩阵跟踪互动和线索。",
  ],
  [
    "已有 CRM，还需要增长闭环云吗？",
    "先看现有系统能否分配询盘、记录跟进任务和追踪报价进度。如果只缺渠道分析，可以重点了解经营驾驶舱 BI。能否接入现有系统，需要结合接口、数据字段和权限确认。",
  ],
  [
    "标准版已有 12 款产品，出海专业版多了哪些服务？",
    "标准版以云端产品订阅为主。出海专业版围绕多语言独立站建设、海外 GEO 优化和运营托管安排服务，适合需要团队协助建站和持续运营的企业。",
  ],
  [
    "只需要其中一两款产品，如何询价？",
    "点击产品列表右上角的“预约产品演示”，说明您关注的产品、使用人数、预计用量和需要的服务。顾问可据此确认单独订购或套餐选项，以及建站、托管等服务的费用。",
  ],
];
const planIcons = {
  starter: Promotion,
  growth: TrendCharts,
  global: Ship,
  enterprise: OfficeBuilding,
};
const order = ["01", "07", "06", "03", "02", "04", "05"];
const displayClouds = clouds.map((cloud) =>
  cloud.id !== "cloud1"
    ? cloud
    : {
        ...cloud,
        products: [...cloud.products].sort(
          (a, b) => order.indexOf(a.icon) - order.indexOf(b.icon),
        ),
      },
);
const related = {
  "01": { to: "/solutions.html#global", label: "制造业出海方案" },
  "08": { to: "/solutions.html#public", label: "政企可信传播方案" },
  11: { to: "/solutions.html#applications", label: "客户案例" },
  12: { to: "#product-combinations", label: "查看产品组合" },
};
const highlights = {
  cloud2: [
    "企业知识驱动",
    "品牌表达统一",
    "内容来源可溯",
    "审核流程可控",
    "数字资产沉淀",
  ],
  cloud3: ["客户资产管理", "销售过程协同", "渠道转化分析", "经营数据洞察"],
};
const planLink = (planId, intent) => ({
  path: "/contact.html",
  query: { plan: planId, intent },
  hash: "#book",
});
</script>

<style scoped>
.plan-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-top: 26px;
}

#product-combinations {
  background:
    radial-gradient(ellipse at 85% 0%, #1c498a66, transparent 55%),
    linear-gradient(145deg, #071127, #0b1d3c);
  color: #f3f8ff;
}

#product-combinations .sec-title {
  color: #f3f8ff;
}

#product-combinations :is(.sec-tag, .hl) {
  color: #80dfff;
}

#product-combinations .sec-desc {
  color: #bdcee7;
}

/* 内容工场底部能力条：整条贴屏底，只留顶部一条分割线 */
#cloud2 {
  padding-bottom: 0;
}

/* 数智经营云底部四项能力贴齐屏幕底边 */
#cloud3 {
  padding-bottom: 0;
}

#cloud3 .trust {
  background: #ffffff8c;
  border-color: #1735631f;
  backdrop-filter: blur(8px);
}

#cloud3 .trust li {
  color: #29456f;
  border-color: #1735631f;
  text-shadow: none;
}

#cloud3 .trust li::before {
  display: none;
}

@media (min-width: 901px) {
  #cloud2 .trust {
    grid-template-columns: repeat(5, 1fr);
  }
}

@media (max-width: 900px) {
  #cloud2 .trust li:last-child {
    grid-column: 1 / -1;
  }
}

.trust {
  width: 100%;
  margin: auto 0 0;
  padding: clamp(11px, 1.7dvh, 16px) clamp(20px, 3.6vw, 72px);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  list-style: none;
  text-align: center;
  border-top: 1px solid #ffffff1a;
  background: #ffffff08;
}

.trust li {
  padding-inline: clamp(8px, 1vw, 16px);
  color: #d8ecff;
  font-size: clamp(14px, 1.05vw, 16px);
  letter-spacing: 0.04em;
  text-shadow: 0 0 16px #46b6ff66;
}

.trust li::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: 10px;
  border-radius: 50%;
  background: #7ee7ff;
  box-shadow:
    0 0 10px #4fb9ff,
    0 0 22px #2f8bff80;
  vertical-align: middle;
}

.trust li + li {
  border-left: 1px solid #86bdff2e;
}

.combo-grid {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: clamp(14px, 1vw, 16px);
  line-height: 1.6;
  color: #c7d7ee;
}

.combo-grid :is(td, th) {
  padding: clamp(10px, 1.55vh, 19px) 14px;
}

.combo-grid thead {
  background: #16396b;
  color: white;
}

.combo-grid tbody tr {
  border-bottom: 1px solid #87baff38;
}

.combo-grid tbody th {
  color: #f1f6ff;
  font-size: 1.1em;
}

.combo-grid :is(th, a) {
  white-space: nowrap;
}

.combo-grid td:nth-child(2) {
  width: 36%;
}

.combo-grid a {
  color: #86deff;
  font-weight: 600;
}

.sku-consult {
  color: #1456b5;
  font-weight: 600;
}

.combo-grid a:hover,
.sku-consult:hover {
  text-decoration: underline;
}

.combo-products {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.combo-products a {
  background: #397de638;
  color: #c5e3ff;
  padding: 3px 9px;
  border-radius: 4px;
}

.sku-consult {
  display: block;
  margin-top: 14px;
  font-size: 14px;
}

#sku .is-featured .sku-consult {
  color: white;
}

@media (max-width: 900px) {
  .trust {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 16px;
  }

  .trust li {
    font-size: 14px;
  }

  .trust li:nth-child(odd) {
    border-left: none;
  }

  .combo-grid,
  .combo-grid tbody,
  .combo-grid tr,
  .combo-grid :is(th, td) {
    display: block;
  }

  .combo-grid thead {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    overflow: hidden;
  }

  .combo-grid tr {
    padding: 12px 0;
  }

  .combo-grid :is(td, th) {
    padding: 5px 0;
  }

  .combo-grid td:nth-child(2) {
    width: auto;
  }
}

#sku {
  background: #f4f7fc;
  padding-block: clamp(44px, 5.2vw, 70px);
}

#sku .sec-head {
  margin-bottom: clamp(24px, 3.4vh, 36px);
}

#sku .sec-title {
  color: #0b1a33;
}

#sku .sec-title .hl {
  color: inherit;
  background: none;
  -webkit-text-fill-color: currentColor;
}

#sku .sec-desc {
  max-width: 720px;
  font-size: clamp(14px, 1.1vw, 17px);
  line-height: 1.7;
  color: #68768a;
}

#sku .sku-grid {
  gap: 14px;
  align-items: stretch;
}

#sku .sku-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 24px 22px 20px;
  border: 1px solid #e7edf7;
  border-radius: 4px;
  background: #fff;
  box-shadow: 0 8px 26px #1438780a;
}

#sku .sku-card > * {
  position: relative;
  z-index: 1;
}

#sku .sku-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 0 0 18px;
  border-bottom: 1px solid #e9eff7;
  background: none;
  color: inherit;
}

#sku .sku-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: linear-gradient(135deg, #2f9bff, #1a63ef);
  color: #fff;
  font-size: 20px;
}

#sku .sku-icon svg {
  width: 19px;
  height: 19px;
}

#sku .sku-name {
  margin: 0;
  font-size: 19px;
  font-weight: 700;
  line-height: 1.35;
  color: #0e1d36;
}

#sku .sku-sub {
  margin: 3px 0 0;
  font-size: 12.5px;
  line-height: 1.45;
  color: #8a98ad;
}

#sku .sku-body {
  padding: 18px 0 0;
  display: flex;
  flex: 1;
  flex-direction: column;
}

#sku .sku-group + .sku-group {
  margin-top: 16px;
}

#sku .sku-label {
  margin-bottom: 6px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #8b9ab0;
}

#sku .sku-audience {
  margin: 0;
  font-size: 13px;
  line-height: 1.65;
  color: #4d5b70;
}

#sku .sku-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

#sku .sku-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  line-height: 1.55;
  color: #4d5b70;
}

#sku .sku-check {
  flex: none;
  width: 14px;
  height: 14px;
  margin-top: 2.5px;
  fill: none;
  stroke: #2f80ed;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

#sku .sku-meta {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid #edf2f8;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

#sku .sku-scenario {
  margin: 14px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: #ffffffeb;
}

#sku .sku-meta {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid #edf2f8;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

#sku .sku-scenario + .sku-meta {
  margin-top: 16px;
}

#sku .sku-meta-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

#sku .sku-meta-row > span {
  font-size: 12px;
  font-weight: 600;
  color: #8b9ab0;
}

#sku .sku-meta-row > strong {
  font-size: 13px;
  font-weight: 600;
  color: #0e1d36;
}

#sku .sku-meta-row > p {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: #5a687c;
}

#sku .sku-card.is-featured {
  border-color: transparent;
  background: linear-gradient(135deg, #0c7dee 0%, #219df5 55%, #1a7ff0 100%);
  box-shadow: 0 16px 38px #1c7cf03d;
  color: #fff;
}

#sku .sku-card.is-featured::before {
  content: "";
  position: absolute;
  top: -92px;
  right: -76px;
  width: 240px;
  height: 240px;
  border: 16px solid #ffffff1a;
  border-radius: 50%;
  box-shadow:
    0 0 0 26px #ffffff12,
    0 0 0 54px #ffffff0d;
  pointer-events: none;
  z-index: 0;
}

#sku .is-featured .sku-head {
  border-bottom-color: #ffffff2e;
}

#sku .is-featured .sku-icon {
  background: #fff;
  color: #1a6fea;
}

#sku .is-featured .sku-name {
  color: #fff;
}

#sku .is-featured .sku-sub {
  color: #ffffffc7;
}

#sku .is-featured .sku-label,
#sku .is-featured .sku-meta-row > span {
  color: #ffffffb8;
}

#sku .is-featured .sku-audience,
#sku .is-featured .sku-list li,
#sku .is-featured .sku-meta-row > strong,
#sku .is-featured .sku-meta-row > p {
  color: #fff;
}

#sku .is-featured .sku-check {
  stroke: #fff;
}

#sku .is-featured .sku-meta {
  border-top-color: #ffffff2e;
}

@media (max-width: 1000px) {
  #sku .sku-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  #sku .sku-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  #sku .sku-card {
    padding: 22px 20px 20px;
  }
}

.products-banner {
  overflow: hidden;
  min-height: calc(100vh - var(--header-height));
  min-height: calc(100dvh - var(--header-height));
  padding-block: clamp(32px, 6dvh, 72px) 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #fff;
}

#products-hero,
#site-content.screens > #products-hero.brand-hero {
  padding-block-end: 0;
}

.products-banner > .container {
  flex: 1;
  min-height: 0;
}

#products-hero .hero-stats {
  background: linear-gradient(#03091933, #03091988);
  border-top: 1px solid #a8cdff18;
}

#products-hero .hero-stats .hero-stats-inner {
  width: 100%;
  max-width: none;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

@media (max-width: 540px) {
  #products-hero .hero-stats .hero-stats-inner {
    padding-right: 44px;
  }
}

.product-spotlight {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background: url("./spotlight.svg") center / 100% 100% no-repeat;
  mask-image: linear-gradient(
    to bottom,
    transparent calc(var(--header-height) + 6px),
    #000 calc(var(--header-height) + clamp(60px, 10vh, 110px))
  );
}

@media (prefers-reduced-motion: no-preference) {
  .product-spotlight {
    animation: spotlight-fade 14s ease-in-out infinite alternate;
  }
}

.product-spotlight::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      circle at 6% 24%,
      #e5faff 1px,
      #65adff66 2px,
      transparent 9px
    ),
    radial-gradient(circle at 32% 16%, #92cfff 1px, transparent 2px),
    radial-gradient(circle at 57% 21%, #abdfff 1px, transparent 3px),
    radial-gradient(
      circle at 94% 19%,
      #e5faff 1px,
      #65adff66 2px,
      transparent 10px
    ),
    radial-gradient(circle at 97% 72%, #abdfff 1px, transparent 3px),
    radial-gradient(circle at 83% 89%, #bddeff 1px, transparent 2px),
    radial-gradient(
      circle at 48% 85%,
      #e5faff 1px,
      #65adff55 2px,
      transparent 8px
    ),
    radial-gradient(circle at 9% 82%, #92cfff 1px, transparent 3px),
    radial-gradient(ellipse 24% 32% at 100% 17%, #417fff20, transparent),
    radial-gradient(ellipse 18% 30% at 0 80%, #458fff17, transparent);
}

@keyframes spotlight-fade {
  from {
    opacity: 0.76;
  }

  to {
    opacity: 1;
  }
}

.products-banner :deep(.container) {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: var(--equal-columns);
  column-gap: var(--column-gap);
  align-content: center;
  width: min(90%, 1280px);
}

.products-banner :deep(.container > :not(.product-orbit)) {
  grid-column: 1;
}

.products-banner :deep(.page-banner-tag) {
  align-self: end;
  color: #9fb5d4;
  letter-spacing: 3px;
  font-size: 12px;
}

.products-banner :deep(.page-banner-title) {
  color: #fff;
  text-shadow: 0 6px 28px #00000040;
}

.products-banner :deep(.page-banner-desc) {
  margin: 0 0 16px;
  color: #a9bcd8;
}

section.cloud-screen[id] {
  justify-content: flex-start;
  overflow-anchor: none;
}

section.cloud-screen[id] > .container {
  margin-block: 0;
}

.cloud-screen {
  min-height: calc(100vh - var(--header-height));
  min-height: calc(100dvh - var(--header-height));
  padding-block: clamp(32px, 5dvh, 72px);
  display: flex;
  flex-direction: column;
}

#cloud1 {
  --corner-art: url("./reach.svg");
  background:
    radial-gradient(ellipse 40% 52% at 0 0, #dfebff, transparent),
    radial-gradient(ellipse 36% 54% at 100% 100%, #dceeff, transparent), #f6f9ff;
}

#cloud2 {
  --corner-art: url("./circuit.svg");
  background:
    radial-gradient(ellipse 55% 55% at 92% 16%, #234a8c85, transparent 72%),
    radial-gradient(ellipse 48% 48% at 8% 84%, #1a438a80, transparent 72%),
    linear-gradient(#72b8ff09 1px, transparent 1px) center / 44px 44px,
    linear-gradient(90deg, #72b8ff09 1px, transparent 1px) center / 44px 44px,
    linear-gradient(205deg, #050a1a, #091532 46%, #050c1f);
}

#cloud2 .cloud-intro,
#cloud2 :deep(.product-facts),
#cloud2 :deep(.row-desc) {
  color: #ccddf5;
}

#cloud2 :deep(.row-title small) {
  color: #9eb9df;
}

#cloud2 :deep(.row-title) {
  color: #fff;
}

#cloud2 :deep(.accordion-list),
#cloud2 :deep(.accordion-row) {
  border-color: #81baff38;
}

#cloud2 :deep(.accordion-row-head:hover) {
  background: #498fee1a;
}

#cloud2 :deep(.detail-tags span) {
  background: #2783d333;
  color: #a4eaff;
}

#cloud2 :deep(.product-facts dt),
#cloud2 :deep(.accordion-row:not(.open) .row-toggle) {
  color: #67e8f9;
}

:is(#cloud1, #cloud2)::before {
  content: "";
  position: absolute;
  z-index: -1;
  pointer-events: none;
  width: min(38%, 680px);
  aspect-ratio: 5 / 3;
  background: var(--corner-art) center / contain no-repeat;
  top: 0;
  right: 0;
}

#cloud3 {
  --trend-width: min(58%, 980px);
  background:
    url("./growth-trend.svg") right bottom / var(--trend-width) auto no-repeat,
    radial-gradient(ellipse 42% 48% at 8% 0%, #dbe8ff, transparent),
    linear-gradient(145deg, #fafbff, #f4f6ff);
}

@media (max-width: 760px) {
  :is(#cloud1, #cloud2)::before {
    width: 65%;
    opacity: 0.65;
  }

  #cloud3 {
    --trend-width: 100%;
  }
}

#clouds,
#catalog {
  position: absolute;
  top: 0;
}

.catalog-heading {
  display: grid;
  grid-template-columns: 1fr auto;
  column-gap: 10px;
  margin-bottom: 0;
  align-items: center;
}

.cloud-screen .sec-tag {
  grid-column: 1 / -1;
  margin-bottom: 8px;
  font-size: 14px;
  letter-spacing: 2.2px;
}

.selection-questions {
  max-width: 960px;
  margin: auto;
}

.selection-questions details {
  border-bottom: 1px solid #dbe4ef;
}

.selection-questions summary {
  cursor: pointer;
  padding: clamp(14px, 2.4vh, 26px) 0;
  font-size: clamp(17px, 1.4vw, 22px);
  font-weight: 600;
  color: #172d50;
}

.selection-questions details[open] summary {
  color: #1d56ba;
}

.selection-questions p {
  margin: 0 0 20px;
  line-height: 1.8;
  color: #526680;
}

.catalog-heading h2 {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px 10px;
  width: fit-content;
  margin: 0;
}

.cloud-screen .cloud-intro {
  margin-top: 0;
  margin-bottom: clamp(16px, 2.5vh, 30px);
}

.cloud-intro {
  margin: -8px 0 30px;
  font-size: var(--intro-size);
  color: #526680;
}

@media (max-width: 850px) {
  .products-banner :deep(.container) {
    display: block;
  }

  .catalog-demo {
    padding-inline: 10px;
    font-size: 13px;
    white-space: nowrap;
  }
}

@media (max-width: 560px) {
  .products-banner {
    padding-block: 44px 0;
  }
}

/* 末屏：CTA 与页脚合并占满同一屏 */
.products-closing {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 0;
}

.products-closing .products-cta {
  flex: 1 0 auto;
  display: grid;
  align-content: center;
  padding: calc(var(--header-height) + clamp(22px, 4dvh, 52px)) 0
    clamp(26px, 4.5dvh, 56px);
}

.products-closing :deep(.footer) {
  padding-block: clamp(22px, 3.2dvh, 44px);
}

.products-closing :deep(.footer-bottom) {
  margin-top: clamp(16px, 2.2dvh, 28px);
  padding-top: clamp(12px, 1.6dvh, 18px);
}

@media (min-width: 1001px) {
  section.cloud-screen[id] {
    min-height: 100vh;
    min-height: 100dvh;
    /* 顶部位置只取决于视口，避免手风琴动画改变整屏位置。 */
    padding-block: max(
        calc(var(--header-height) + 16px),
        calc(50dvh - var(--catalog-offset, 245px))
      )
      0;
  }

  section#cloud1.cloud-screen {
    --catalog-offset: 320px;
  }

  section#cloud3.cloud-screen {
    --catalog-offset: 210px;
  }

  section.cloud-screen[id] > .container {
    padding-bottom: 12px;
  }

  .cloud-screen .trust {
    flex-shrink: 0;
  }

  .cloud-screen :deep(.accordion-row-detail) {
    padding-bottom: 12px;
    row-gap: 6px;
  }

  .cloud-screen :deep(.accordion-row-detail > *) {
    grid-column: 1 / -1;
  }

  @media (max-height: 1000px) {
    .cloud-screen :deep(.accordion-row-head) {
      padding-block: clamp(6px, 1.1dvh, 10px);
    }

    .cloud-screen :deep(.row-desc) {
      line-height: 1.45;
    }

    .cloud-screen :deep(.product-facts) {
      line-height: 1.45;
      row-gap: 4px;
    }
  }

  #products-hero,
  #sku.sku-section {
    min-height: 100vh;
    min-height: 100dvh;
    padding-block: calc(var(--header-height) + 2dvh) 2dvh;
  }

  #products-hero {
    padding-block-end: 0;
  }
}

@media (max-width: 1000px) {
  #products-hero {
    padding-top: calc(var(--header-height) + 36px);
  }
}

/* Compact the comparison, keeping every feature and the shared heading scale. */
@media (min-width: 1001px) and (max-height: 960px) {
  #sku .sec-desc {
    max-width: 52em;
  }

  #sku .sec-head {
    margin-bottom: 16px;
  }

  #sku .sku-card {
    padding: 16px;
  }

  #sku .sku-head {
    padding-bottom: 10px;
  }

  #sku .sku-body {
    padding-top: 10px;
  }

  #sku .sku-list {
    gap: 4px;
  }

  #sku .sku-group + .sku-group {
    margin-top: 8px;
  }

  #sku .sku-meta {
    padding-top: 8px;
    gap: 4px;
  }

  #sku .plan-actions {
    margin-top: 16px;
  }
}

@media (min-width: 1001px) and (max-height: 820px) {
  #sku.sku-section {
    padding-block: calc(var(--header-height) + 8px) 8px;
  }

  #sku .sku-card {
    padding: 10px 12px;
  }

  #sku .sku-body {
    padding-top: 6px;
  }

  #sku .sku-head {
    padding-bottom: 6px;
  }

  #sku .sec-head {
    margin-bottom: 8px;
  }

  #sku .plan-actions .btn {
    padding-block: 8px;
  }

  #sku .sku-head {
    gap: 8px;
  }

  #sku .sku-name {
    font-size: 17px;
  }

  #sku .sku-meta-row {
    display: block;
  }

  #sku .sku-meta-row > :is(p, strong) {
    display: inline;
  }

  #sku .sku-meta-row > span {
    margin-right: 8px;
  }

  #sku .sku-list {
    gap: 2px;
  }

  #sku .sku-label {
    margin-bottom: 2px;
  }

  #sku .plan-actions {
    margin-top: 10px;
  }
}
</style>
