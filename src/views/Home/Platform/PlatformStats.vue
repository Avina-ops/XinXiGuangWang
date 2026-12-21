<template>
  <dl ref="root" :style="{ '--arc-remaining': remaining(elapsed / duration) }" id="platform-stats" tabindex="-1"
    class="platform-stats" aria-label="产品架构规划">
    <div v-for="item in values" :key="item.en" :style="{ '--line-remaining': remaining(item.progress) }">
      <dt>{{ item.number }}</dt>
      <dd>
        {{ item.label }}
        <small>{{ item.en }}</small>
      </dd>
    </div>
  </dl>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useVisibility } from "../../../hooks/usePlayback";

const metrics = [
  { target: 1, label: "智能体技术底座", en: "AGENTIC OS" },
  { target: 3, label: "核心业务云", en: "BUSINESS CLOUDS" },
  { target: 12, label: "标准化产品", en: "PRODUCTS" },
  { target: 71, label: "标准化能力", en: "CAPABILITIES" },
];
const props = defineProps({ enabled: Boolean });
const root = ref(null);
defineExpose({ focus: (options) => root.value.focus(options) });
const visible = useVisibility(root, 0.1);
const duration = (metrics.length - 1) * 300 + 500;
const elapsed = ref(duration);
const remaining = (progress) => (1 - progress) * 100 + "%";
const values = computed(() =>
  metrics.map((item, index) => {
    const progress = Math.min(
      1,
      Math.max(0, (elapsed.value - index * 300) / 500),
    );
    return {
      ...item,
      progress,
      number: String(Math.floor(item.target * progress)).padStart(2, "0"),
    };
  }),
);
let arcObserver;
onMounted(() => {
  const platformStats = root.value;
  const firstNumber = platformStats.querySelector("dt");
  const firstCaption = platformStats.querySelector("dd");
  arcObserver = new ResizeObserver(() => {
    if (!platformStats.offsetHeight) return;
    const numberBottom = firstNumber.offsetTop + firstNumber.offsetHeight;
    const arcTop = (numberBottom + firstCaption.offsetTop) / 2;
    platformStats.style.setProperty("--arc-top", `${arcTop}px`);
  });
  arcObserver.observe(platformStats);
  arcObserver.observe(firstNumber);
});
onUnmounted(() => arcObserver.disconnect());

watch(
  () => visible.value && props.enabled,
  (animate, old, onCleanup) => {
    if (!animate) {
      elapsed.value = duration;
      return;
    }
    const start = performance.now();
    let frame;
    const tick = () => {
      elapsed.value = Math.min(duration, performance.now() - start);
      if (elapsed.value < duration) frame = requestAnimationFrame(tick);
    };
    tick();
    onCleanup(() => cancelAnimationFrame(frame));
  },
);
</script>
