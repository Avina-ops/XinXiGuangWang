<template>
  <PageBanner id="products-hero" class="products-banner" label="PRODUCT CENTER" title="三大业务云，构建企业 AI 增长体系"
    intro="新熙科技以12款标准产品，覆盖品牌建设、智能获客、内容生产、客户运营与经营分析，为企业提供灵活组合的 AI 产品与服务。">
    <template #backdrop>
      <div class="product-spotlight" aria-hidden="true"></div>
    </template>
    <nav id="clouds" class="cloud-nav" aria-label="三大业务云">
      <h2>三大业务云，<span>覆盖企业营销与经营全流程</span></h2>
      <RouterLink v-for="(cloud, i) in clouds" :key="cloud.id" :to="'#' + cloud.id">
        <span class="number">0{{ i + 1 }}</span>
        {{ cloud.label.split(" · ")[1] }}
        <small><b>{{ cloud.products.length }}</b> 款产品</small>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </RouterLink>
    </nav>
  </PageBanner>

  <section v-for="(cloud, i) in clouds" :key="cloud.id" :id="cloud.id" class="cloud-screen"
    :class="i === 1 ? 'section-dark' : 'section-light'" :style="{ '--cloud-color': cloud.accent }"
    :aria-labelledby="cloud.id + '-title'">
    <span v-if="i === 0" id="catalog" aria-hidden="true"></span>
    <div class="container" v-center-catalog="i === 0">
      <div class="catalog-heading reveal">
        <div>
          <div class="sec-tag">PRODUCT PORTFOLIO</div>
          <h2 :id="cloud.id + '-title'">
            <span>{{ cloud.label.split(" · ")[1] }}</span>
            <span class="suite-badge">{{ cloud.label.split(" · ")[0] }}</span>
          </h2>
        </div>
        <div class="cloud-caption">{{ cloud.en }} · {{ cloud.products.length }} 款产品</div>
      </div>
      <div class="heading-rule" aria-hidden="true"></div>
      <p class="cloud-intro reveal">{{ cloud.desc.replace(cloud.en + "。", "") }}</p>
      <ProductGrid class="catalog-grid" :products="cloud.products" accordion />
    </div>
  </section>

  <section id="product-combinations" class="section combo-section">
    <div class="container">
      <div class="sec-head center">
        <div class="sec-tag">PRODUCT COMBINATIONS</div>
        <h2 class="sec-title">按业务需求选择<span class="hl">产品组合</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">从当前目标出发，查看常用产品搭配。</p>
      </div>
      <div class="combo-grid">
        <div v-for="(column, ci) in comboColumns" :key="ci" class="combo-list">
          <article v-for="combo in column" :key="combo.title" class="combo-card">
            <h3>{{ combo.title }}</h3>
            <p>{{ combo.desc }}</p>
            <div class="combo-products">
              <RouterLink v-for="name in combo.products" :key="name" :to="productLink(name)">{{ name }}</RouterLink>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <!-- 服务版本与选型 -->
  <section class="section sku-section" id="sku">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Service Plans</div>
        <h2 class="sec-title">服务版本<span class="hl">与部署方式</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">从轻量订阅到私有化部署，四种服务版本分别面向小微企业、成长型企业、出海品牌与政企机构。</p>
      </div>
      <div class="sku-grid">
        <article v-for="(plan, i) in plans" :key="plan.id" class="sku-card reveal"
          :class="[{ 'is-featured': plan.id === 'growth' }, i && 'reveal-delay-' + i]">
          <header class="sku-head">
            <span class="sku-icon" aria-hidden="true">
              <component :is="planIcons[plan.id]" />
            </span>
            <div>
              <h3 class="sku-name">{{ plan.name }}</h3>
              <p class="sku-sub">{{ plan.subtitle }}</p>
            </div>
          </header>
          <div class="sku-body">
            <div class="sku-group">
              <div class="sku-label">适用对象</div>
              <p class="sku-audience">{{ plan.audience }}</p>
            </div>
            <div class="sku-group">
              <div class="sku-label">包含产品与套件</div>
              <ul class="sku-list">
                <li v-for="item in splitProducts(plan.products)" :key="item">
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
                <span>部署方式</span>
                <strong>{{ plan.deployment }}</strong>
              </div>
              <div class="sku-meta-row">
                <span>计费方式</span>
                <p>{{ plan.price }}</p>
              </div>
            </div>
            <RouterLink class="sku-consult" :to="planLink(plan.id, 'quote')">咨询此版本 →</RouterLink>
          </div>
        </article>
      </div>
      <div class="reveal plan-actions">
        <RouterLink class="btn btn-outline" to="/solutions.html">查看行业解决方案 →</RouterLink>
        <RouterLink class="btn btn-primary" :to="planLink('growth', 'quote')">获取方案报价
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 底部 CTA 与页脚合并为同一屏 -->
  <section id="product-demo" class="products-closing">
    <PageContact eyebrow="GET IN TOUCH" class="products-cta" title="找到适合您的产品组合"
      desc="预约产品演示，了解产品功能与适用方式；也可提交业务需求，咨询产品组合和部署报价。" primary-text="预约产品演示" primary-to="/contact.html?intent=demo#book"
      secondary-text="获取方案报价" secondary-to="/contact.html?intent=quote#book" />
    <SiteFooter />
  </section>
