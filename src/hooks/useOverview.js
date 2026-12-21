import { ref, watch, nextTick } from "vue";

export const useOverview = (props) => {
  const opened = ref(false);
  const trigger = ref(null);
  const details = ref(null);
  const expand = async () => {
    opened.value = true;
    await nextTick();
    trigger.value.closest("section").scrollIntoView({ behavior: "instant" });
    details.value.focus({ preventScroll: true });
  };
  const collapse = async () => {
    opened.value = false;
    await nextTick();
    trigger.value.focus();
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
