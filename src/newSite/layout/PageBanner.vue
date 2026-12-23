<template>
  <section class="page-banner channel-banner">
    <slot name="backdrop" />
    <div class="container">
      <div class="page-banner-tag">{{ label }}</div>
      <h1 class="page-banner-title">
        <slot name="headline">{{ title }}</slot>
      </h1>
      <p class="page-banner-desc">{{ intro }}</p>
      <div class="breadcrumb">
        <RouterLink to="/index.html">首页</RouterLink> / <span>{{ title }}</span>
      </div>
      <slot />
    </div>
  </section>
</template>

<script setup>
defineProps({
  label: String,
  title: {
    type: String,
    required: true
  },
  intro: String,
});
</script>
