<template>
  <div class="product-grid product-group">
    <component v-for="product in products" :is="product.to ? RouterLink : 'article'" :key="product.code"
      :to="product.to" class="product-card reveal">
      <div class="product-card-head">
        <div class="product-icon">{{ product.icon }}</div>
        <span class="product-id">{{ product.code }}</span>
      </div>
      <div class="product-name">{{ product.name }}</div>
      <div class="product-en">{{ product.en }}</div>
      <div class="product-desc">{{ compact ? product.summary : product.detail }}</div>
      <div class="product-tags">
        <span v-for="tag in compact && product.homeTags || product.tags" :key="tag" class="product-tag">{{ tag }}</span>
      </div>
      <div v-if="product.to" class="link-arrow">进入 GEO 专题 →</div>
    </component>
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";

defineProps({
  products: { type: Array, required: true },
  compact: Boolean,
});
</script>
