<template>
  <SiteNavigation :current="current" :scrolled="scrolled" :hidden="hidden" @navigate="reset"
    @cloud="platform.show($event)" />
  <main ref="main">
    <HeroSection :enabled="enabled" :playing="playing" @toggle="enabled = !enabled" />
    <PainPoints />
    <PlatformSection ref="platform" :reset="resets.platform" :enabled="enabled" :playing="playing" />
    <SolutionsSection :reset="resets.solutions" :enabled="enabled" :playing="playing" />
    <TechnologySection :reset="resets.os" />
    <ServicesSection :reset="resets.services" />
    <ContactSection />
  </main>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useEvent } from "../../hooks/useEvent";
import { useMedia } from "../../hooks/usePlayback";
import { useSections } from "../../hooks/useSections";
import { useLazyBackgrounds } from "../../hooks/useLazyBackgrounds";
import SiteNavigation from "../../layout/SiteNavigation.vue";
import HeroSection from "./Hero/HeroSection.vue";
import PainPoints from "./Hero/PainPoints.vue";
import PlatformSection from "./Platform/PlatformSection.vue";
import SolutionsSection from "./Solutions/SolutionsSection.vue";
import TechnologySection from "./Technology/TechnologySection.vue";
import ServicesSection from "./Services/ServicesSection.vue";
import ContactSection from "./Contact/ContactSection.vue";
import "./styles/index.css";

const platform = ref(null);
const main = ref(null);
const reduced = useMedia("(prefers-reduced-motion: reduce)");
const enabled = ref(!reduced.value);
const visible = ref(!document.hidden);
const playing = computed(() => enabled.value && visible.value);
const { current, scrolled, hidden, resets, reset } = useSections(main, enabled);
useLazyBackgrounds(main);
useEvent(document, "visibilitychange", () => {
  visible.value = !document.hidden;
});

watch(reduced, (value) => {
  enabled.value = !value;
});
</script>
