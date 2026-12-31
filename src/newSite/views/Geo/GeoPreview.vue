<template>
  <div class="geo-preview">
    <div class="preview-backdrop">
      <div class="preview-wrap">
        <div>
          <strong>新熙 GEO</strong>
          <h1>{{ title }}</h1>
          <RouterLink to="/contact.html?topic=geo#book">申请品牌诊断</RouterLink>
        </div>
        <HeroPreview :scenes="scenes" />
      </div>
    </div>
    <GeoNav />
    <SiteFooter />
  </div>
</template>

<script setup>
import SiteFooter from "../../layout/SiteFooter.vue";
import HeroPreview from "./HeroPreview.vue";
import GeoNav from "./GeoNav.vue";

defineProps({ title: String, scenes: Array });
</script>

<style scoped>
:global(main.front::before) {
  display: none;
}

.geo-preview {
  padding-top: 64px;
  overflow: clip;
}

.preview-backdrop {
  background: radial-gradient(ellipse at 74% 60%, #accfff, transparent 54%),
    linear-gradient(125deg, #e7f5ff, #cfe5ff 65%, #f1fbff);
}

.preview-wrap {
  margin: auto;
  width: min(1180px, 92%);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 20px;
  padding: 60px 0 72px;
  min-height: 480px;
}

strong {
  color: #1562dc;
}

h1 {
  color: #122341;
  font-size: clamp(32px, 3.24vw, 46px);
  font-style: italic;
  margin: 8px 0 32px;
}

a {
  display: inline-block;
  padding: 11px 26px;
  border-radius: 8px;
  color: white;
  background: linear-gradient(110deg, #1765ff, #008cf7);
}

@media (max-width: 850px) {
  .preview-wrap {
    grid-template-columns: 1fr;
    text-align: center;
    padding-top: 36px;
    gap: 32px;
  }

  h1 {
    margin: 4px 0 18px;
  }
}
</style>
