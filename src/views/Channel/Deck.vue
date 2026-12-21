<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import ProductIcon from "../Home/Platform/ProductIcon.vue";
import { screens } from "./screens";
const { channel } = defineProps({ channel: Object });
const pages = [
  { id: "intro", title: channel.title, label: channel.en, text: channel.intro },
  ...screens[channel.id],
  { id: "demo", label: "Product demo", title: "从一条询盘，看懂产品如何协作", text: "跟随海外采购商走完八步业务流程，也可以在演示页预约专属讲解。" }
];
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

<template>
  <main ref="root" class="channel deck">
    <section v-for="(page,i) in pages" :key="page.id" :id="page.id" :class="{ 'clouds-cover': page.id === 'clouds' }">
      <div class="wrap">
        <small>0{{ i+1 }}　/　{{ page.label }}</small>
        <span v-if="page.eyebrow" class="eyebrow">{{ page.eyebrow }}</span>
        <component :is="i ? 'h2' : 'h1'">{{ page.title }}<template v-if="page.accent"> · <span class="accent">{{ page.accent }}</span></template></component>
        <p v-if="page.text">{{ page.text }}</p>
        <p v-if="page.subtitle" class="subtitle">{{ page.subtitle }}</p>
        <div v-if="!i" class="directory">
          <RouterLink v-for="entry in pages.slice(1,-1)" :key="entry.id" :to="'#'+entry.id">{{ entry.title }} ↓</RouterLink>
        </div>
        <div v-else-if="page.items" class="sheet" :class="{ wide: page.items.length % 4 === 0 || page.items.length === 7, 'clouds-sheet': page.id === 'clouds' }">
          <component v-for="([title,copy,to,intro,tag,en,tags],n) in page.items" :key="title"
            :is="to ? 'RouterLink' : 'article'" :to="to">
            <ProductIcon v-if="page.products" :name="title" />
            <small v-else>{{ tag || '0' + (n+1) }}</small>
            <h3>{{ title }} {{ to ? '↗' : '' }}</h3>
            <small v-if="en" class="product-en">{{ en }}</small>
            <p>{{ copy }}</p>
            <p v-if="intro" class="cloud-intro">{{ intro }}</p>
            <ul v-if="tags" class="product-tags">
              <li v-for="t in tags" :key="t">{{ t }}</li>
            </ul>
          </component>
        </div>
        <RouterLink v-else class="demo-link" to="/business.html">预约演示 →</RouterLink>
      </div>
    </section>
    <nav class="markers" aria-label="本页章节">
      <RouterLink v-for="entry in pages" :key="entry.id" :to="'#'+entry.id"
        :aria-label="entry.title" :title="entry.title" :aria-current="active === entry.id ? 'location' : undefined" />
    </nav>
  </main>
</template>
