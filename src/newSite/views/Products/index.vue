<template>
  <PageBanner id="products-hero" class="products-banner" label="PRODUCT CENTER" title="产品中心"
    intro="根据您的业务需求，了解三大业务云旗下的 12 款标准产品，选择适合企业的服务版本与部署方式。">
    <template #backdrop>
      <div class="products-scene" aria-hidden="true">
        <div class="scene-grid"></div>
        <div class="scene-beams"></div>
        <div class="scene-orbit">
          <span class="orbit-ring orbit-ring-1"></span>
          <span class="orbit-ring orbit-ring-2"></span>
          <span class="orbit-ring orbit-ring-3"></span>
          <span class="orbit-spin">
            <i class="orbit-node orbit-node-1"></i>
            <i class="orbit-node orbit-node-2"></i>
            <i class="orbit-node orbit-node-3"></i>
          </span>
          <span class="orbit-core"></span>
        </div>
        <svg class="scene-arc" viewBox="0 0 1440 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pb-arc-a" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stop-color="#0d2f6b" stop-opacity="0" />
              <stop offset=".32" stop-color="#59a8ff" stop-opacity=".24" />
              <stop offset=".62" stop-color="#7cc4ff" stop-opacity=".13" />
              <stop offset="1" stop-color="#0d2f6b" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="pb-arc-b" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stop-color="#2a6fe0" stop-opacity="0" />
              <stop offset=".55" stop-color="#22d3ee" stop-opacity=".3" />
              <stop offset="1" stop-color="#2a6fe0" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="pb-pulse" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#7cc4ff" stop-opacity="0" />
              <stop offset=".5" stop-color="#c8f1ff" stop-opacity=".95" />
              <stop offset="1" stop-color="#7cc4ff" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="pb-arc-c" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#2a6fe0" stop-opacity="0" />
              <stop offset=".16" stop-color="#59a8ff" stop-opacity=".14" />
              <stop offset=".5" stop-color="#9fd8ff" stop-opacity=".24" />
              <stop offset=".84" stop-color="#7cc4ff" stop-opacity=".12" />
              <stop offset="1" stop-color="#0d2f6b" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path d="M160 470 C 340 660 540 600 720 480 C 940 330 1140 240 1440 90" fill="none" stroke="url(#pb-arc-a)"
            stroke-width="24" opacity=".09" />
          <path d="M160 470 C 340 660 540 600 720 480 C 940 330 1140 240 1440 90" fill="none" stroke="url(#pb-arc-a)"
            stroke-width="1.2" />
          <path class="arc-pulse" d="M160 470 C 340 660 540 600 720 480 C 940 330 1140 240 1440 90" fill="none"
            stroke="url(#pb-pulse)" stroke-width="2" stroke-linecap="round" opacity=".5" />
          <path d="M560 800 C 880 720 1160 600 1440 380" fill="none" stroke="url(#pb-arc-b)" stroke-width="1.2" />
          <path class="arc-pulse arc-pulse-2" d="M560 800 C 880 720 1160 600 1440 380" fill="none"
            stroke="url(#pb-pulse)" stroke-width="1.4" stroke-linecap="round" opacity=".45" />
          <!-- 从左下向右上扬起的主弧线（场景层整体镜像后的坐标） -->
          <path d="M973 660 C 820 630, 790 540, 720 445 C 650 350, 630 245, 500 232 C 380 220, 300 250, 180 252"
            fill="none" stroke="url(#pb-arc-c)" stroke-width="26" stroke-linecap="round" opacity=".08" />
          <path d="M973 660 C 820 630, 790 540, 720 445 C 650 350, 630 245, 500 232 C 380 220, 300 250, 180 252"
            fill="none" stroke="url(#pb-arc-c)" stroke-width="1.2" />
          <path class="arc-pulse arc-pulse-3"
            d="M973 660 C 820 630, 790 540, 720 445 C 650 350, 630 245, 500 232 C 380 220, 300 250, 180 252" fill="none"
            stroke="url(#pb-pulse)" stroke-width="1.8" stroke-linecap="round" opacity=".32" />
        </svg>
        <div class="scene-particles">
          <i v-for="n in 10" :key="n" class="particle" :class="'p-' + n"></i>
        </div>
        <div class="scene-ripples">
          <i></i><i></i>
        </div>
      </div>
      <div class="scene-decor" aria-hidden="true">
        <svg class="decor-star star-1" viewBox="0 0 24 24">
          <path
            d="M12 1 C12.6 7.2 16.8 11.4 23 12 C16.8 12.6 12.6 16.8 12 23 C11.4 16.8 7.2 12.6 1 12 C7.2 11.4 11.4 7.2 12 1Z" />
        </svg>
        <svg class="decor-star star-2" viewBox="0 0 24 24">
          <path
            d="M12 1 C12.6 7.2 16.8 11.4 23 12 C16.8 12.6 12.6 16.8 12 23 C11.4 16.8 7.2 12.6 1 12 C7.2 11.4 11.4 7.2 12 1Z" />
        </svg>
        <svg class="decor-star star-3" viewBox="0 0 24 24">
          <path
            d="M12 1 C12.6 7.2 16.8 11.4 23 12 C16.8 12.6 12.6 16.8 12 23 C11.4 16.8 7.2 12.6 1 12 C7.2 11.4 11.4 7.2 12 1Z" />
        </svg>
        <span class="decor-ring"></span>
        <span class="decor-grid"></span>
      </div>
    </template>
    <nav id="clouds" class="cloud-nav" aria-label="三大业务云">
      <h2>三大业务云，<span>覆盖企业营销与经营全流程</span></h2>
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
      <p class="cloud-intro reveal">{{ cloud.desc.replace(cloud.en + "。", "") }}</p>
      <ProductGrid class="catalog-grid" :products="cloud.products" accordion />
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
        <RouterLink class="btn btn-primary" to="/contact.html">获取方案报价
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
      desc="预约产品演示，我们将根据您的业务需求，为您推荐合适的产品组合与部署方案。" primary-text="预约产品演示" secondary-text="获取方案报价" />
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
  background:
    radial-gradient(ellipse 42% 46% at 22% 46%, #174c9e5c, transparent 72%),
    radial-gradient(ellipse 55% 45% at 92% 16%, #234a8c7a, transparent 72%),
    radial-gradient(ellipse 48% 40% at 8% 84%, #1a438a80, transparent 72%),
    radial-gradient(ellipse 42% 34% at 45% 56%, #1a4a9c4d, transparent 76%),
    linear-gradient(205deg, #050a1a 0%, #091532 46%, #050c1f 100%);
  color: #fff;
}

/* 远景星点与斜向薄光 */
.products-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle 1px at 12% 24%, #ffffff80, transparent),
    radial-gradient(circle 1px at 28% 76%, #b8dcff70, transparent),
    radial-gradient(circle 1.5px at 44% 18%, #ffffff60, transparent),
    radial-gradient(circle 1px at 67% 82%, #b8dcff70, transparent),
    radial-gradient(circle 1px at 82% 14%, #ffffff70, transparent),
    radial-gradient(circle 1px at 93% 62%, #ffffff55, transparent),
    radial-gradient(circle 1px at 8% 68%, #ffffff55, transparent),
    radial-gradient(circle 1px at 56% 42%, #ffffff40, transparent),
    radial-gradient(circle 1px at 36% 58%, #b8dcff50, transparent),
    radial-gradient(circle 1px at 74% 30%, #ffffff45, transparent),
    linear-gradient(62deg, #2e5fa84d 0%, transparent 26%);
}

.products-banner::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background:
    linear-gradient(0deg, #040918cc, transparent 34%),
    linear-gradient(90deg, #050a1a66, transparent 24%, transparent 78%, #050a1a55);
}

/* 分层深空场景：透视网格 / 数据光束 / 三大业务云轨道 / 弧形光带 / 漂浮粒子 */
.products-scene {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  transform: scaleX(-1);
}

.scene-grid {
  position: absolute;
  inset: -20% -30% -30%;
  background-image:
    linear-gradient(to right, #63b3ff1c 1px, transparent 1px),
    linear-gradient(to bottom, #63b3ff1c 1px, transparent 1px);
  background-size: 64px 64px;
  transform: perspective(880px) rotateX(62deg) scale(1.45);
  transform-origin: 68% 74%;
  mask-image: radial-gradient(ellipse 88% 68% at 56% 62%, #000 0%, transparent 80%);
  -webkit-mask-image: radial-gradient(ellipse 88% 68% at 56% 62%, #000 0%, transparent 80%);
  opacity: .65;
}

.scene-beams {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(112deg, transparent 38%, #59a8ff16 47%, transparent 54%),
    linear-gradient(112deg, transparent 60%, #22d3ee14 66%, transparent 73%),
    radial-gradient(ellipse 34% 52% at 74% 48%, #2e7bff26, transparent 72%);
}

.scene-beams::after {
  content: "";
  position: absolute;
  inset: -20% -40%;
  background: linear-gradient(112deg, transparent 46%, #9fd8ff14 50%, transparent 54%);
  transform: translateX(-10%);
}

.scene-orbit {
  position: absolute;
  right: -1%;
  top: 50%;
  width: min(760px, 62vw);
  aspect-ratio: 1;
  transform: translateY(-50%);
}

.orbit-ring {
  position: absolute;
  border-radius: 50%;
}

.orbit-ring-1 {
  inset: 0;
  border: 1px solid #6cb8ff24;
}

.orbit-ring-2 {
  inset: 11%;
  border: 1px dashed #7cc4ff30;
  border-top-color: #7cc4ff70;
  border-right-color: #7cc4ff55;
}

.orbit-ring-3 {
  inset: 23%;
  border: 1px solid #22d3ee33;
  box-shadow: inset 0 0 56px #2a6fe018, 0 0 40px #22d3ee0d;
}

.orbit-core {
  position: absolute;
  inset: 31%;
  border-radius: 50%;
  background: radial-gradient(circle, #3b82f630, #1d4ed810 46%, transparent 72%);
  filter: blur(18px);
}

.orbit-spin {
  position: absolute;
  inset: 0;
  border-radius: 50%;
}

.orbit-node {
  position: absolute;
  inset: 0;
  border-radius: 50%;
}

.orbit-node::before {
  content: "";
  position: absolute;
  left: 50%;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: var(--node-color);
  box-shadow: 0 0 10px 2px var(--node-color), 0 0 26px 8px var(--node-glow);
}

/* 三颗云节点分别对应三大业务云的主色 */
.orbit-node-1 {
  transform: rotate(0deg);
  --node-color: #6ea0ff;
  --node-glow: #2563eb66;
}

.orbit-node-1::before {
  top: 0;
}

.orbit-node-2 {
  transform: rotate(122deg);
  --node-color: #38dcf5;
  --node-glow: #06b6d466;
}

.orbit-node-2::before {
  top: 11%;
  width: 6px;
  height: 6px;
}

.orbit-node-3 {
  transform: rotate(244deg);
  --node-color: #9aa4ff;
  --node-glow: #4f46e566;
}

.orbit-node-3::before {
  top: 23%;
  width: 5px;
  height: 5px;
}

.scene-arc {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.arc-pulse {
  stroke-dasharray: 180 1800;
  stroke-dashoffset: 1980;
}

.arc-pulse-2 {
  stroke-dasharray: 120 1400;
  stroke-dashoffset: 1520;
}

.arc-pulse-3 {
  stroke-dasharray: 150 1900;
  stroke-dashoffset: 2050;
}

.scene-particles .particle {
  position: absolute;
  border-radius: 50%;
  background: #cbeaff;
  box-shadow: 0 0 8px 2px #59a8ff66;
  opacity: .45;
}

.p-1 {
  left: 9%;
  top: 22%;
  width: 3px;
  height: 3px;
  animation-delay: -1.2s;
}

.p-2 {
  left: 18%;
  top: 68%;
  width: 2px;
  height: 2px;
  animation-delay: -3.4s;
}

.p-3 {
  left: 31%;
  top: 16%;
  width: 2px;
  height: 2px;
  animation-delay: -2.1s;
}

.p-4 {
  left: 39%;
  top: 82%;
  width: 3px;
  height: 3px;
  animation-delay: -4.6s;
}

.p-5 {
  left: 52%;
  top: 28%;
  width: 2px;
  height: 2px;
  animation-delay: -0.6s;
}

.p-6 {
  left: 61%;
  top: 74%;
  width: 2px;
  height: 2px;
  animation-delay: -5.2s;
}

.p-7 {
  left: 72%;
  top: 18%;
  width: 3px;
  height: 3px;
  animation-delay: -2.8s;
}

.p-8 {
  left: 84%;
  top: 70%;
  width: 2px;
  height: 2px;
  animation-delay: -3.9s;
}

.p-9 {
  left: 91%;
  top: 32%;
  width: 3px;
  height: 3px;
  animation-delay: -1.7s;
}

.p-10 {
  left: 47%;
  top: 56%;
  width: 2px;
  height: 2px;
  animation-delay: -4.1s;
}

.scene-ripples {
  position: absolute;
  right: 14%;
  top: 50%;
  width: 420px;
  height: 420px;
  transform: translate(50%, -50%);
}

.scene-ripples i {
  position: absolute;
  inset: 0;
  border: 1px solid #59a8ff38;
  border-radius: 50%;
}

.scene-ripples i:last-child {
  animation-delay: -4s;
}

/* 右侧轻量点缀：星点、细环与小网格（不随场景镜像） */
.scene-decor {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.decor-star {
  position: absolute;
  fill: #a8dcff;
  filter: drop-shadow(0 0 6px #59a8ff66);
}

.star-1 {
  right: 15%;
  top: 16%;
  width: 16px;
  height: 16px;
  opacity: .65;
}

.star-2 {
  right: 5.5%;
  top: 27%;
  width: 10px;
  height: 10px;
  opacity: .45;
}

.star-3 {
  right: 22%;
  top: 77%;
  width: 13px;
  height: 13px;
  opacity: .5;
}

.decor-ring {
  position: absolute;
  right: 7%;
  top: 14%;
  width: 18px;
  height: 18px;
  border: 1px solid #83dcff55;
  border-radius: 50%;
}

.decor-ring::after {
  content: "";
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  background: #83dcff99;
}

.decor-grid {
  position: absolute;
  right: 6%;
  top: 72%;
  width: 56px;
  height: 56px;
  background-image:
    linear-gradient(to right, #83dcff50 1px, transparent 1px),
    linear-gradient(to bottom, #83dcff50 1px, transparent 1px);
  background-size: 14px 14px;
  opacity: .85;
  mask-image: radial-gradient(circle, #000 30%, transparent 85%);
  -webkit-mask-image: radial-gradient(circle, #000 30%, transparent 85%);
}

@media (prefers-reduced-motion: no-preference) {
  .orbit-spin {
    animation: pb-orbit 42s linear infinite;
  }

  .scene-beams::after {
    animation: pb-beam 14s ease-in-out infinite alternate;
  }

  .arc-pulse {
    animation: pb-arc-flow 7s linear infinite;
  }

  .arc-pulse-2 {
    animation: pb-arc-flow-2 5.5s linear infinite;
  }

  .arc-pulse-3 {
    animation: pb-arc-flow 6.5s linear infinite;
  }

  .scene-particles .particle {
    animation: pb-float 7s ease-in-out infinite alternate;
  }

  .scene-ripples i {
    animation: pb-ripple 8s ease-out infinite;
  }

  .orbit-core {
    animation: pb-breathe 9s ease-in-out infinite alternate;
  }
}

@keyframes pb-orbit {
  to {
    transform: rotate(360deg);
  }
}

@keyframes pb-beam {
  to {
    transform: translateX(10%);
  }
}

@keyframes pb-arc-flow {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes pb-arc-flow-2 {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes pb-float {
  0% {
    transform: translateY(8px);
    opacity: .25;
  }

  100% {
    transform: translateY(-14px);
    opacity: .85;
  }
}

@keyframes pb-ripple {
  0% {
    transform: scale(.55);
    opacity: .5;
  }

  100% {
    transform: scale(1.35);
    opacity: 0;
  }
}

@keyframes pb-breathe {
  to {
    opacity: .55;
    transform: scale(1.08);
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
  grid-column: 1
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
    --trend-width: 100%
  }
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

@media(min-width:1001px) and (max-height:960px) {
  #cloud1 {
    padding-block: 20px
  }
}

@media(min-width:1001px) and (max-height:820px),
(min-width:1001px) and (max-width:1200px) and (max-height:960px) {
  #cloud1 {
    padding-block: 14px
  }
}

@media(max-width: 850px) {
  .products-banner :deep(.container) {
    display: block
  }

  .scene-orbit {
    right: -19%;
    top: 34%;
    width: 110vw;
    opacity: .7
  }

  .scene-ripples {
    right: 16%;
    top: 34%;
    width: 300px;
    height: 300px
  }

  .scene-grid {
    opacity: .45
  }

  .decor-ring,
  .decor-grid {
    display: none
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
