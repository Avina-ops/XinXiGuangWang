<template>
  <SiteNavigation />
  <main id="site-content" ref="main" :class="{ screens: $route.meta.screens }">
    <RouterView
      :key="route.path === '/contact.html' ? route.query.topic === 'geo' ? 'audit' : 'contact' : route.path" />
  </main>
  <SiteFooter v-if="!route.meta.embedFooter" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { observeEntrances } from "./entrances";
import SiteNavigation from "./layout/SiteNavigation.vue";
import SiteFooter from "./layout/SiteFooter.vue";

const route = useRoute();
const main = ref(null);
let disconnect;
onMounted(() => {
  disconnect = observeEntrances(main.value);
});
onUnmounted(() => disconnect?.());
</script>
