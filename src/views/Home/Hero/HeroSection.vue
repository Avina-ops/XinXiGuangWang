<template>
  <section id="top" ref="hero">
    <div class="intro">
      <h1>
        新熙
        <b>GEO</b>
      </h1>
      <div class="label">
        AGENTIC MARTECH
        <span class="label-cn">AI 驱动的营销科技公司</span>
      </div>
      <div class="slogan">
        <span>让世界看见你</span>
        <span>让增长可衡量</span>
      </div>
      <p>面向全球与本土市场的 AI 全域增长平台</p>
      <small class="gravity">BE SEEN. BE ATTRIBUTED</small>
    </div>
    <div class="art" :class="{ playing: playing && visible }" aria-hidden="true">
      <div class="ring-frame">
        <BrandEmblem />
      </div>
    </div>
    <ul class="hero-plan" aria-label="公司规划体系">
      <li><strong>1</strong> 个<span>Agentic OS 技术底座</span></li>
      <li><strong>3</strong> 大<span>核心业务云</span></li>
      <li><strong>12</strong> 款<span>标准化产品</span></li>
      <li><strong>3</strong> 大<span>行业增强套件</span></li>
      <li><strong>71</strong> 项<span>规划能力</span></li>
      <li><strong>4</strong> 个<span>商业服务版本</span></li>
    </ul>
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
