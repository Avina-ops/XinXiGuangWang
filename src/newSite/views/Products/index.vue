<template>
  <PageBanner id="products-hero" class="products-banner" label="PRODUCT CENTER" title="产品中心"
    intro="按业务需求了解 12 款标准产品，比较订阅服务与私有化部署方式。">
    <nav id="clouds" class="cloud-nav" aria-label="三大核心业务云">
      <h2>三大核心业务云 · <span>全链路覆盖</span></h2>
      <RouterLink v-for="(cloud, i) in clouds" :key="cloud.id" :to="'#' + cloud.id">
        <span class="number">0{{ i + 1 }}</span>
        {{ cloud.label.split(" · ")[1] }}
        <small>{{ cloud.products.length }} 款产品</small>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </RouterLink>
    </nav>
  </PageBanner>

  <section v-for="(cloud, i) in clouds" :key="cloud.id" :id="cloud.id" class="cloud-screen"
    :class="i === 1 ? 'section-white' : 'section-light'" :style="{ '--cloud-color': cloud.accent }"
    :aria-labelledby="cloud.id + '-title'">
    <span v-if="i === 0" id="catalog" aria-hidden="true"></span>
    <div class="container">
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
      <p class="cloud-intro reveal">{{ cloud.desc.replace(cloud.en + "。", "") }}</p>
      <ProductGrid class="catalog-grid" :class="{ 'split-layout': cloud.products.length === 2 }"
        :products="cloud.products" />
    </div>
  </section>

  <!-- 服务版本与选型 -->
  <section class="section sku-section" id="sku">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Service Plans</div>
        <h2 class="sec-title">服务版本<span class="hl">与部署方式</span></h2>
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
            <p v-if="plan.id === 'growth'" class="sku-scenario">{{ plan.scenario }}</p>
            <div class="sku-meta">
              <div class="sku-meta-row">
                <span>部署方式</span>
                <strong>{{ plan.deployment }}</strong>
              </div>
              <div class="sku-meta-row">
                <span>定价与收费模式</span>
                <p>{{ plan.price }}</p>
              </div>
            </div>
          </div>
        </article>
      </div>
      <div class="reveal plan-actions">
        <RouterLink class="btn btn-outline" to="/solutions.html">查看行业解决方案 →</RouterLink>
        <RouterLink class="btn btn-primary" to="/contact.html">获取专属方案报价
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
      desc="预约产品演示，我们的顾问团队将根据您的业务场景，推荐最匹配的产品与方案组合。" primary-text="免费预约演示" secondary-text="获取方案报价" />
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
</script>

<style scoped>
.plan-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-top: 26px;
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
  min-height: calc(100vh - var(--header-height));
  min-height: calc(100dvh - var(--header-height));
  padding-block: clamp(32px, 6dvh, 72px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.products-banner :deep(.container) {
  display: grid;
  grid-template-columns: var(--equal-columns);
  column-gap: var(--column-gap);
  align-content: center;
  width: min(90%, 1280px);
}

.products-banner :deep(.container > :not(.cloud-nav)) {
  grid-column: 1
}

.products-banner :deep(.page-banner-tag) {
  align-self: end
}

.products-banner :deep(.page-banner-desc) {
  margin: 0 0 16px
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
  color: #83dcff
}

.cloud-nav a {
  display: flex;
  align-items: center;
  gap: clamp(14px, 1.6vw, 26px);
  border-top: 1px solid #ffffff30;
  padding: 15px 0;
  font-size: clamp(17px, 1.3vw, 21px);
}

.cloud-nav a:last-child {
  border-bottom: 1px solid #ffffff30
}

.cloud-nav .number {
  font: 14px var(--font-en);
  letter-spacing: .08em
}

.cloud-nav small {
  margin-left: auto;
  color: #c7d6eb;
  font-size: 14px
}

.cloud-nav a:is(:hover, :focus-visible) {
  color: #83dcff
}

@media(prefers-reduced-motion:no-preference) {
  .cloud-nav svg {
    transition: transform .25s
  }

  .cloud-nav a:hover svg {
    transform: translateX(5px)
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

#catalog {
  position: absolute;
  top: 0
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
  margin-bottom: clamp(16px, 2.5vh, 30px)
}

.cloud-caption {
  text-align: right;
  color: #526680;
  font-size: 15px
}



.cloud-intro {
  margin: -8px 0 30px;
  font-size: var(--intro-size);
  color: #526680
}

.cloud-screen:not(#cloud1) .catalog-grid :deep(.product-card) {
  padding: clamp(24px, 2.6vw, 46px)
}

.cloud-screen:not(#cloud1) .catalog-grid :deep(.product-card-head) {
  gap: 14px;
  padding-bottom: 14px
}

.cloud-screen:not(#cloud1) .catalog-grid :deep(.product-icon) {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  font-size: 23px
}

.cloud-screen:not(#cloud1) .catalog-grid :deep(.product-name) {
  font-size: clamp(21px, 1.7vw, 30px)
}

.cloud-screen:not(#cloud1) .catalog-grid :deep(.product-desc) {
  margin-top: 16px
}

.cloud-screen:not(#cloud1) .catalog-grid :deep(.product-tags) {
  padding-top: 30px
}

@media(min-width: 1001px) {

  /* 第二屏：上四下三（第二行居中），七张卡片等宽等高 */
  #cloud1 .catalog-grid {
    grid-template-columns: repeat(8, minmax(0, 1fr));
    grid-auto-rows: 1fr;
    gap: clamp(12px, 1vw, 18px)
  }

  #cloud1 :deep(.product-card) {
    grid-column: span 2;
    padding: clamp(12px, 1.5dvh, 18px) clamp(12px, 1.1vw, 16px)
  }

  #cloud1 :deep(.product-card:nth-child(5)) {
    grid-column: 2 / span 2
  }

  #cloud1 :deep(.product-card-head) {
    gap: 9px;
    padding-bottom: 8px
  }

  #cloud1 :deep(.product-icon) {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    font-size: 16px
  }

  #cloud1 :deep(.product-name) {
    font-size: 16.5px;
    line-height: 1.3
  }

  #cloud1 :deep(.product-en) {
    margin-top: 1px;
    font-size: 11.5px;
    line-height: 1.35
  }

  #cloud1 :deep(.product-desc) {
    margin-top: 8px;
    font-size: 14px;
    line-height: 1.55
  }

  #cloud1 :deep(.product-tags) {
    gap: 5px;
    padding-top: 8px
  }

  #cloud1 :deep(.product-tag) {
    padding: 2px 7px;
    font-size: 11px
  }

  #cloud1 :deep(.link-arrow) {
    padding-top: 6px;
    font-size: 12.5px
  }
}