</template>

<script setup>
import { Promotion, TrendCharts, Ship, OfficeBuilding } from "@element-plus/icons-vue";
import { plans } from "../../data/plans";
import ProductGrid from "../../layout/ProductGrid.vue";
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import { clouds } from "../../data/products";
const planIcons = {
  starter: Promotion,
  growth: TrendCharts,
  global: Ship,
  enterprise: OfficeBuilding,
};
const splitProducts = text => text.split(/\s+\+\s+|、/).filter(Boolean);
const combinations = [
  { title: "AI 搜索曝光", desc: "改善品牌在 AI 搜索中的信息呈现。", products: ["全栈 GEO 智擎", "智站通", "智文工场"] },
  { title: "海外市场拓展", desc: "建设海外产品入口，承接采购需求。", products: ["智站通", "全栈 GEO 智擎", "鹰眼拓客", "增长闭环云"] },
  { title: "图文视频生产", desc: "按品牌规范协同制作多渠道内容。", products: ["智文工场", "智图工场", "智视工场"] },
  { title: "短视频营销", desc: "制作视频、安排发布并查看渠道表现。", products: ["智视工场", "智播矩阵", "矩阵通"] },
  { title: "销售拓客跟进", desc: "发现潜客，归集线索并记录销售进度。", products: ["商机引擎", "鹰眼拓客", "智名片", "增长闭环云"] },
  { title: "经营数据分析", desc: "查看渠道、客户与销售转化情况。", products: ["增长闭环云", "经营驾驶舱 BI"] },
];
const comboColumns = [combinations.slice(0, 3), combinations.slice(3)];
const productLink = name => {
  const cloud = clouds.find(item => item.products.some(product => product.name === name));
  return cloud ? `/products.html#${cloud.id}` : "/products.html#catalog";
};
const planLink = (planId, intent) => ({ path: "/contact.html", query: { plan: planId, intent } });

// 以收起时的内容高度计算上方留白，展开详情只占用下方空间。
const vCenterCatalog = {
  mounted(el, { value }) {
    if (!value) return;
    const observer = new ResizeObserver(() => {
      if (!el.querySelector('[aria-expanded="true"]')) {
        el.style.setProperty("--catalog-height", el.offsetHeight + "px");
      }
    });
    observer.observe(el);
    el.catalogObserver = observer;
  },
  unmounted(el) {
    el.catalogObserver?.disconnect();
  },
};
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
  background: #f3f7fc;
}

