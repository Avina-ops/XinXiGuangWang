<template>
  <div class="hero-stats-inner">
    <div v-for="stat in stats" :key="stat.tail" class="hero-stat">
      <div class="hero-stat-num"><span>{{ stat.display || countUp(stat.value) }}</span>{{ stat.unit }}</div>
      <div class="hero-stat-label">{{ stat.label }}<span>{{ stat.tail }}</span></div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";

const stats = [
  { value: 3, label: "", tail: "大业务云" },
  { value: 4, label: "", tail: "种服务版本" },
  { value: 12, label: "", tail: "款产品" },
  { display: "N+", label: "", tail: "个组合方案" },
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
