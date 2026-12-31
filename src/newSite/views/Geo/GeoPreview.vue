<template>
  <div class="geo-topic">
    <div class="mast">
      <div class="inner two">
        <div>
          <strong>{{ label }}</strong>
          <h1>{{ hero[0] }}<br>{{ hero[1] }}</h1>
          <p>{{ hero[2] }}</p>
          <RouterLink class="action" :to="link">{{ action }}</RouterLink>
          <RouterLink class="more" :to="hero[5]">{{ hero[4] }} →</RouterLink>
          <div v-if="slides.length > 1" class="dots">
            <CarouselDots v-model="slide" v-model:paused="paused" :labels="slides.map(s => s[0])"
              :progress="progress" :aria-label="label + '轮播控制'" />
          </div>
        </div>
        <HeroPreview :slide="hero[3]" />
      </div>
    </div>
    <GeoNav />
    <slot />
    <section v-if="closing" class="band close">
      <h2>{{ closing[0] }}</h2>
      <p>{{ closing[1] }}</p>
      <RouterLink class="action" :to="link">{{ action }}</RouterLink>
      <RouterLink class="action secondary" :to="closing[3]">{{ closing[2] }}</RouterLink>
    </section>
  </div>
  <SiteFooter />
</template>

<script setup>
import { computed } from "vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import CarouselDots from "../../layout/CarouselDots.vue";
import { useCarousel } from "../../layout/useCarousel";
import HeroPreview from "./HeroPreview.vue";
import GeoNav from "./GeoNav.vue";

const props = defineProps({ label: String, slides: Array, link: String, action: String, closing: Array });
const { slide, paused, progress } = useCarousel(props.slides);
const hero = computed(() => props.slides[slide.value]);
</script>

<style src="./topic.css"></style>