.combo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(24px, 3vw, 56px);
  align-items: start;
  margin-top: clamp(24px, 3.5dvh, 40px);
}

.combo-list {
  border-top: 1px solid #dbe5f2;
}

.combo-card {
  display: grid;
  grid-template-columns: clamp(130px, 9vw, 160px) minmax(0, 1fr);
  align-items: start;
  column-gap: clamp(12px, 1vw, 20px);
  row-gap: 10px;
  padding: clamp(16px, 1.9vw, 24px) 4px;
  border-bottom: 1px solid #dbe5f2;
}

.combo-card h3 {
  grid-column: 1;
  margin: 0;
  font-size: clamp(16px, 1.3vw, 19px);
  color: #18375e;
  line-height: 1.45;
}

.combo-card p {
  grid-column: 2;
  margin: 0;
  color: #5b6e88;
  font-size: 14px;
  line-height: 1.6;
}

.combo-products {
  grid-column: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.combo-products a {
  padding: 5px 9px;
  border-radius: 18px;
  background: #eaf2ff;
  color: #2459a5;
  font-size: 12px;
}

.combo-products a:hover {
  background: #d8e8ff;
}

.sku-consult {
  display: block;
  margin-top: 14px;
  color: #2465bf;
  font-size: 14px;
  font-weight: 600;
}

@media (max-width: 900px) {
  .combo-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .combo-list+.combo-list {
    border-top: 0;
  }
}

@media (max-width: 600px) {
  .combo-card {
    grid-template-columns: 1fr;
    row-gap: 8px;
  }

  .combo-card h3,
  .combo-card p,
  .combo-products {
    grid-column: 1;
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

#sku .sku-card>* {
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

#sku .sku-group+.sku-group {
  margin-top: 16px;
}

#sku .sku-label {
  margin-bottom: 6px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .02em;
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

#sku .sku-scenario+.sku-meta {
  margin-top: 16px;
}

#sku .sku-meta-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

#sku .sku-meta-row>span {
  font-size: 12px;
  font-weight: 600;
  color: #8b9ab0;
}

#sku .sku-meta-row>strong {
  font-size: 13px;
  font-weight: 600;
  color: #0e1d36;
}

#sku .sku-meta-row>p {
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
#sku .is-featured .sku-meta-row>span {
  color: #ffffffb8;
}

