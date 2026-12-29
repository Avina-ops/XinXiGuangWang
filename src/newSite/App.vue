<template>
  <SiteNavigation :class="{ 'navbar-hidden': !home && isMiddleSection }" />
  <main id="site-content" ref="main" :class="home ? 'front' : 'screens'">
    <RouterView :key="pageKey" />
  </main>
  <SectionNav v-if="main && !home" :root="main" @middle-change="isMiddleSection = $event" />
</template>

<script setup>
import { computed, watch, ref, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { observeEntrances } from "./entrances";
import SiteNavigation from "./layout/SiteNavigation.vue";
import SectionNav from "./layout/SectionNav.vue";

const route = useRoute();
// 查询参数决定表单初值，页内锚点跳转时保留已填写的内容。
const home = computed(() => ["/", "/index.html"].includes(route.path));
const pageKey = computed(() => route.path === "/contact.html" ? route.fullPath.split("#")[0] : route.path);
const main = ref(null);
const isMiddleSection = ref(false);
watch(home, () => { isMiddleSection.value = false; });
let disconnect;
onMounted(() => {
  disconnect = observeEntrances(main.value);
});
onUnmounted(() => disconnect?.());
</script>
