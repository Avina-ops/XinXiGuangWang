import { ref, reactive, onMounted, onUnmounted, watch } from "vue";
import { useEvent } from "./useEvent";

export const useSections = (main, enabled) => {
  const current = ref("top");
  const scrolled = ref(false);
  const hidden = ref(false);
  const resets = reactive({});
  const reset = (id) => {
    resets[id] = (resets[id] ?? 0) + 1;
  };
  let sections = [];
  const update = () => {
    if (!sections.length) return;
    const atEnd =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const active = atEnd
      ? sections.at(-1)
      : (sections.findLast(
          (section) =>
            section.getBoundingClientRect().top <= innerHeight * 0.38,
        ) ?? sections[0]);
    scrolled.value = scrollY > 24;
    hidden.value = scrollY > innerHeight * 0.6;
    if (current.value !== active.id) {
      reset(current.value);
      current.value = active.id;
    }
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio: ratio } of entries) {
        if (!enabled.value || ratio < 0.06)
          target.classList.remove("entering", "waiting");
        else if (ratio >= 0.25) {
          target.classList.remove("waiting");
          target.classList.add("entering");
        } else if (!target.classList.contains("entering"))
          target.classList.add("waiting");
      }
    },
    { threshold: [0, 0.06, 0.25] },
  );
  const observe = () => {
    observer.disconnect();
    for (const section of sections) {
      section.classList.remove("entering", "waiting");
      if (enabled.value) observer.observe(section);
    }
  };
  onMounted(() => {
    sections = [...main.value.querySelectorAll(":scope > section")];
    for (const section of sections) {
      const items = section.querySelectorAll(
        ".label, .gravity, h1, .slogan span, h2, p:not(article p), article, .cta, .diagnosis, .overview-toggle, .invitation small",
      );
      items.forEach((item, index) => {
        if (
          item.closest(
            "#overview-cards, #platform-stats, #os-details, #service-details, dialog",
          )
        )
          return;
        item.classList.add("reveal");
        item.style.setProperty(
          "--delay",
          index * (section.id === "top" ? 240 : 200) + 60 + "ms",
        );
      });
    }
    update();
    observe();
  });
  onUnmounted(() => observer.disconnect());
  useEvent(window, "scroll", update, { passive: true });
  useEvent(window, "resize", update);
  useEvent(window, "pageshow", (event) => {
    if (event.persisted) sections.forEach((section) => reset(section.id));
  });
  watch(enabled, observe);
  return {
    current,
    scrolled,
    hidden,
    resets,
    reset,
  };
};
