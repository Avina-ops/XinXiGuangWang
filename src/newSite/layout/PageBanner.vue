<script setup>
defineProps({ title: String, label: String, intro: String });
</script>

<template>
  <section class="page-banner channel-banner">
    <div class="container">
      <div class="page-banner-tag">{{ label }}</div>
      <h1 class="page-banner-title">{{ title }}</h1>
      <p class="page-banner-desc">{{ intro }}</p>
      <div class="breadcrumb">
        <RouterLink to="/index.html">首页</RouterLink> / <span>{{ title }}</span>
      </div>
    </div>
  </section>
</template>
