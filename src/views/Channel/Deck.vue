<template>
  <main ref="root" class="channel deck">
    <section v-for="(page, i) in pages" :key="page.id" :id="page.id" :class="{ 'clouds-cover': page.id === 'clouds' }">
      <div class="wrap">
        <small>{{ String(i + 1).padStart(2, "0") }}　/　{{ page.label }}</small>
        <span v-if="page.eyebrow" class="eyebrow">{{ page.eyebrow }}</span>
        <component :is="i ? 'h2' : 'h1'">{{ page.title }}
          <template v-if="page.accent"> · <span class="accent">{{
            page.accent }}</span></template>
        </component>
        <p v-if="page.text">{{ page.text }}</p>
        <p v-if="page.subtitle" class="subtitle">{{ page.subtitle }}</p>
        <RouterLink v-if="page.id === 'operator'" to="/technology.html#finops">测算 AI 调用成本 →</RouterLink>
        <div v-if="!i" class="directory">
          <RouterLink v-for="entry in pages.slice(1, -1)" :key="entry.id" :to="'#' + entry.id">{{ entry.title }} ↓
          </RouterLink>
        </div>
        <div v-else-if="page.items" class="sheet"
          :class="{ wide: page.items.length % 4 === 0 || page.items.length === 7, 'clouds-sheet': page.id === 'clouds' }">
          <component v-for="([title, copy, to, intro, tag, en, tags], n) in page.items" :key="title"
            :is="to && !localPage(to) ? 'RouterLink' : 'article'" :to="localPage(to) ? undefined : to">
            <ProductIcon v-if="page.products" :name="title" />
            <small v-else>{{ tag || '0' + (n + 1) }}</small>
            <h3>{{ title }} {{ to && !localPage(to) ? '↗' : '' }}</h3>
            <small v-if="en" class="product-en">{{ en }}</small>
            <p>{{ copy }}</p>
            <p v-if="intro" class="cloud-intro">{{ intro }}</p>
            <ul v-if="tags" class="product-tags">
              <li v-for="t in tags" :key="t">{{ t }}</li>
            </ul>
            <template v-if="page.products || localPage(to)">
              <button class="experience" :aria-expanded="expanded[page.id] === title"
                :aria-controls="page.id + '-detail-' + n"
                @pointerenter="$event.pointerType === 'mouse' && (expanded[page.id] !== title && toggle(page.id, title, $event))"
                @click="toggle(page.id, title, $event)">
                {{ expanded[page.id] === title ? "收起 ↑" : page.products ? "体验流程 ↓" : "展开详情 ↓" }}
              </button>
              <div v-if="expanded[page.id] === title" :id="page.id + '-detail-' + n" class="inline-detail"
                @keydown.esc="collapse(page.id)">
                <ProductPreview v-if="page.products" :product="title" />
                <ul v-else>
                  <li v-for="[name, description] in localPage(to).items" :key="name">
                    <b>{{ name }}</b> · {{ description }}
                  </li>
                </ul>
                <button class="fold" @click="collapse(page.id)">收起详情 ↑</button>
              </div>
            </template>
          </component>
        </div>
        <RouterLink v-else class="demo-link" to="/business.html">预约演示 →</RouterLink>
      </div>
    </section>
    <nav class="markers" aria-label="本页章节">
      <RouterLink v-for="entry in pages" :key="entry.id" :to="'#' + entry.id" :aria-label="entry.title"
        :title="entry.title" :aria-current="active === entry.id ? 'location' : undefined" />
    </nav>
  </main>
</template>

<script setup>
import { ref, reactive, nextTick, onMounted, onUnmounted } from "vue";
import ProductPreview from "./ProductPreview.vue";
import ProductIcon from "../Home/Platform/ProductIcon.vue";
import { screens } from "./screens";
const { channel } = defineProps({ channel: Object });
const pages = [
  { id: "intro", title: channel.title, label: channel.en, text: channel.intro },
  ...screens[channel.id],
  { id: "demo", label: "Product demo", title: "从一条询盘，看懂产品如何协作", text: "跟随海外采购商走完八步业务流程，也可以在演示页预约专属讲解。" }
];
// 仅在当前栏目内展开关联内容，跨栏目链接交给路由。
const targets = new Map();
for (const page of pages) {
  if (!page.items) continue;
  targets.set("#" + page.id, page);
  targets.set("/" + channel.id + ".html#" + page.id, page);
}
const localPage = to => targets.get(to);
const expanded = reactive({});
const triggers = new Map();

async function collapse(id) {
  const button = triggers.get(id);
  delete expanded[id];
  await nextTick();
  button?.focus({ preventScroll: true });
  button?.scrollIntoView({ block: "nearest" });
}

async function toggle(id, title, event) {
  if (expanded[id] === title) return collapse(id);
  const button = event.currentTarget;
  triggers.set(id, button);
  expanded[id] = title;
  if (event.type === "pointerenter") return;
  await nextTick();
  button.nextElementSibling?.scrollIntoView({ block: "nearest" });
}
const root = ref(null);
const active = ref("intro");
let observer;
onMounted(() => {
  observer = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) active.value = e.target.id;
  }, { rootMargin: "-" + Math.floor(innerHeight * .45) + "px 0px" });
  root.value.querySelectorAll("section").forEach(el => observer.observe(el));
});
onUnmounted(() => observer?.disconnect());
</script>
