<template>
  <nav v-if="active > 0" ref="nav" class="section-nav" :class="{ idle: idle && !open }" aria-label="本页目录"
    @keydown.esc="open = false; toggle.focus()">
    <button ref="toggle" class="toggle" :aria-expanded="open" :aria-label="'本页目录，当前第 ' + (active + 1) + ' 屏'"
      @click="open = !open">{{ number(active) }}</button>
    <div class="numbers" :class="{ open }">
      <button v-for="({ section, title }, index) in items" :key="index"
        :aria-label="number(index) + ' ' + title" :aria-current="index === active ? 'location' : undefined"
        @click="jump(section)">
        {{ number(index) }}<span>{{ title }}</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { onMounted, onUnmounted, ref, shallowRef, watch } from "vue";

const props = defineProps({ root: { type: HTMLElement, required: true } });
const nav = ref(null);
const toggle = ref(null);
const open = ref(false);
const active = ref(0);
const idle = ref(false);
watch(() => active.value > 0, (visible, _, onCleanup) => {
  if (!visible) return;
  let timer;
  function showNav() {
    idle.value = false;
    clearTimeout(timer);
    timer = setTimeout(() => { idle.value = true; }, 5000);
  }
  showNav();
  window.addEventListener("mousemove", showNav, { passive: true });
  onCleanup(() => {
    clearTimeout(timer);
    window.removeEventListener("mousemove", showNav);
  });
});
const items = shallowRef([]);
const number = index => String(index + 1).padStart(2, "0");

function jump(section) {
  if (open.value) toggle.value.focus({ preventScroll: true });
  open.value = false;
  const offset = matchMedia("(max-width: 1000px)").matches
    ? document.querySelector(".navbar")?.offsetHeight || 0 : 0;
  window.scrollTo({
    top: section.getBoundingClientRect().top + window.scrollY - offset,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}

function closeOutside(event) {
  if (open.value && !nav.value?.contains(event.target)) open.value = false;
}

function updateActive() {
  const middle = window.scrollY + window.innerHeight / 2;
  active.value = items.value.reduce((current, item, i) => item.top <= middle ? i : current, 0);
  if (active.value === 0) open.value = false;
}

// 只在分屏或尺寸发生变化时测量，滚动时直接读取缓存。
function measure() {
  const scroll = window.scrollY;
  items.value = Array.from(props.root.querySelectorAll(":scope > section"))
    .filter(section => section.offsetHeight)
    .map((section, index) => ({
      section,
      top: section.getBoundingClientRect().top + scroll,
      title: section.getAttribute("aria-label") ||
        section.querySelector("h1, h2")?.textContent.trim() || "第 " + (index + 1) + " 屏",
    }));
  updateActive();
}

let sizes, changes;
function observeSections() {
  open.value = false;
  sizes.disconnect();
  for (const section of props.root.querySelectorAll(":scope > section")) {
    sizes.observe(section, { box: "border-box" });
  }
  measure();
}

onMounted(() => {
  sizes = new ResizeObserver(measure);
  changes = new MutationObserver(observeSections);
  changes.observe(props.root, { childList: true });
  observeSections();
  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("resize", measure);
  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("focusin", closeOutside);
});

onUnmounted(() => {
  sizes.disconnect();
  changes.disconnect();
  window.removeEventListener("scroll", updateActive);
  window.removeEventListener("resize", measure);
  document.removeEventListener("pointerdown", closeOutside);
  document.removeEventListener("focusin", closeOutside);
});
</script>

<style scoped>
.section-nav {
  position: fixed;
  z-index: 18;
  top: 50%;
  right: clamp(6px, 1vw, 22px);
  transform: translateY(-50%);
  font: 14px/1 Arial, sans-serif;
  font-variant-numeric: tabular-nums;
}
@media (hover: hover) and (pointer: fine) {
  .section-nav.idle:not(:has(:focus-visible)) {
    opacity: 0;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: no-preference) {
    .section-nav {
      transition: opacity 180ms ease-out;
    }
    .section-nav.idle:not(:has(:focus-visible)) {
      transition-duration: 600ms;
    }
  }
}
.numbers, .section-nav .toggle {
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 5px 24px #12356424, 0 0 0 1px #1235640a;
}
.section-nav button {
  display: block;
  position: relative;
  width: 36px;
  height: clamp(28px, calc((100dvh - 180px) / 10), 40px);
  padding: 0;
  border: 0;
  border-radius: 12px;
  font: inherit;
  background: transparent;
  color: #50688d;
  cursor: pointer;
}
.section-nav button:is(:hover, :focus-visible, [aria-current]) {
  color: #055bf5;
  background: #e8f2ff;
  font-weight: 700;
}
.section-nav .toggle, .numbers span {
  display: none;
}
.numbers button:is(:hover, :focus-visible) span {
  display: block;
  position: absolute;
  right: calc(100% + 10px);
  top: 50%;
  transform: translateY(-50%);
  white-space: nowrap;
  border-radius: 9px;
  padding: 10px 14px;
  background: white;
  color: #18355f;
  box-shadow: 0 4px 18px #12356424;
  pointer-events: none;
}
@media (max-width: 1000px), (max-height: 480px) {
  .section-nav {
    top: auto;
    right: 10px;
    bottom: max(16px, env(safe-area-inset-bottom));
    transform: none;
  }
  .section-nav .toggle {
    display: block;
    width: 44px;
    height: 44px;
    color: #055bf5;
    font-weight: 700;
  }
  .numbers {
    display: none;
    position: absolute;
    right: 0;
    bottom: 54px;
    width: min(300px, 92vw);
    max-height: calc(100dvh - var(--header-height) - 100px);
    overflow: auto;
    overscroll-behavior: contain;
    padding: 6px;
  }
  .numbers.open, .numbers button span {
    display: block;
  }
  .numbers button {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    height: auto;
    min-height: 44px;
    padding: 8px 12px;
    text-align: left;
    line-height: 1.4;
  }
  .numbers button:is(:hover, :focus-visible) span {
    position: static;
    transform: none;
    padding: 0;
    background: none;
    box-shadow: none;
    white-space: normal;
    color: inherit;
  }
}
</style>
