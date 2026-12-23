import { ref, watch, nextTick } from "vue";

export const useOverview = (props) => {
  const opened = ref(false);
  const trigger = ref(null);
  const details = ref(null);
  const reduced = typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const expand = async (event) => {
    const section = trigger.value?.closest("section");
    if (opened.value || section?.classList.contains("overview-leaving")) return;
    if (!reduced) {
      section?.classList.add("overview-leaving");
      await wait(280);
      section?.classList.remove("overview-leaving");
    }
    opened.value = true;
    await nextTick();
    if (event?.type === "pointerenter") return;
    section?.scrollIntoView({ behavior: "instant" });
    details.value?.focus({ preventScroll: true });
  };
  const collapse = async () => {
    const section = trigger.value?.closest("section");
    if (!reduced) {
      section?.classList.add("overview-collapsing");
      await wait(280);
      section?.classList.remove("overview-collapsing");
    }
    opened.value = false;
    await nextTick();
    trigger.value?.focus();
  };
  watch(
    () => props.reset,
    () => {
      opened.value = false;
    },
  );
  return {
    opened,
    trigger,
    details,
    expand,
    collapse,
  };
};