#sku .is-featured .sku-audience,
#sku .is-featured .sku-list li,
#sku .is-featured .sku-meta-row>strong,
#sku .is-featured .sku-meta-row>p {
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
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: calc(100vh - var(--header-height));
  min-height: calc(100dvh - var(--header-height));
  padding-block: clamp(32px, 6dvh, 72px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: radial-gradient(ellipse at 54% 78%, #142849, #070e20 57%, #030712);
  color: #fff;
}

.product-spotlight {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background: url("./spotlight.svg") center / 100% 100% no-repeat;
  mask-image: linear-gradient(to bottom,
      transparent calc(var(--header-height) + 6px),
      #000 calc(var(--header-height) + clamp(60px, 10vh, 110px)));
}

@media (prefers-reduced-motion: no-preference) {
  .product-spotlight {
    animation: spotlight-fade 14s ease-in-out infinite alternate;
  }
}

@keyframes spotlight-fade {
  from {
    opacity: .76;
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

.products-banner :deep(.container > :not(.cloud-nav)) {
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

.products-banner :deep(.breadcrumb) {
  position: relative;
  padding-top: 20px;
}

.products-banner :deep(.breadcrumb)::before {
  content: "";
  position: absolute;
  top: 4px;
  left: 0;
  width: 132px;
  height: 1px;
  background: linear-gradient(90deg, #83dcffb0, #83dcff22);
}

.products-banner :deep(.breadcrumb)::after {
  content: "";
  position: absolute;
  top: 1px;
  left: 64px;
  width: 7px;
  height: 7px;
  transform: rotate(45deg);
  border: 1px solid #83dcff;
  background: #0a1632;
}

.cloud-nav {
  grid-column: 2;
  grid-row: 1 / 5;
  align-self: center;
  width: min(100%, 510px);
  justify-self: end;
}

.cloud-nav h2 {
  margin: 0 0 18px;
  font-size: clamp(21px, 1.75vw, 30px);
  line-height: 1.4;
}

.cloud-nav h2 span,
.cloud-nav .number,
.cloud-nav svg {
  color: #83dcff;
}

.cloud-nav a {
  position: relative;
  display: flex;
  align-items: center;
  gap: clamp(8px, 1vw, 16px);
  padding: 16px clamp(12px, 1.5vw, 22px);
  border: 1px solid #92bbff24;
  border-left-color: #96bdff63;
  border-radius: 6px;
  background:
    radial-gradient(ellipse 44% 40% at 47% 106%, #3478ff57, transparent),
    linear-gradient(110deg, #25396299, #142549a8 55%, #223b67a8);
  box-shadow: inset 0 1px 12px #88baff0d, 0 6px 18px #0108192b;
  color: #f5f8ff;
  font-size: clamp(16px, 1.2vw, 19px);
  font-weight: 600;
}

.cloud-nav a+a {
  margin-top: 13px;
}

.cloud-nav a::after {
  content: "";
  position: absolute;
  inset: auto 12% -1px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #4186ff 38%, #a5d5ff, #4186ff 62%, transparent);
}

.cloud-nav .number {
  font: 500 clamp(24px, 2.3vw, 34px)/1 var(--font-en);
  color: #afcdff;
  font-variant-numeric: tabular-nums;
  padding-right: clamp(10px, 1.25vw, 20px);
  border-right: 1px solid #8bb7ff30;
}

.cloud-nav small {
  margin-left: auto;
  color: #91caff;
  font-size: 14px;
  font-weight: 400;
  white-space: nowrap;
}

.cloud-nav small b {
  font: 600 1.35em/1 var(--font-en);
}

.cloud-nav svg {
  width: 20px;
  height: 20px;
  flex: none;
}

.cloud-nav a:is(:hover, :focus-visible) {
  border-color: #74baff99;
  background-color: #235198;
}

@media(prefers-reduced-motion:no-preference) {
  .cloud-nav svg {
    transition: transform .25s;
  }

  .cloud-nav a:hover svg {
    transform: translateX(5px);
  }
}

.cloud-screen {
  min-height: calc(100vh - var(--header-height));
  min-height: calc(100dvh - var(--header-height));
  padding-block: clamp(32px, 5dvh, 72px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

#cloud1 {
  --corner-art: url("./reach.svg");
  background:
    radial-gradient(ellipse 40% 52% at 0 0, #dfebff, transparent),
    radial-gradient(ellipse 36% 54% at 100% 100%, #dceeff, transparent),
    #f6f9ff;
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

#cloud2 .suite-badge {
  --cloud-color: #67e8f9;
}

#cloud2 .cloud-intro,
#cloud2 :deep(.product-facts),
#cloud2 :deep(.row-desc) {
  color: #ccddf5;
}

#cloud2 .cloud-caption,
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

:is(#cloud1, #cloud2)::before,
:is(#cloud1, #cloud2)::after {
  content: "";
  position: absolute;
  z-index: -1;
  pointer-events: none;
  width: min(38%, 680px);
  aspect-ratio: 5 / 3;
  background: var(--corner-art) center / contain no-repeat;
}

:is(#cloud1, #cloud2)::before {
  top: 0;
  right: 0;
}

:is(#cloud1, #cloud2)::after {
  bottom: 0;
  left: 0;
  transform: rotate(180deg);
}

#cloud3 {
  --trend-width: min(58%, 980px);
  background:
    url("./growth-trend.svg") right bottom / var(--trend-width) auto no-repeat,
    radial-gradient(ellipse 42% 48% at 8% 0%, #dbe8ff, transparent),
    linear-gradient(145deg, #fafbff, #f4f6ff);
}

@media (max-width: 760px) {

  :is(#cloud1, #cloud2)::before,
  :is(#cloud1, #cloud2)::after {
    width: 65%;
    opacity: .65;
  }

  #cloud3 {
    --trend-width: 100%;
  }
}

#catalog {
  position: absolute;
  top: 0;
}

.catalog-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: clamp(22px, 3.6dvh, 48px);
}

.cloud-screen .catalog-heading {
  margin-bottom: 0;
  align-items: center;
}

.catalog-heading h2 {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px 10px;
  width: fit-content;
  margin: 0;
}

.suite-badge {
  display: inline-flex;
  align-items: center;
  flex: none;
  margin-top: .2em;
  padding: 3px 8px;
  border: 1px solid color-mix(in srgb, var(--cloud-color) 35%, transparent);
  border-radius: 3px;
  background: color-mix(in srgb, var(--cloud-color) 9%, transparent);
  color: var(--cloud-color);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .02em;
  line-height: 1.35;
  white-space: nowrap;
}

.cloud-screen .cloud-intro {
  margin-top: 0;
  margin-bottom: clamp(16px, 2.5vh, 30px);
}

.cloud-caption {
  text-align: right;
  color: #526680;
  font-size: 15px;
}

.cloud-intro {
  margin: -8px 0 30px;
  font-size: var(--intro-size);
  color: #526680;
}

@media(min-width:1001px) and (max-height:960px) {
  #cloud1 {
    padding-block: 20px;
  }
}

@media(min-width:1001px) and (max-height:820px),
(min-width:1001px) and (max-width:1200px) and (max-height:960px) {
  #cloud1 {
    padding-block: 14px;
  }
}

@media(max-width: 850px) {
  .products-banner :deep(.container) {
    display: block;
  }

  .cloud-nav {
    width: 100%;
    margin-top: 38px;
  }

  .catalog-heading {
    flex-direction: column;
    align-items: start;
  }

  .cloud-caption {
    text-align: left;
  }
}

@media(max-width: 560px) {
  .products-banner {
    padding-block: 44px;
  }

  .cloud-nav a {
    padding: 12px 9px;
    gap: 6px;
    font-size: 15px;
  }

  .cloud-nav small {
    font-size: 13px;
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
  padding: calc(var(--header-height) + clamp(22px, 4dvh, 52px)) 0 clamp(26px, 4.5dvh, 56px);
}

.products-closing :deep(.footer) {
  padding-block: clamp(22px, 3.2dvh, 44px);
}

.products-closing :deep(.footer-bottom) {
  margin-top: clamp(16px, 2.2dvh, 28px);
  padding-top: clamp(12px, 1.6dvh, 18px);
}

@media (min-width: 1001px) {

  #products-hero,
  section.cloud-screen[id],
  #sku.sku-section {
    min-height: 100vh;
    min-height: 100dvh;
    padding-block: calc(var(--header-height) + 2dvh) 2dvh;
  }

  #cloud1:has([aria-expanded="true"]) {
    justify-content: flex-start;
  }

  #cloud1>.container:has([aria-expanded="true"]) {
    margin-top: max(0px, (96dvh - var(--header-height) - var(--catalog-height)) / 2);
  }
}

@media (max-width: 1000px) {
  #products-hero {
    padding-top: calc(var(--header-height) + 36px);
  }
}

/* Compact the comparison, keeping every feature and the shared heading scale. */
@media (min-width:1001px) and (max-height:960px) {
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

  #sku .sku-group+.sku-group {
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

@media (min-width:1001px) and (max-height:820px) {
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

  #sku .sku-meta-row> :is(p, strong) {
    display: inline;
  }

  #sku .sku-meta-row>span {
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
