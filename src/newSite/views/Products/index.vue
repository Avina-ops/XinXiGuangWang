<template>
  <PageBanner label="PRODUCT CENTER" title="产品中心"
    intro="1 个 Agentic OS 底座 + 3 大核心业务云 + 12 款标准产品 + 3 大战略行业套件，乐高式产品矩阵覆盖企业全域增长全链路。" />

  <!-- 三大核心业务云 -->
  <section class="section section-white">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Three Core Clouds</div>
        <h2 class="sec-title">三大核心业务云 · <span class="hl">全链路覆盖</span></h2>
        <p class="sec-desc">从全域获客到可信内容生产，再到数智经营决策，三大业务云相互协同，构建完整的增长闭环。</p>
      </div>
      <div class="pain-grid">
        <div v-for="(cloud, i) in topClouds" :key="cloud.title" class="pain-card reveal"
          :class="{ 'reveal-delay-1': i === 1, 'reveal-delay-2': i === 2 }" :style="{ borderTopColor: cloud.accent }">
          <div class="pain-num" :style="{ color: cloud.accent }">{{ cloud.tag }}</div>
          <h3 class="pain-title">{{ cloud.title }}</h3>
          <p class="pain-desc">{{ cloud.desc }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 12 款标准产品全景 -->
  <section class="section section-light">
    <div class="container">
      <div class="sec-head reveal">
        <div>
          <div class="sec-tag">Full Product List</div>
          <h2 class="sec-title">12 款标准产品全景</h2>
        </div>
      </div>
      <template v-for="cloud in clouds" :key="cloud.id">
        <h3 :id="cloud.id" class="catalog-head" :style="{ color: cloud.titleColor }">
          <span class="catalog-bar" :style="{ background: cloud.accent }"></span>
          {{ cloud.label }}
          <span class="catalog-en">{{ cloud.en }}</span>
        </h3>
        <ProductGrid class="catalog-grid" :products="cloud.products" />
      </template>
    </div>
  </section>

  <!-- 三大战略行业增强套件 -->
  <section class="section section-white">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Strategic Suites</div>
        <h2 class="sec-title">三大战略行业<span class="hl">增强套件</span></h2>
      </div>
      <IndustrySuites />
    </div>
  </section>

  <!-- 底部 CTA -->
  <PageContact title="找到适合您的产品组合" desc="预约产品演示，我们的顾问团队将根据您的业务场景，推荐最匹配的产品与方案组合。" primary-text="免费预约演示"
    secondary-text="获取方案报价" />
</template>

<script setup>
import IndustrySuites from "../../layout/IndustrySuites.vue";
import ProductGrid from "../../layout/ProductGrid.vue";
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";
import { clouds } from "../../data/products";

const topClouds = [
  {
    tag: "CLOUD 01 · 7 PRODUCTS",
    title: "全域获客云",
    accent: "#2563EB",
    desc: clouds[0].desc,
  },
  {
    tag: "CLOUD 02 · 3 PRODUCTS",
    title: "可信内容工场",
    accent: "#06B6D4",
    desc: clouds[1].desc,
  },
  {
    tag: "CLOUD 03 · 2 PRODUCTS",
    title: "数智经营云",
    accent: "#4F46E5",
    desc: clouds[2].desc,
  },
];
</script>

<style scoped>
.catalog-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  font-size: 22px;
  font-weight: 800;
}

.catalog-bar {
  display: inline-block;
  width: 6px;
  height: 24px;
  border-radius: 3px;
}

.catalog-en {
  color: #94a3b8;
  font-size: 13px;
  font-weight: 500;
}

.catalog-grid {
  margin-bottom: 60px;
}

.catalog-grid:last-child {
  margin-bottom: 0;
}

@media (max-width: 560px) {
  .catalog-head {
    flex-wrap: wrap;
    gap: 4px 10px;
    font-size: 19px;
    margin-bottom: 16px;
  }

  .catalog-en {
    flex-basis: 100%;
    padding-left: 16px;
  }

  .catalog-grid {
    margin-bottom: 36px;
  }
}
</style>
