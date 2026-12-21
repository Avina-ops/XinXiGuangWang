import { onMounted, onUnmounted } from "vue";

export const useEvent = (target, type, handler, options) => {
  onMounted(() => target.addEventListener(type, handler, options));
  onUnmounted(() => target.removeEventListener(type, handler, options));
};
