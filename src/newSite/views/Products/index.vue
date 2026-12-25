<template>
  <PageBanner id="products-hero" class="products-banner" label="PRODUCT PORTFOLIO" title="以 AI 连接营销与经营"
    intro="以人工智能为核心，融合全球市场拓展、智能内容创作与数字化经营能力，构建贯穿品牌传播、客户获取、销售转化与经营决策的一体化产品体系。">
    <template #backdrop>
      <div class="product-spotlight" aria-hidden="true"></div>
      <div class="hero-grid" aria-hidden="true"></div>
    </template>
    <div class="banner-actions">
      <RouterLink class="btn btn-lg btn-primary" to="#product-guide">探索产品体系</RouterLink>
      <RouterLink class="btn btn-lg btn-outline-light" to="/contact.html#book">预约产品演示</RouterLink>
    </div>
    <ProductOrbit />
  </PageBanner>

  <ProductGuide @select="selection = { id: $event }" />

  <section v-for="(cloud, i) in displayClouds" :key="cloud.id" :id="cloud.id" class="cloud-screen"
    :class="i === 1 ? 'section-dark' : 'section-light'" :style="{ '--cloud-color': cloud.accent }"
    :aria-labelledby="cloud.id + '-title'">
    <span v-if="i === 0" id="clouds" aria-hidden="true"></span>
    <span v-if="i === 0" id="catalog" aria-hidden="true"></span>
    <div class="container" v-center-catalog>
      <div class="catalog-heading reveal">
        <div>
          <div class="sec-tag">{{ cloud.en }}</div>
          <h2 :id="cloud.id + '-title'">
            <span>{{ cloud.label.split(" · ")[1] }}</span>
          </h2>
        </div>
      </div>
      <div class="heading-rule" aria-hidden="true"></div>
      <p class="cloud-intro reveal">{{ cloud.desc }}</p>
      <ProductGrid class="catalog-grid" :products="cloud.products" accordion :selection="selection">
        <template #related="{ product }">
          <RouterLink v-if="related[product.icon]" :to="related[product.icon].to">
            {{ related[product.icon].label }} →
          </RouterLink>
        </template>
      </ProductGrid>
    </div>
    <ul v-if="highlights[cloud.id]" class="trust" :aria-label="cloud.label + '能力'">
      <li v-for="item in highlights[cloud.id]" :key="item">{{ item }}</li>
    </ul>
  </section>

  <section id="product-combinations" class="section section-dark combo-section">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">PRODUCT SOLUTIONS</div>
        <h2 class="sec-title">多元产品协同，<span class="hl">释放业务增长潜力</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">围绕企业不同发展阶段与业务需求，灵活组合获客、内容与经营管理产品，为多元化营销场景提供相互协同的产品与服务支持。</p>
      </div>
      <table class="combo-grid reveal">
        <thead>
          <tr>
            <th>核心业务场景</th>
            <th>推荐产品组合</th>
            <th>核心价值</th>
            <th aria-label="方案咨询"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="combo in combinations" :key="combo.title">
            <th scope="row">{{ combo.title }}</th>
            <td>
              <div class="combo-products">
                <RouterLink v-for="p in combo.products" :key="p.icon" :to="'#product-' + p.icon"
                  @click.exact="selection = { id: p.icon }">{{ p.name }}</RouterLink>
              </div>
            </td>
            <td>{{ combo.desc }}</td>
            <td>
              <RouterLink
                :to="{ path: '/contact.html', query: { intent: 'quote', interest: combo.title + '组合' }, hash: '#book' }">
                咨询产品组合 →</RouterLink>
            </td>
          </tr>
        </tbody>
      </table>
      <h3 class="suite-title">行业专属解决方案</h3>
      <div class="suite-links">
        <RouterLink v-for="[id, name, text] in suites" :key="id" :to="'/solutions.html#' + id"
          :class="{ previewing: preview === id }" @pointerdown="pointerType = $event.pointerType"
          @click.capture="previewSuite($event, id)" @blur="preview = null">
          <strong>{{ name }}</strong>
          <span>{{ text }}</span>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 服务版本与选型 -->
  <section class="section sku-section" id="sku">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">SERVICE PLANS</div>
        <h2 class="sec-title">多元服务选择，<span class="hl">满足不同发展需求</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">从数字化营销起步到全球业务拓展，从标准化应用到企业专属部署，提供灵活的产品配置与服务模式，适应不同规模企业的业务需求。</p>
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
            <RouterLink class="sku-consult" :to="planLink(plan.id, 'quote')">咨询此版本 →</RouterLink>
          </div>
        </article>
      </div>
      <div class="reveal plan-actions">
        <RouterLink class="btn btn-outline" to="/solutions.html">查看行业解决方案 →</RouterLink>
        <RouterLink class="btn btn-primary" to="/contact.html?intent=quote#book">获取方案报价
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 底部 CTA 与页脚合并为同一屏 -->
  <section id="product-demo" class="products-closing">
    <PageContact eyebrow="PRODUCT CONSULTATION" class="products-cta" title="让合适的产品，创造更大的业务价值"
      desc="结合您的行业特点、业务需求与系统环境，提供专业的产品演示、选型建议与实施规划，探索人工智能在企业经营中的更多应用。" primary-text="预约产品演示"
      primary-to="/contact.html?intent=demo#book" secondary-text="获取方案报价"
      secondary-to="/contact.html?intent=quote#book" />
    <SiteFooter />
  </section>
