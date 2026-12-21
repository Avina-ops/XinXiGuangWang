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
      <button type="button" class="overview-toggle" ref="trigger" @click="expand"
        aria-controls="platform-stats overview-cards">
        查看更多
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

const clouds = [
  {
    id: 0,
    name: "全域获客云",
    value: "让客户找到你，也让你找到客户。",
    products: [
      { name: "智站通", description: "一次建设，连接多端与全球市场" },
      { name: "智名片", description: "让每一次分享成为商机入口" },
      { name: "商机引擎", description: "洞察采购需求，拓展 B2B 商机" },
      { name: "智播矩阵", description: "从短视频曝光走向真实询盘" },
      { name: "矩阵通", description: "一个工作台，协同多平台运营" },
      { name: "鹰眼拓客", description: "发现更值得跟进的目标客户" },
      {
        name: "全栈 GEO 智擎",
        description: "让品牌在 AI 搜索中更容易被发现和理解",
      },
    ],
    image: "website/acquisition.png",
    subtitle: "GLOBAL ACQUISITION CLOUD",
    summary: "全球获客　·　搜索营销　·　GEO　·　短视频　·　B2B 商机",
  },
  {
    id: 1,
    name: "可信内容工场",
    value: "让 AI 创造内容，让专业建立信任。",
    products: [
      { name: "智文工场", description: "基于企业知识，生成有依据的专业内容" },
      { name: "智图工场", description: "统一品牌视觉，沉淀企业设计资产" },
      { name: "智视工场", description: "从真实素材到多语种视频表达" },
    ],
    image: "website/content.png",
    subtitle: "TRUSTED CONTENT STUDIO",
    summary: "智能文案　·　品牌视觉　·　多语种视频",
  },
  {
    id: 2,
    name: "数智经营云",
    value: "让增长看得见，让经营算得清。",
    products: [
      {
        name: "增长闭环云",
        description: "从首次触达到持续复购，连接客户全生命周期",
      },
      {
        name: "经营驾驶舱 BI",
        description: "追踪渠道价值、经营效率与商机成本",
      },
    ],
    image: "website/business.png",
    subtitle: "INTELLIGENT OPERATIONS CLOUD",
    summary: "客户管理　·　增长闭环　·　经营分析",
  },
];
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
  previous = event?.currentTarget ?? trigger.value;
  selected.value = id;
};
defineExpose({ show });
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
