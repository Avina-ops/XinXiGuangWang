<template>
  <section class="channel-contact center">
    <div class="container">
      <div v-if="eyebrow" class="cta-en" lang="en">{{ eyebrow }}</div>
      <h2 class="cta-title">{{ title }}</h2>
      <div class="heading-rule" aria-hidden="true"></div>
      <p class="cta-sub">{{ desc }}</p>
      <div class="cta-btns">
        <RouterLink class="btn btn-lg" :class="{ 'swap-label': primaryHoverText }" :to="primaryTo">
          <template v-if="primaryHoverText">
            <span>{{ primaryText }} →</span><span aria-hidden="true">{{ primaryHoverText }}</span>
          </template>
          <template v-else>{{ primaryText }} →</template>
        </RouterLink>
        <slot name="actions" />
        <RouterLink v-if="secondaryText" class="btn btn-outline-light btn-lg"
          :class="{ 'swap-label': secondaryHoverText }" :to="secondaryTo">
          <template v-if="secondaryHoverText">
            <span>{{ secondaryText }}</span><span aria-hidden="true">{{ secondaryHoverText }}</span>
          </template>
          <template v-else>{{ secondaryText }}</template>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  eyebrow: {
    type: String, default: ""
  },
  title: {
    type: String, required: true
  },
  desc: {
    type: String, default: "告诉我们您的行业、目标市场和需求，了解适合您的产品组合。"
  },
  primaryText: {
    type: String, default: "免费预约演示"
  },
  primaryHoverText: {
    type: String, default: ""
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
  secondaryHoverText: {
    type: String, default: ""
  },
});
</script>

<style scoped>
.cta-en {
  color: #ffffffc2;
  font: 700 13px/1.2 var(--font-en, Arial, sans-serif);
  letter-spacing: .22em;
  text-transform: uppercase;
}

.btn.swap-label {
  display: grid;
  place-items: center;
}

.swap-label span {
  grid-area: 1 / 1;
  transition: opacity .26s
}

.swap-label span+span,
.swap-label:is(:hover, :focus-visible) span:first-child {
  opacity: 0
}

.swap-label:is(:hover, :focus-visible) span+span {
  opacity: 1
}

@media (prefers-reduced-motion: reduce) {
  .swap-label span {
    transition: none
  }
}
</style>
