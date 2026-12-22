<template>
  <PageBanner label="PRODUCT CENTER" title="产品中心" intro="按业务需求了解 12 款标准产品，比较订阅服务与私有化部署方式。" />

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

  <!-- 服务版本与选型 -->
  <section class="section section-light" id="sku">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Service Plans</div>
        <h2 class="sec-title">服务版本<span class="hl">与部署方式</span></h2>
        <p class="sec-desc">从轻量订阅到私有化部署，四种服务版本分别面向小微企业、成长型企业、出海品牌与政企机构。</p>
      </div>
      <div class="sku-grid">
        <div class="sku-card sku-1 reveal">
          <div class="sku-head">
            <div class="sku-id">方案 01</div>
            <div class="sku-name">启航普惠版</div>
            <div class="sku-sub">小微企业轻量接入</div>
          </div>
          <div class="sku-body">
            <div class="sku-row">
              <div class="sku-row-label">适用对象</div>
              <div class="sku-row-text">个体工商户、小微制造 / 商贸、一人公司（OPC）</div>
            </div>
            <div class="sku-row">
              <div class="sku-row-label">包含产品与套件</div>
              <div class="sku-row-text">智站通（基础）+ 智名片 + 智文 / 智图基础工场 + 智播矩阵 / 矩阵通（轻享）+ 轻量 GEO 体验</div>
            </div>
            <div class="sku-price">
              <div class="sku-price-label">定价与收费模式</div>
              <div class="sku-price-text">可与运营商宽带、AI 云电脑或基础模型调用套餐组合订购</div>
            </div>
          </div>
        </div>
        <div class="sku-card sku-2 reveal reveal-delay-1">
          <div class="sku-head">
            <div class="sku-id">方案 02</div>
            <div class="sku-name">全域增长标准版</div>
            <div class="sku-sub">成长型企业 SaaS 订阅</div>
          </div>
          <div class="sku-body">
            <div class="sku-row">
              <div class="sku-row-label">适用对象</div>
              <div class="sku-row-text">实体制造、商务服务、医疗健康、教育培训、本地生活、新零售</div>
            </div>
            <div class="sku-row">
              <div class="sku-row-label">包含产品与套件</div>
              <div class="sku-row-text">全套标准产品与预设行业模板</div>
            </div>
            <div class="sku-price">
              <div class="sku-price-label">定价与收费模式</div>
              <div class="sku-price-text">年度 SaaS 订阅与算力或业务任务包组合计费</div>
            </div>
          </div>
        </div>
        <div class="sku-card sku-3 reveal reveal-delay-2">
          <div class="sku-head">
            <div class="sku-id">方案 03</div>
            <div class="sku-name">全球出海专业版</div>
            <div class="sku-sub">海外获客与多语种营销</div>
          </div>
          <div class="sku-body">
            <div class="sku-row">
              <div class="sku-row-label">适用对象</div>
              <div class="sku-row-text">出口工厂、广交会与海外参展商、跨境电商 B2B 品牌</div>
            </div>
            <div class="sku-row">
              <div class="sku-row-label">包含产品与套件</div>
              <div class="sku-row-text">智站通（60+ 语种与 B2A 门户）+ 全栈 GEO 智擎 + 鹰眼拓客 + 智文 / 智视创译 + 增长闭环云 + 广交会营销套件</div>
            </div>
            <div class="sku-price">
              <div class="sku-price-label">定价与收费模式</div>
              <div class="sku-price-text">费用包括平台使用费、独立站建设与 GEO 优化服务费，以及持续运营托管费</div>
            </div>
          </div>
        </div>
        <div class="sku-card sku-4 reveal reveal-delay-3">
          <div class="sku-head">
            <div class="sku-id">方案 04</div>
            <div class="sku-name">政企可信旗舰版</div>
            <div class="sku-sub">系统集成与私有化部署</div>
          </div>
          <div class="sku-body">
            <div class="sku-row">
              <div class="sku-row-label">适用对象</div>
              <div class="sku-row-text">央国企集团、政府宣传 / 融媒、金融医疗等行业重点企业、运营商省级公司</div>
            </div>
            <div class="sku-row">
              <div class="sku-row-label">包含产品与套件</div>
              <div class="sku-row-text">专属 VPC 或私有化部署、可信内容工场、品牌声誉与舆情监测、零信任网关、FinOps 成本管理网关及定制智能体技能</div>
            </div>
            <div class="sku-price">
              <div class="sku-price-label">定价与收费模式</div>
              <div class="sku-price-text">费用包括系统集成建设费、年度运维费及专项治理服务费</div>
            </div>
          </div>
        </div>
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

  <!-- 底部 CTA -->
  <PageContact title="找到适合您的产品组合" desc="预约产品演示，我们的顾问团队将根据您的业务场景，推荐最匹配的产品与方案组合。" primary-text="免费预约演示"
    secondary-text="获取方案报价" />
</template>

<script setup>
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
.plan-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-top: 40px;
}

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