</template>

<script setup>
import { Promotion, TrendCharts, Ship, OfficeBuilding } from "@element-plus/icons-vue";
import { ref } from "vue";
import { plans } from "../../data/plans";
import ProductGrid from "../../layout/ProductGrid.vue";
import ProductOrbit from "./ProductOrbit.vue";
import ProductGuide from "./ProductGuide.vue";
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import { clouds } from "../../data/products";
const selection = ref(null);
const planIcons = {
  starter: Promotion,
  growth: TrendCharts,
  global: Ship,
  enterprise: OfficeBuilding,
};
import { combinations } from "../../data/combinations";
const order = ["01", "07", "06", "03", "02", "04", "05"];
const displayClouds = clouds.map(cloud => cloud.id !== "cloud1" ? cloud : {
  ...cloud,
  products: [...cloud.products].sort((a, b) => order.indexOf(a.icon) - order.indexOf(b.icon)),
});
const related = {
  "01": { to: "/solutions.html#global", label: "制造业出海方案" },
  "08": { to: "/solutions.html#public", label: "政企可信传播方案" },
  "11": { to: "/cases.html?sector=manufacturing#applications", label: "工业制造案例" },
  "12": { to: "#product-combinations", label: "查看产品组合" },
};
const highlights = {
  cloud2: ["企业知识驱动", "品牌表达统一", "内容来源可溯", "审核流程可控", "数字资产沉淀"],
  cloud3: ["客户资产管理", "销售过程协同", "渠道转化分析", "经营数据洞察"],
};
const suites = [
  ["global", "全球出海与展会营销", "融合海外市场推广、多语言数字门户与展会商机运营，助力企业持续拓展国际市场。"],
  ["operator", "通信运营商 AI 经营", "整合模型计量、成本治理与商业结算，推动 AI 资源向行业应用及企业服务延伸。"],
  ["public", "政企可信传播与品牌声誉管理", "围绕权威知识、内容审核与传播监测，提升多渠道信息发布的准确性与可信度。"],
];
const preview = ref(null);
let pointerType = "";
function previewSuite(event, id) {
  if (event.detail && pointerType === "touch" && preview.value !== id) {
    event.preventDefault();
    preview.value = id;
  }
}
const planLink = (planId, intent) => ({ path: "/contact.html", query: { plan: planId, intent }, hash: "#book" });

