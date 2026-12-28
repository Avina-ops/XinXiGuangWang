<template>
  <div class="home-heading">
    <div class="sec-tag">{{ label }}</div>
    <component :is="hero ? 'h1' : 'h2'" class="sec-title">
      <span v-for="line in title.split('|')" :key="line">{{ line }}</span>
    </component>
    <div class="heading-rule" aria-hidden="true"></div>
    <p v-if="intro" class="sec-desc">{{ intro }}</p>
  </div>
</template>

<script setup>
defineProps({ label: String, title: String, intro: String, hero: Boolean });
</script>

<style scoped>
.sec-title span {
  display: block;
}

@media (max-width: 1000px) {
  #hero h1.sec-title {
    font-size: clamp(36px, 5vw, 76px);
    line-height: 1.2;
    letter-spacing: normal;
  }
}

.sec-desc {
  line-height: 1.8;
  margin-bottom: 0;
}

h1~.sec-desc {
  max-width: 40em;
  color: #deebff;
}
</style>
