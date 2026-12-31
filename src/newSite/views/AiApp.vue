<template>
  <div class="ai-page" :style="{ '--accent': app.color, '--tint': app.tint }">
    <section class="ai-hero">
      <div class="stage">
        <div class="copy">
          <strong>新熙 {{ app.name }}</strong>
          <h1>
            {{ app.title[0] }}<br /><span>{{ app.title[1] }}</span>
          </h1>
          <p>{{ app.copy }}</p>
          <b>{{ app.benefit }}</b>
          <div class="actions">
            <RouterLink :to="demo">预约产品演示</RouterLink>
            <a href="#features">{{ app.detail }} →</a>
          </div>
        </div>
        <div class="hero-art">
          <AiHeroMockup :label="app.name" :variant="app.hero" />
        </div>
      </div>
    </section>
    <div id="features">
      <section v-for="part in app.sections" :key="part.label">
        <div class="stage">
          <div class="copy">
            <strong>{{ part.label }}</strong>
            <h2>{{ part.title }}</h2>
            <p>{{ part.copy }}</p>
          </div>
          <AiPreview :item="part.preview" />
        </div>
      </section>
    </div>
    <section class="closing">
      <h2>{{ app.end }}</h2>
      <RouterLink :to="demo">预约{{ app.name }}演示</RouterLink>
    </section>
    <SiteFooter />
  </div>
</template>

<script setup>
import { computed } from "vue";
import SiteFooter from "../layout/SiteFooter.vue";
import { productsById } from "../data/products";
import AiPreview from "./AiPreview.vue";
import AiHeroMockup from "./AiHeroMockup.vue";

const props = defineProps({ app: { type: Object, required: true } });
const demo = computed(() => ({
  path: "/contact.html",
  hash: "#book",
  query: { intent: "demo", interest: productsById.get(props.app.product).name },
}));
</script>

<style scoped>
:global(main.front:has(.ai-page)::before) {
  display: none;
}

.ai-page {
  padding-top: 64px;
  background: white;
  color: #142748;
}

.ai-hero,
.closing {
  background:
    radial-gradient(ellipse at 78% 78%, var(--tint), transparent 58%),
    linear-gradient(115deg, #f7faff, #eef6ff 56%, var(--tint));
}

.ai-hero {
  /* 首屏高度由 .stage 决定，去掉全局 section 的上下留白 */
  padding-block: 0;
}

.stage {
  width: min(var(--site-content-max), 92%);
  margin: auto;
  display: grid;
  grid-template-columns: 46% 54%;
  align-items: center;
  padding: 54px 0;
}

.ai-hero .stage {
  grid-template-columns: var(--hero-columns);
  gap: var(--hero-column-gap);
  min-height: var(--hero-body-height);
  padding-block: 60px 72px;
}

.hero-art {
  position: relative;
  width: min(100%, var(--hero-art-width));
  aspect-ratio: var(--hero-art-ratio);
  justify-self: center;
}

.copy {
  max-width: 510px;
  padding-right: 5%;
}

strong,
span,
.actions a {
  color: var(--accent);
}

strong {
  font-size: 18px;
}

h1 {
  font-size: var(--app-hero-title);
  line-height: var(--app-hero-line);
  font-style: var(--app-hero-style);
  letter-spacing: var(--app-hero-tracking);
  margin: 10px 0 20px;
}

.ai-hero .copy {
  max-width: 550px;
  padding-right: 0;
}

.ai-hero p {
  font-size: var(--app-hero-copy);
  line-height: var(--app-hero-leading);
  margin: 0 0 8px;
}

.ai-hero strong {
  font-size: inherit;
}

h2 {
  font-size: clamp(26px, 2.4vw, 36px);
  line-height: 1.45;
  margin: 12px 0;
  text-wrap: balance;
}

p {
  font-size: clamp(16px, 1.32vw, 19px);
  line-height: 1.9;
  color: #526580;
  margin: 12px 0;
}

b {
  font-size: var(--app-hero-copy);
  line-height: var(--app-hero-leading);
  font-weight: var(--heading-weight);
}

.actions {
  display: flex;
  gap: 24px;
  align-items: center;
  margin-top: 32px;
}

.actions a:first-child,
.closing a {
  display: inline-flex;
  padding: 13px 26px;
  background: var(--accent);
  color: white;
  border-radius: 7px;
  transition: filter 0.2s;
}

.actions a:first-child {
  padding: 10px 26px;
  line-height: 1.8;
}

.actions a:hover,
.closing a:hover {
  filter: brightness(0.85);
}

#features {
  scroll-margin-top: 68px;
}

#features section:nth-child(even) {
  background: #f6f9fe;
}

#features .stage > :last-child {
  background: radial-gradient(ellipse, var(--tint), transparent 70%);
}

.closing {
  text-align: center;
  padding: 58px 5%;
}

.closing h2 {
  margin: 0 0 24px;
}

@media (min-width: 801px) {
  #features section:nth-child(odd) .stage {
    grid-template-columns: 54% 46%;
  }

  #features section:nth-child(odd) .copy {
    order: 1;
    padding: 0 0 0 7%;
  }
}

@media (max-width: 800px) {
  .ai-hero .stage {
    --app-hero-copy: 16px;
    --app-hero-title: clamp(26px, 7.5vw, 38px);
    padding-block: 36px;
  }
  .stage {
    grid-template-columns: 100%;
    width: min(94%, 600px);
    padding: 36px 0;
    gap: 16px;
  }

  .copy {
    padding: 0 4%;
    max-width: none;
  }

  .actions {
    gap: 14px;
    font-size: 14px;
    margin-top: 20px;
  }

  .actions a:first-child {
    padding: 12px 16px;
  }

  strong,
  b {
    font-size: 15px;
  }

  h2 {
    font-size: 24px;
  }
}
</style>
