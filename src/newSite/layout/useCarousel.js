import { computed, onMounted, onUnmounted, ref, toValue, watch } from "vue";

export const CAROUSEL_DURATION = 3000;

export function useCarousel(source, duration = CAROUSEL_DURATION) {
  const length = computed(() => toValue(source)?.length ?? 0);
  const slide = ref(0);
  const paused = ref(matchMedia("(prefers-reduced-motion: reduce)").matches);
  const progress = ref(0);
  let start = 0;
  let raf = 0;

  function tick(now) {
    const elapsed = Math.max(0, now - start);
    if (elapsed >= duration) {
      slide.value = (slide.value + 1) % length.value;
    } else {
      progress.value = elapsed / duration;
    }
    raf = requestAnimationFrame(tick);
  }

  function syncPlayback() {
    cancelAnimationFrame(raf);
    if (paused.value || document.hidden || length.value < 2) return;
    start = performance.now() - progress.value * duration;
    raf = requestAnimationFrame(tick);
  }

  watch(slide, () => {
    start = performance.now();
    progress.value = 0;
  }, { flush: "sync" });
  watch([paused, length], () => {
    if (slide.value >= length.value) slide.value = 0;
    syncPlayback();
  });

  onMounted(() => {
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();
  });
  onUnmounted(() => {
    document.removeEventListener("visibilitychange", syncPlayback);
    cancelAnimationFrame(raf);
  });
  return { slide, paused, progress };
}
