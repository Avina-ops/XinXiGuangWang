<template>
  <section id="solutions" data-lazy-bg="/website/industry.webp" data-lazy-bg-mobile="/website/industry-mobile.webp"
    :data-expanded="opened ? true : null" @keydown.esc="opened && collapse()" aria-label="行业解决方案">
    <div class="section-intro">
      <h2>
        让智能技术
        <br />
        真正走进产业与经营
      </h2>
      <div class="label">INDUSTRY SOLUTIONS</div>
      <p>
        面向不同行业的业务特点与增长需求，将 AI
        智能体、AI 营销与企业经营能力相结合，为企业提供从技术应用到业务落地的解决方案。
      </p>
      <button type="button" class="overview-toggle" ref="trigger"
        @pointerenter="$event.pointerType === 'mouse' && expand($event)" @click="expand"
        aria-controls="industry-details">
        展开详情
      </button>
    </div>
    <div class="suites-banner">
      <h2>三大战略行业<span>增强套件</span></h2>
      <p>针对高价值垂直场景深度定制，提供 AI 服务运营、海外市场拓展和可信传播三类行业解决方案。</p>
    </div>
    <div id="industry-details" ref="details" :class="{ animate: active }" :style="{ '--shift': -100 * index + '%' }"
      @pointerdown="start" @pointerup="finish" @pointercancel="finish" tabindex="-1" class="industry-slider"
      role="region" aria-label="行业方案">
      <div class="grid">
        <article v-for="(item, i) in sectors" :key="item.id" :inert="compact && index !== i"
          :aria-hidden="compact && index !== i" :data-sector="item.id">
          <component :is="item.art" />
          <h3>{{ item.title }}</h3>
          <div class="sector-en">{{ item.en }}</div>
          <p>{{ item.slogan }}</p>
          <ul class="abilities">
            <li v-for="ability in item.abilities" :key="ability">{{ ability }}</li>
          </ul>
          <RouterLink class="sector-link" :to="{ hash: '#solution-' + item.id, state: { industryDetail: true } }"
            :aria-label="'了解更多' + item.title + '方案'">
            了解更多
          </RouterLink>
        </article>
      </div>
      <div class="industry-controls">
        <button class="industry-prev" aria-label="上一个行业" @click="select(index - 1)">
          ‹
        </button>
        <button v-for="(item, i) in sectors" :key="item.id" :data-index="i" :aria-label="item.title"
          :aria-current="index === i ? true : null" @pointerenter="$event.pointerType === 'mouse' && (select(i))"
          @click="select(i)"></button>
        <button id="industry-toggle" :hidden="!enabled" :aria-label="auto ? '暂停轮播' : '继续轮播'" @click="auto = !auto">
          {{ auto ? "Ⅱ" : "▶" }}
        </button>
        <button class="industry-next" aria-label="下一个行业" @click="select(index + 1)">
          ›
        </button>
      </div>
    </div>
  </section>
  <IndustryDialog :sector="sector" :enabled="enabled" />
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute } from "vue-router";
import { useMedia, usePlayback, useVisibility } from "../../../hooks/usePlayback";
import { useOverview } from "../../../hooks/useOverview";
import IndustryDialog from "./IndustryDialog.vue";
import ExportArt from "./ExportArt.vue";
import TelecomArt from "./TelecomArt.vue";
import PublicArt from "./PublicArt.vue";

const sectors = [
  {
    id: "export",
    title: "制造业出海",
    en: "GLOBAL GROWTH",
    slogan: "让一次展会成为全年的增长起点",
    abilities: ["国际展会", "海外询盘", "多语种问答", "展后跟进"],
    art: ExportArt,
  },
  {
    id: "telecom",
    title: "运营商 AI 经营",
    en: "TOKEN TO BUSINESS",
    slogan: "让每一份 AI 算力投入，都算得清",
    abilities: ["算力网络", "智能体应用", "Token 计费", "成本治理"],
    art: TelecomArt,
  },
  {
    id: "public",
    title: "政企可信传播",
    en: "TRUSTED INTELLIGENCE",
    slogan: "让每一次对外表达，都有据可循",
    abilities: ["权威知识库", "政策溯源", "三审三校", "内容审核"],
    art: PublicArt,
  },
];

const props = defineProps({
  reset: Number,
  enabled: Boolean,
  playing: Boolean,
});
const { opened, trigger, details, expand, collapse } = useOverview(props);

const route = useRoute();
const compact = useMedia("(max-width: 940px)");
const visible = useVisibility(details, 0.45);
const sector = computed(() =>
  sectors.find((item) => route.hash === "#solution-" + item.id),
);
const active = computed(() => visible.value && props.playing && !sector.value);
const auto = ref(true);
const index = ref(0);
const origin = ref(null);
const select = (i) => {
  index.value = (i + sectors.length) % sectors.length;
};
const start = (event) => {
  if (!compact.value || event.target.closest("button,a")) return;
  origin.value = event.clientX;
  event.currentTarget.setPointerCapture(event.pointerId);
};
const finish = (event) => {
  if (origin.value === null) return;
  const delta = event.clientX - origin.value;
  if (event.type === "pointerup" && Math.abs(delta) > 36)
    select(index.value - Math.sign(delta));
  origin.value = null;
};
usePlayback(
  () => active.value && auto.value && compact.value && origin.value === null,
  () => select(index.value + 1),
  5000,
);

watch(compact, () => select(0));

watch(
  sector,
  (item) => {
    if (item) select(sectors.indexOf(item));
  },
  { immediate: true },
);
</script>
