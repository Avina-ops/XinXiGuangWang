import { computed, onMounted, onUnmounted, ref, toValue, watch } from "vue";

export const CAROUSEL_DURATION = 5000;

// 全局统一轮播：5 秒一轮，进度与时间同步，悬停/聚焦/暂停/后台标签页时冻结
export function useCarousel(source, blocked = () => false) {
  const length = computed(() => toValue(source)?.length ?? 0);
  const slide = ref(0);
  const paused = ref(matchMedia("(prefers-reduced-motion: reduce)").matches);
  const progress = ref(0);
  let elapsed = 0;
  let last = 0;
  let raf = 0;

  function reset() {
    elapsed = 0;
    progress.value = 0;
  }

  function tick(now) {
    if (!last) last = now;
    const delta = Math.min(Math.max(now - last, 0), 250);
    last = now;
    const len = length.value;
    if (len > 1 && !paused.value && !blocked() && !document.hidden) {
      elapsed += delta;
      if (elapsed >= CAROUSEL_DURATION) {
        elapsed = 0;
        slide.value = (slide.value + 1) % len;
      }
      progress.value = elapsed / CAROUSEL_DURATION;
    }
    raf = requestAnimationFrame(tick);
  }

  watch(slide, reset);
  watch(length, (len) => {
    if (slide.value >= len) slide.value = 0;
  });

  onMounted(() => {
    raf = requestAnimationFrame(tick);
  });
  onUnmounted(() => cancelAnimationFrame(raf));

  return { slide, paused, progress };
}
