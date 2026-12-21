<template>
  <SiteNavigation />
  <main ref="main" :class="{ screens: $route.meta.screens }">
    <RouterView />
  </main>
  <SiteFooter />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { observeEntrances } from "./entrances";
import SiteNavigation from "./layout/SiteNavigation.vue";
import SiteFooter from "./layout/SiteFooter.vue";

const main = ref(null);
let disconnect;
onMounted(() => {
  disconnect = observeEntrances(main.value);
});
onUnmounted(() => disconnect?.());
</script>