// 以收起状态的内容高度计算上方留白：展开详情只在下方展开，居中位置保持不变。
const vCenterCatalog = {
  mounted(el) {
    const section = el.closest(".cloud-screen");
    const measure = () => {
      if (el.querySelector('[aria-expanded="true"]')) return;
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) || 64;
      const bar = section.querySelector(":scope > .trust");
      const free = window.innerHeight - el.offsetHeight - (bar?.offsetHeight ?? 0);
      // 以导航下沿为最小留白，其余空间上下均分
      section.style.setProperty("--cloud-pad-top", Math.max(header + 12, free / 2) + "px");
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    el.centerCatalog = { observer, measure };
    measure();
  },
  unmounted(el) {
    el.centerCatalog?.observer.disconnect();
    window.removeEventListener("resize", el.centerCatalog?.measure);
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

.cloud-nav em {
  display: block;
  margin-top: 5px;
  line-height: 1.45;
  font-family: inherit;
  font-size: 13px;
  font-style: normal;
  font-weight: 400;
  color: #c3dcff;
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
  letter-spacing: .04em;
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
  box-shadow: 0 0 10px #4fb9ff, 0 0 22px #2f8bff80;
  vertical-align: middle;
}

.trust li+li {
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

.suite-title {
  margin: 26px 0 12px;
  color: #f1f6ff;
  font-size: 20px;
}

.suite-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.suite-links a {
  display: grid;
  align-content: center;
  padding: 12px 16px;
  background: #173563;
  color: #dbeaff;
  font-size: 14px;
  line-height: 1.55;
  border-top: 2px solid #5185df;
}

.suite-links strong {
  color: #eff7ff;
  font-size: 16px;
}

.suite-links span {
  display: none;
  margin-top: 5px;
}

.suite-links a:is(:focus-visible, .previewing) span {
  display: block;
}

@media (hover: hover) {
  .suite-links a:hover span {
    display: block;
  }
}

@media (min-width: 901px) {

  /* Reserve the description height without moving the surrounding cards on hover. */
  .suite-links a {
    align-content: stretch;
  }

  .suite-links strong,
  .suite-links span {
    grid-area: 1 / 1;
  }

  .suite-links strong {
    align-self: center;
    line-height: 1.35;
  }

  .suite-links span {
    display: block;
    visibility: hidden;
    opacity: 0;
    margin-top: 3.2em;
  }

  @media (prefers-reduced-motion: no-preference) {
    .suite-links span {
      transition: visibility .4s, opacity .4s;
    }
  }

  .suite-links a:is(:focus-visible, .previewing) strong {
    align-self: start;
  }

  .suite-links a:is(:focus-visible, .previewing) span {
    opacity: 1;
    visibility: visible;
  }
}

@media (min-width: 901px) and (hover: hover) {
  .suite-links a:hover strong {
    align-self: start;
  }

  .suite-links a:hover span {
    opacity: 1;
    visibility: visible;
  }
}

.sku-consult {
  display: block;
  margin-top: 14px;
  font-size: 14px;
}

#sku .is-featured .sku-consult {
  color: white;
}

@media(max-width: 900px) {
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

  .suite-links {
    grid-template-columns: 1fr;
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

.product-spotlight::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 6% 24%, #e5faff 1px, #65adff66 2px, transparent 9px),
    radial-gradient(circle at 32% 16%, #92cfff 1px, transparent 2px),
    radial-gradient(circle at 57% 21%, #abdfff 1px, transparent 3px),
    radial-gradient(circle at 94% 19%, #e5faff 1px, #65adff66 2px, transparent 10px),
    radial-gradient(circle at 97% 72%, #abdfff 1px, transparent 3px),
    radial-gradient(circle at 83% 89%, #bddeff 1px, transparent 2px),
    radial-gradient(circle at 48% 85%, #e5faff 1px, #65adff55 2px, transparent 8px),
    radial-gradient(circle at 9% 82%, #92cfff 1px, transparent 3px),
    radial-gradient(ellipse 24% 32% at 100% 17%, #417fff20, transparent),
    radial-gradient(ellipse 18% 30% at 0 80%, #458fff17, transparent);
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

section.cloud-screen[id] {
  justify-content: flex-start;
  overflow-anchor: none;
}

section.cloud-screen[id]>.container {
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
    opacity: .65;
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

.cloud-screen .sec-tag {
  margin-bottom: 8px;
  font-size: 14px;
  letter-spacing: 2.2px;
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

  section.cloud-screen[id] {
    min-height: 100vh;
    min-height: 100dvh;
    padding-block: var(--cloud-pad-top, calc(var(--header-height) + clamp(32px, 6dvh, 76px))) 32px;
  }

  #products-hero,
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
