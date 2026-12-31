<template>
  <nav class="geo-sections" aria-label="GEO 营销专题">
    <template v-for="[label, url, enabled = true] in geoLinks" :key="label">
      <RouterLink v-if="enabled" :to="url" exact-active-class="selected">{{ label }}</RouterLink>
      <span v-else aria-disabled="true" title="暂未开放">{{ label }}</span>
    </template>
  </nav>
</template>

<script setup>
import { geoLinks } from "../../data/geoNavigation";
</script>

<style scoped>
.geo-sections {
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  top: 64px;
  z-index: 9;
  background: white;
  gap: clamp(8px, 4vw, 64px);
  height: 52px;
  box-shadow: 0 4px 14px #1439830c;
  font-size: clamp(12px, 3.4vw, 16px);
  white-space: nowrap;
}

.geo-sections a {
  line-height: 52px;
}

.geo-sections a:hover,
.selected {
  color: #006be8;
  box-shadow: inset 0 -3px #0073f5;
}

.geo-sections span {
  color: #78859a;
  cursor: not-allowed;
}

@media (max-width: 900px) {
  .geo-sections {
    gap: 2vw;
    font-size: clamp(12px, 3.3vw, 16px);
    justify-content: safe center;
    overflow-x: auto;
    padding-inline: 2vw;
  }
}
</style>
