<template>
  <section id="top" ref="hero">
    <div class="intro">
      <h1>
        新熙
        <b>GEO</b>
      </h1>
      <div class="label">AGENTIC MARTECH</div>
      <div class="slogan">
        <span>让世界看见你</span>
        <span>让增长可归因</span>
      </div>
      <p>面向全球与本土市场的AI全域增长平台</p>
      <small class="gravity">BE SEEN. BE ATTRIBUTED</small>
    </div>
    <div class="art" :class="{ playing: playing && visible }" aria-hidden="true">
      <div class="ring-frame">
        <BrandEmblem />
      </div>
    </div>
    <a class="down" href="#platform" aria-label="探索增长平台">
      ↓
    </a>
    <button id="motion" :aria-label="label" :title="label" @click="$emit('toggle')">
      {{ enabled ? "Ⅱ" : "▶" }}
    </button>
  </section>
</template>

<script setup>
import { computed, ref } from "vue";
import BrandEmblem from "./BrandEmblem.vue";
import { useVisibility } from "../../../hooks/usePlayback";

const props = defineProps({
  enabled: Boolean,
  playing: Boolean,
});
defineEmits(["toggle"]);
const hero = ref(null);
const visible = useVisibility(hero);
const label = computed(() => (props.enabled ? "暂停动画" : "继续动画"));
</script>
