<template>
  <SiteNavigation :class="{ 'navbar-hidden': !continuous && isMiddleSection }" />
  <main id="site-content" ref="main" :class="continuous ? 'front' : 'screens'">
    <RouterView :key="pageKey" />
  </main>
  <SectionNav v-if="main && !continuous" :root="main" @middle-change="isMiddleSection = $event" />
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { observeEntrances } from "./entrances";
import { isGeoPage } from "./data/geoNavigation";
import SiteNavigation from "./layout/SiteNavigation.vue";
import SectionNav from "./layout/SectionNav.vue";

const route = useRoute();
// 查询参数决定表单初值，页内锚点跳转时保留已填写的内容。
const continuous = computed(() =>
  ["/", "/index.html", "/solutions.html", "/technology.html", "/products.html"].includes(route.path) || isGeoPage(route.path) || route.meta.aiApp === true
);
const pageKey = computed(() => (route.path === "/contact.html" ? route.fullPath.split("#")[0] : route.path));
const main = ref(null);
const isMiddleSection = ref(false);

watch(continuous, () => {
  isMiddleSection.value = false;
});

let disconnect;
onMounted(() => {
  disconnect = observeEntrances(main.value);
});
onUnmounted(() => disconnect?.());
</script>