@media(min-width:1001px) and (max-height:960px) {
  #cloud1 {
    padding-block: 20px
  }



  #cloud1 :deep(.product-icon) {
    width: 28px;
    height: 28px;
    font-size: 15px
  }

  #cloud1 :deep(.product-name) {
    font-size: 16px
  }

  #cloud1 :deep(.product-desc) {
    font-size: 13.8px
  }
}

@media(min-width:1001px) and (max-height:820px),
(min-width:1001px) and (max-width:1200px) and (max-height:960px) {
  #cloud1 {
    padding-block: 14px
  }



  #cloud1 .catalog-grid {
    gap: 12px
  }

  #cloud1 :deep(.product-card) {
    padding: 11px 13px
  }

  #cloud1 :deep(.product-icon) {
    width: 27px;
    height: 27px;
    font-size: 14px
  }

  #cloud1 :deep(.product-card-head) {
    gap: 8px;
    padding-bottom: 7px
  }

  #cloud1 :deep(.product-desc) {
    margin-top: 6px;
    line-height: 1.5;
    font-size: 13.5px
  }

  #cloud1 :deep(.product-tags) {
    gap: 4px;
    padding-top: 7px
  }
}

@media(max-width: 850px) {
  .products-banner :deep(.container) {
    display: block
  }

  .cloud-nav {
    width: 100%;
    margin-top: 38px
  }

  .catalog-heading {
    flex-direction: column;
    align-items: start
  }

  .cloud-caption {
    text-align: left
  }
}

@media(max-width: 560px) {
  .products-banner {
    padding-block: 44px
  }

  .cloud-nav a {
    padding-block: 12px
  }

  .cloud-nav small {
    font-size: 13px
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
}

@media (max-width: 1000px) {
  #products-hero {
    padding-top: calc(var(--header-height) + 36px);
  }
}

/* Compact the comparison, keeping every feature and the shared heading scale. */
@media (min-width:1001px) and (max-height:960px) {
  #sku .sec-desc {
    max-width: 52em
  }

  #sku .sec-head {
    margin-bottom: 16px
  }

  #sku .sku-card {
    padding: 16px
  }

  #sku .sku-head {
    padding-bottom: 10px
  }

  #sku .sku-body {
    padding-top: 10px
  }

  #sku .sku-list {
    gap: 4px
  }

  #sku .sku-group+.sku-group {
    margin-top: 8px
  }

  #sku .sku-meta {
    padding-top: 8px;
    gap: 4px
  }

  #sku .plan-actions {
    margin-top: 16px
  }
}

@media (min-width:1001px) and (max-height:820px) {
  #sku.sku-section {
    padding-block: calc(var(--header-height) + 8px) 8px
  }

  #sku .sku-card {
    padding: 10px 12px
  }

  #sku .sku-body {
    padding-top: 6px
  }

  #sku .sku-head {
    padding-bottom: 6px
  }

  #sku .sec-head {
    margin-bottom: 8px
  }

  #sku .plan-actions .btn {
    padding-block: 8px
  }

  #sku .sku-head {
    gap: 8px
  }

  #sku .sku-name {
    font-size: 17px
  }

  #sku .sku-meta-row {
    display: block
  }

  #sku .sku-meta-row> :is(p, strong) {
    display: inline
  }

  #sku .sku-meta-row>span {
    margin-right: 8px
  }

  #sku .sku-list {
    gap: 2px
  }

  #sku .sku-label {
    margin-bottom: 2px
  }

  #sku .plan-actions {
    margin-top: 10px
  }
}
</style>
