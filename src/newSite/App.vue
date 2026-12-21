<script setup>
import SiteNavigation from "./layout/SiteNavigation.vue";
import SiteFooter from "./layout/SiteFooter.vue";
</script>

<template>
  <SiteNavigation />
  <main>
    <RouterView />
  </main>
  <SiteFooter />
</template>
