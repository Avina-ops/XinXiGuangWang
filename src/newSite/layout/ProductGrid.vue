<template>
  <ul v-if="compact" class="product-list">
    <li v-for="product in products" :key="product.code">
      <RouterLink v-if="product.to" :to="product.to" aria-label="全栈 GEO 智擎，进入 GEO 专题">
        {{ product.name }} ↗
      </RouterLink>
      <span v-else>{{ product.name }}</span>
      <small>{{ (product.homeTags || product.tags).slice(0, 2).join(" · ") }}</small>
    </li>
  </ul>
  <div v-else class="product-grid product-group">
    <component v-for="product in products" :is="product.to ? RouterLink : 'article'" :key="product.code"
      :to="product.to" class="product-card reveal">
      <div class="product-card-head">
        <span class="product-icon" aria-hidden="true">
          <component :is="iconOf(product)" />
        </span>
        <div class="product-title">
          <div class="product-name">{{ product.name }}</div>
          <div class="product-en">{{ product.en }}</div>
        </div>
      </div>
      <div class="product-desc">{{ product.detail }}</div>
      <div class="product-tags">
        <span v-for="tag in product.tags" :key="tag" class="product-tag">{{ tag }}</span>
      </div>
      <div v-if="product.to" class="link-arrow">进入 GEO 专题 →</div>
    </component>
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";
import {
  Monitor, Postcard, Aim, VideoCamera, Grid, View,
  Cpu, EditPen, Picture, Film, TrendCharts, DataBoard,
} from "@element-plus/icons-vue";

defineProps({
  products: { type: Array, required: true },
  compact: Boolean,
});

// 卡片图标按产品编号后缀（SITE / CARD / LEAD…）取，不再显示 01、M01 等编号
const productIcons = {
  SITE: Monitor,
  CARD: Postcard,
  LEAD: Aim,
  VIDEO: VideoCamera,
  MEDIA: Grid,
  SDR: View,
  GEO: Cpu,
  WRITE: EditPen,
  VISUAL: Picture,
  AVATAR: Film,
  CRM: TrendCharts,
  BI: DataBoard,
};
const iconOf = (product) =>
  productIcons[product.code?.split("/")[1]?.trim().split(/\s+/)[0]] || Grid;
</script>

<style scoped>
.product-grid .product-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid #e2edf9;
  border-radius: 14px;
  box-shadow: 0 10px 24px rgba(24, 72, 136, .07), 0 2px 6px rgba(24, 72, 136, .04);
  transition: box-shadow .25s ease, border-color .25s ease, transform .25s ease;
}

.product-grid .product-card:hover {
  border-color: #b9dcff;
  box-shadow: 0 14px 30px rgba(24, 72, 136, .12), 0 3px 8px rgba(24, 72, 136, .06);
  transform: translateY(-2px);
}

.product-grid .product-card-head {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: nowrap;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e6eef9;
}

.product-grid .product-icon {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #2563eb, #22c3ee);
  color: #fff;
  font-size: 20px;
  box-shadow: 0 6px 14px rgba(37, 99, 235, .22);
}

.product-grid .product-icon :deep(svg) {
  width: 1em;
  height: 1em;
}

.product-grid .product-title {
  min-width: 0;
}

.product-grid .product-name {
  margin: 0;
  font-size: 18px;
  line-height: 1.35;
  letter-spacing: 0;
}

.product-grid .product-en {
  margin-top: 2px;
  line-height: 1.4;
}

.product-grid .product-desc {
  margin-top: 12px;
  line-height: 1.65;
}

.product-grid .product-tags {
  margin-top: auto;
  gap: 6px;
  padding-top: 14px;
}

@media (prefers-reduced-motion: reduce) {
  .product-grid .product-card:hover {
    transform: none;
  }
}

.product-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  list-style: none;
  gap: 32px 16px;
  padding: 0;
  margin: 0;
  color: #111827;
  font-size: clamp(17px, 1.4vw, 20px);
}

.product-list li {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 14px 16px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 3px 12px rgba(16, 44, 84, .10), 0 1px 4px rgba(16, 44, 84, .06);
  transition: box-shadow .25s ease, transform .25s ease;
}

.product-list li:hover {
  box-shadow: 0 8px 22px rgba(16, 44, 84, .16), 0 2px 6px rgba(16, 44, 84, .08);
  transform: translateY(-2px);
}

.product-list small {
  display: block;
  margin-top: 4px;
  font-size: 14px;
  color: #526880;
}

.product-list a {
  color: #111827;
  text-decoration: none
}

.product-list a:hover {
  text-decoration: underline
}

@media (max-width: 1100px) {
  .product-list {
    grid-template-columns: repeat(3, minmax(0, 1fr))
  }
}

@media (max-width: 680px) {
  .product-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 12px
  }

  .product-list small {
    font-size: 13px
  }
}

@media (prefers-reduced-motion: reduce) {

  .product-list li,
  .product-list li:hover {
    transition: none;
    transform: none
  }
}
</style>
