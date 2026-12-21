<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { clouds } from "./clouds";

const selected = ref(clouds[0]);
</script>

<template>
  <section class="section section-light" id="products">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Product Matrix</div>
        <h2 class="sec-title">三大业务云 · <span class="hl">12 款标准产品</span></h2>
        <p class="sec-desc">乐高式产品矩阵，覆盖从全域获客、可信内容生产到数智经营的全链路，产品边界清晰、销售易打包、客户按需起步。</p>
      </div>
      <div class="cloud-tabs reveal">
        <button v-for="cloud in clouds" :key="cloud.id" class="cloud-tab" :class="{ active: selected.id === cloud.id }"
          :aria-pressed="selected.id === cloud.id" @click="selected = cloud">
          {{ cloud.label }} <span class="cnt">{{ cloud.products.length }} 款</span>
        </button>
      </div>
      <div class="product-grid product-group">
        <component v-for="product in selected.products" :is="product.to ? RouterLink : 'article'" :key="product.code"
          :to="product.to" class="product-card reveal">
          <div class="product-card-head">
            <div class="product-icon">{{ product.icon }}</div>
            <span class="product-id">{{ product.code }}</span>
          </div>
          <div class="product-name">{{ product.name }}</div>
          <div class="product-en">{{ product.en }}</div>
          <div class="product-desc">{{ product.description }}</div>
          <div class="product-tags">
            <span v-for="tag in product.tags" :key="tag" class="product-tag">{{ tag }}</span>
          </div>
          <div v-if="product.to" class="link-arrow">进入 GEO 专题 →</div>
        </component>
      </div>
      <div class="reveal" style="text-align:center; margin-top:48px">
        <RouterLink class="btn btn-outline" to="/products.html">查看全部产品详情
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
