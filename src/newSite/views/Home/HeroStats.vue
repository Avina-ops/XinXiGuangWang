<template>
  <div class="hero-stats-inner">
    <div v-for="stat in stats" :key="stat.value" class="hero-stat">
      <div class="hero-stat-num"><span>{{ countUp(stat.value) }}</span>{{ stat.unit }}</div>
      <div class="hero-stat-label">{{ stat.label }}<span>{{ stat.tail }}</span></div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";

const stats = [
  { value: 14, unit: "+", label: "主流 AI ", tail: "引擎覆盖" },
  { value: 60, unit: "+", label: "建站", tail: "语种支持" },
  { value: 4, label: "核心", tail: "业务能力" },
  { value: 6, label: "GEO ", tail: "服务环节" },
  { value: 12, label: "标准化", tail: "产品" },
];

const statProgress = ref(1);
const countUp = target => Math.floor(target * statProgress.value);
let statFrame;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  statProgress.value = 0;
  let start;
  function tick(now) {
    start ??= now;
    const t = Math.min((now - start) / 1500, 1);
    statProgress.value = t * (2 - t);
    if (t < 1) statFrame = requestAnimationFrame(tick);
  }
  statFrame = requestAnimationFrame(tick);
});

onUnmounted(() => cancelAnimationFrame(statFrame));
</script>
