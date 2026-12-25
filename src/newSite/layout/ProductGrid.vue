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
  <div v-else-if="accordion" class="product-accordion" :class="{ 'is-single': accordionColumns.length === 1 }">
    <div v-for="(column, ci) in accordionColumns" :key="ci" class="accordion-list">
      <article v-for="product in column" :key="product.code" :id="'product-' + product.icon"
        class="accordion-row reveal" :class="{ open: openCode === product.code }"
        @pointerenter="$event.pointerType === 'mouse' && expand(product.code)"
        @pointerleave="$event.pointerType === 'mouse' && collapse(product.code)">
        <button type="button" class="accordion-row-head" :aria-expanded="openCode === product.code"
          @click="onHeadClick($event, product.code)" :aria-controls="'details-' + product.icon">
          <span class="row-title">{{ product.name }}<small>{{ product.position }}</small></span>
          <span class="row-desc">{{ product.detail }}</span>
          <span class="row-toggle" aria-hidden="true">{{ openCode === product.code ? "−" : "+" }}</span>
        </button>
        <div class="expand-panel" :inert="openCode !== product.code">
          <div class="expand-clip">
            <div :id="'details-' + product.icon" class="accordion-row-detail">
              <dl v-if="product.scenarios" class="product-facts">
                <dt>核心能力</dt>
                <dd>{{ product.abilities }}</dd>
                <dt>适用场景</dt>
                <dd>{{ product.scenarios }}</dd>
                <dt>业务价值</dt>
                <dd>{{ product.value }}</dd>
                <dt>交付成果</dt>
                <dd>{{ product.outputs }}</dd>
              </dl>
              <div class="detail-actions">
                <RouterLink class="btn btn-primary"
                  :to="{ path: '/contact.html', query: { intent: 'demo', interest: product.name }, hash: '#book' }">
                  预约产品演示
                </RouterLink>
                <RouterLink v-if="product.to" :to="product.to">进入 GEO 专题 →</RouterLink>
                <slot name="related" :product="product" />
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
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
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import {
  Monitor, Postcard, Aim, VideoCamera, Grid, View,
  Cpu, EditPen, Picture, Film, TrendCharts, DataBoard,
} from "@element-plus/icons-vue";

const props = defineProps({
  products: { type: Array, required: true },
  compact: Boolean,
  accordion: Boolean,
  selection: Object,
});

const openCode = ref("");
// 指针进入展开、移出收起；键盘（点击 detail 为 0）仍可切换
function expand(code) {
  openCode.value = code;
}
function collapse(code) {
  if (openCode.value === code) openCode.value = "";
}
function onHeadClick(event, code) {
  if (event.detail === 0 || event.pointerType !== "mouse") openCode.value = openCode.value === code ? "" : code;
}
const route = useRoute();
if (props.accordion) {
  watch(() => props.selection, selection => {
    openCode.value = props.products.find(p => p.icon === selection?.id)?.code ?? "";
  });
  watch(() => route.hash, hash => {
    openCode.value = props.products.find(p => hash === "#product-" + p.icon)?.code ?? "";
  }, { immediate: true });
}
const accordionColumns = computed(() => {
  const items = props.products;
  if (items.length <= 4) return [items];
  const mid = Math.ceil(items.length / 2);
  return [items.slice(0, mid), items.slice(mid)];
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

/* 两列可展开产品列表（与首页第二屏保持同一套交互与视觉） */
.product-accordion {
  --cap-accent: #2f7cf6;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 3vw, 48px);
  align-items: start;
}

.product-accordion.is-single {
  grid-template-columns: minmax(0, 860px);
}

.accordion-list {
  border-top: 1px solid #dbe5f2;
}

.accordion-row {
  border-bottom: 1px solid #dbe5f2;
}

.accordion-row-head {
  font: inherit;
  color: inherit;
  display: grid;
  grid-template-columns: clamp(150px, 10.5vw, 184px) minmax(0, 1fr) 28px;
  align-items: center;
  gap: clamp(10px, 1vw, 16px);
  width: 100%;
  padding: clamp(14px, 1.5vw, 20px) 4px;
  background: none;
  border: 0;
  text-align: left;
  cursor: pointer;
  transition: background .2s;
}

.accordion-row-head:hover {
  background: #f5f9ff;
}

.row-title {
  font-size: clamp(16px, 1.35vw, 19px);
  font-weight: 700;
  color: #17345f;
  line-height: 1.4;
}

.row-title small {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  letter-spacing: .04em;
  color: #6f88ab;
  font-weight: 600;
  text-align: left;
  line-height: 1.4;
}

.row-desc {
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #5a7091;
  font-size: clamp(14px, 1vw, 18px);
  line-height: 1.7;
}

.accordion-row:has(.product-facts) .row-desc,
.accordion-row.open .row-desc {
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

.accordion-row.open .row-toggle {
  background: var(--cap-accent);
  color: #fff;
}

.accordion-row-detail {
  display: grid;
  grid-template-columns: clamp(150px, 10.5vw, 184px) minmax(0, 1fr) 28px;
  gap: clamp(10px, 1vw, 16px);
  padding: 0 4px clamp(18px, 1.8vw, 26px);
}

.accordion-row-detail>* {
  grid-column: 2 / 3;
}

.product-facts {
  display: grid;
  grid-template-columns: 4em 1fr;
  gap: 6px 14px;
  margin: 0;
  color: #405a7c;
  font-size: 14px;
  line-height: 1.65;
}

.product-facts dt {
  color: #204a82;
  font-weight: 600;
}

.product-facts dd {
  margin: 0;
}

.detail-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 14px;
}

.accordion-row {
  scroll-margin-top: calc(var(--header-height) + 16px);
}

@media (max-width: 1000px) {
  .product-accordion {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .accordion-list+.accordion-list {
    margin-top: 24px;
  }
}

@media (max-width: 620px) {

  .accordion-row-head,
  .accordion-row-detail {
    grid-template-columns: 1fr 28px;
    row-gap: 8px;
  }

  .accordion-row-head .row-title {
    grid-column: 1;
  }

  .accordion-row-head .row-desc {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .accordion-row-head .row-toggle {
    grid-column: 2;
    grid-row: 1;
  }

  .accordion-row-detail>* {
    grid-column: 1 / -1;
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
  text-decoration: none;
}

.product-list a:hover {
  text-decoration: underline;
}

@media (max-width: 1100px) {
  .product-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .product-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 12px;
  }

  .product-list small {
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {

  .product-list li,
  .product-list li:hover {
    transition: none;
    transform: none;
  }
}
</style>
