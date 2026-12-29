<template>
  <nav v-if="active > 0" ref="nav" class="section-nav" :class="{ idle: idle && !open }" aria-label="本页目录"
    @keydown.esc="open = false; toggle.focus()">
    <button ref="toggle" class="toggle" :aria-expanded="open" :aria-label="'本页目录，当前第 ' + (active + 1) + ' 屏'"
      @click="open = !open">{{ number(active) }}</button>
    <div class="numbers" :class="{ open, dark: items[active]?.dark, last: active === items.length - 1 }"
      :style="{ '--progress': active / (items.length - 1) }">
      <div class="rail" aria-hidden="true">
        <span>01</span>
        <b>{{ number(active) }}</b>
        <span>{{ number(items.length - 1) }}</span>
      </div>
      <button v-for="({ section, title }, index) in items" :key="index" :aria-label="number(index) + ' ' + title"
        :aria-current="index === active ? 'location' : undefined" @click="jump(section)">
        <span>{{ number(index) }}　{{ title }}</span>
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
const emit = defineEmits(["middle-change"]);
watch(
  () => active.value > 0 && active.value < items.value.length - 1,
  middle => emit("middle-change", middle),
);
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

function hasLightHeading(section) {
  const heading = section.querySelector("h1, h2") || section;
  const [r, g, b] = getComputedStyle(heading).color.match(/[\d.]+/g).map(Number);
  return r * .213 + g * .715 + b * .072 > 155;
}

// 只在分屏或尺寸发生变化时测量，滚动时直接读取缓存。
function measure() {
  const scroll = window.scrollY;
  items.value = Array.from(props.root.querySelectorAll(":scope > section"))
    .filter(section => section.offsetHeight)
    .map((section, index) => ({
      section,
      dark: hasLightHeading(section),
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

.rail {
  display: none;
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

.section-nav .toggle,
.numbers button span {
  display: none;
}

@media (min-width: 1001px) and (min-height: 481px) {
  .numbers {
    --step: clamp(26px, 4.1dvh, 36px);
    --ink: #526885;
    --blue: #145fe3;
    --beam-tip: #00acdf;
    --halo: #188bff55;
    position: relative;
  }

  .numbers.dark {
    --ink: #cfdef6;
    --blue: #70c2ff;
    --beam-tip: #b8fcff;
    --halo: #20caff99;
  }

  .rail {
    display: flex;
    position: absolute;
    inset: calc(var(--step) / 2) 0;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    color: var(--ink);
    font-size: 12px;
    pointer-events: none;
  }

  .rail::before,
  .rail::after {
    content: "";
    position: absolute;
    inset-block: 0;
    width: 1px;
    background: currentColor;
    opacity: .38;
  }

  .rail::after {
    width: 2px;
    border-radius: 2px;
    background: linear-gradient(to bottom, #317fff66, #318aff 52%, var(--beam-tip));
    box-shadow: 0 0 4px var(--halo), 0 0 10px var(--halo);
    opacity: 1;
    transform-origin: top;
    transform: scaleY(var(--progress));
  }

  .rail span:first-child {
    transform: translateY(-190%);
  }

  .rail span:last-child {
    transform: translateY(190%);
  }

  .last .rail span:last-child {
    color: var(--blue);
    font-weight: 700;
  }

  .last .rail b {
    font-size: 0;
  }

  .rail b {
    position: absolute;
    z-index: 1;
    top: calc(100% * var(--progress));
    right: 50%;
    padding-right: 12px;
    transform: translateY(-50%);
    color: var(--blue);
    font-size: 15px;
  }

  .rail b::after,
  .numbers button::before {
    content: "";
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--blue);
    top: 50%;
    transform: translate(-50%, -50%);
  }

  .rail b::after {
    left: 100%;
    background: radial-gradient(circle, #fff 22%, var(--beam-tip) 48%, var(--blue) 75%);
    box-shadow: 0 0 5px var(--beam-tip), 0 0 12px var(--halo), 0 0 20px var(--halo);
  }

  .numbers button {
    height: var(--step);
  }

  .numbers button:first-of-type::after,
  .numbers button:last-of-type::after {
    content: "";
    position: absolute;
    inset-inline: 0;
    height: 18px;
  }

  .numbers button:first-of-type::after {
    bottom: 100%;
  }

  .numbers button:last-of-type::after {
    top: 100%;
  }

  .numbers button::before {
    left: 50%;
    opacity: 0;
  }

  .numbers button:not([aria-current]):is(:hover, :focus-visible)::before {
    opacity: 1;
  }

  @media (prefers-reduced-motion: no-preference) {
    .rail b {
      transition: top .28s ease;
    }

    .rail::after {
      transition: transform .28s ease;
    }
  }
}

.numbers button:is(:hover, :focus-visible) span {
  display: block;
  position: absolute;
  right: calc(100% + 20px);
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

@media (max-width: 1000px),
(max-height: 480px) {

  .numbers,
  .section-nav .toggle {
    background: #fff;
    border-radius: 20px;
    box-shadow: 0 5px 24px #12356424, 0 0 0 1px #1235640a;
  }

  .numbers button:is(:hover, :focus-visible, [aria-current]) {
    color: #055bf5;
    background: #e8f2ff;
    font-weight: 700;
  }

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

  .numbers.open,
  .numbers button span {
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
