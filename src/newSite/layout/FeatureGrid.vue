<script setup>
defineProps({ title: String, label: String, items: Array, dark: Boolean });
</script>

<template>
  <section :class="dark ? 'section-dark' : 'section-light'">
    <div class="container">
      <div class="sec-head center">
        <div class="sec-tag">{{ label }}</div>
        <h2 class="sec-title">{{ title }}</h2>
      </div>
      <div class="feature-grid" :class="{ four: items.length === 4 }">
        <article v-for="[name, text] in items" :key="name">
          <h3>{{ name }}</h3>
          <p>{{ text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
