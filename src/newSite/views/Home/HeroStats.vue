<template>
  <div class="hero-stats-inner">
    <div class="hero-stat">
      <div class="hero-stat-num"><span>{{ countUp(14) }}</span>+</div>
      <div class="hero-stat-label"> 主流 AI 引擎覆盖</div>
    </div>
    <div class="hero-stat">
      <div class="hero-stat-num"><span>{{ countUp(60) }}</span>+</div>
      <div class="hero-stat-label">建站语种支持</div>
    </div>
    <div class="hero-stat">
      <div class="hero-stat-num"><span>{{ countUp(12) }}</span> 款</div>
      <div class="hero-stat-label">标准化产品</div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";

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
