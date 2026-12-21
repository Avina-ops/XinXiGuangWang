<template>
  <SiteNavigation />
  <main :class="{ screens: $route.meta.screens }">
    <RouterView />
  </main>
  <SiteFooter />
</template>

<script setup>
import SiteNavigation from "./layout/SiteNavigation.vue";
import SiteFooter from "./layout/SiteFooter.vue";
</script>
