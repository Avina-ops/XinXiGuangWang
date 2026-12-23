<template>
  <section id="platform">
    <div id="overview" :hidden="selected !== null" :data-expanded="opened ? true : null"
      @keydown.esc="opened && collapse()" class="section-intro">
      <div class="cover-art platform-scenes" aria-hidden="true">
        <span data-lazy-bg="/website/acquisition.webp" data-lazy-var="--scene"></span>
        <span data-lazy-bg="/website/content.webp" data-lazy-var="--scene"></span>
        <span data-lazy-bg="/website/business.webp" data-lazy-var="--scene"></span>
      </div>
      <h2 tabindex="-1">
        一个AI增长平台
        <br />
        连接企业经营全链路
      </h2>
      <div class="label">ONE CONNECTED PLATFORM</div>
      <p>
        从市场洞察到内容生产，从客户触达到商机成交，我们以 AI 智能体为驱动，
        <br />
        打通企业增长的每一个关键环节，让 AI 成为增长的内生引擎。
      </p>
      <button type="button" class="overview-toggle" ref="trigger"
        @pointerenter="$event.pointerType === 'mouse' && expand($event)" @click="expand"
        aria-controls="platform-stats overview-cards">
        展开详情
      </button>
      <PlatformStats ref="details" :enabled="enabled" />
      <div id="overview-cards" class="overview-cards">
        <article v-for="item in clouds" :key="item.id" class="overview-card"
          :style="{ '--scene': 'url(' + base + item.image + ')' }">
          <h3>{{ item.name }}</h3>
          <small>{{ item.subtitle }}</small>
          <strong>{{ item.value }}</strong>
          <span>{{ item.summary }}</span>
          <button @click="show(item.id, $event)" aria-controls="clouds">
            了解{{ item.name }}　↗
          </button>
        </article>
      </div>
    </div>
    <CloudCatalog :clouds="clouds" :initial="selected" :enabled="enabled" :playing="playing" @back="back" />
  </section>
</template>

<script setup>
import { ref, nextTick, watch } from "vue";
import CloudCatalog from "./CloudCatalog.vue";
import PlatformStats from "./PlatformStats.vue";
import { useOverview } from "../../../hooks/useOverview";

import { clouds } from "../../catalog";
const base = import.meta.env.BASE_URL;
const props = defineProps({
  reset: Number,
  enabled: Boolean,
  playing: Boolean,
});
const { opened, trigger, details, expand, collapse } = useOverview(props);

const selected = ref(null);
let previous;
const show = (id, event) => {
  previous = event.currentTarget;
  selected.value = id;
};

const back = async () => {
  selected.value = null;
  await nextTick();
  previous?.focus({ preventScroll: true });
  previous?.scrollIntoView({ block: "center", behavior: "instant" });
};

watch(
  () => props.reset,
  () => {
    selected.value = null;
  },
);
</script>
