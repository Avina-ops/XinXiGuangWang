<template>
  <SiteNavigation />
  <main id="site-content" ref="main" :class="{ screens: $route.meta.screens }">
    <RouterView :key="route.path === '/contact.html' ? route.query.topic || 'contact' : route.path" />
  </main>
  <SectionNav v-if="main && route.meta.screens" :root="main" />
  <SiteFooter v-if="!route.meta.embedFooter" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { observeEntrances } from "./entrances";
import SiteNavigation from "./layout/SiteNavigation.vue";
import SectionNav from "./layout/SectionNav.vue";
import SiteFooter from "./layout/SiteFooter.vue";

const route = useRoute();
const main = ref(null);
let disconnect;
onMounted(() => {
  disconnect = observeEntrances(main.value);
});
onUnmounted(() => disconnect?.());
</script>
