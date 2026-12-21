import { ref, watch, onUnmounted } from "vue";
import { useEvent } from "./useEvent";

export const useMedia = (query) => {
  const media = matchMedia(query);
  const matches = ref(media.matches);
  useEvent(media, "change", () => {
    matches.value = media.matches;
  });
  return matches;
};
export const useVisibility = (target, threshold = 0) => {
  const visible = ref(false);
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible.value =
        entry.isIntersecting && entry.intersectionRatio >= threshold;
    },
    { threshold },
  );
  watch(
    target,
    (node, old) => {
      if (old) observer.unobserve(old);
      if (node) observer.observe(node);
    },
    { flush: "post", immediate: true },
  );
  onUnmounted(() => observer.disconnect());
  return visible;
};
export const usePlayback = (playing, advance, delay) => {
  watch(
    playing,
    (active, previous, onCleanup) => {
      if (!active) return;
      const timer = setInterval(advance, delay);
      onCleanup(() => clearInterval(timer));
    },
    { immediate: true },
  );
};
