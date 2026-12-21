<template>
  <section class="channel-contact center">
    <div class="container">
      <h2 class="cta-title">{{ title }}</h2>
      <p class="cta-sub">{{ desc }}</p>
      <div class="cta-btns">
        <RouterLink class="btn btn-lg" :to="primaryTo">{{ primaryText }} →</RouterLink>
        <RouterLink v-if="secondaryText" class="btn btn-outline-light btn-lg" :to="secondaryTo">{{ secondaryText }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String, required: true
  },
  desc: {
    type: String, default: "告诉我们您的行业、目标市场和需求，了解适合您的产品组合。"
  },
  primaryText: {
    type: String, default: "免费预约演示"
  },
  primaryTo: {
    type: String, default: "/contact.html#book"
  },
  secondaryText: {
    type: String, default: "联系咨询顾问"
  },
  secondaryTo: {
    type: String, default: "/contact.html"
  },
});
</script>
