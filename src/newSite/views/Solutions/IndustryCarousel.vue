<template>
  <div class="suite">
    <div class="hero-inner">
      <div class="pitch" :key="current.id">
        <b>{{ kicker }}</b>
        <h1>
          {{ current.head }}<br /><span>{{ current.benefit }}</span>
        </h1>
        <p>{{ ability?.solution || current.copy }}</p>
        <div class="abilities" role="group" aria-label="方案能力">
          <button
            v-for="(item, i) in current.abilities"
            :key="item.name"
            :aria-pressed="selected === i"
            @click="chooseAbility(i)"
          >
            {{ item.name }}
          </button>
        </div>
        <RouterLink class="consult" :to="consultTo">
          咨询{{ current.short }}方案
        </RouterLink>
      </div>
      <div class="art" :key="current.visual">
        <HeroPrism :visual="current.visual" title="" />
        <div
          v-for="([name, value], i) in marks"
          :key="name"
          class="mark"
          :class="'mark-' + i"
        >
          {{ name }}<strong>{{ value }}</strong>
        </div>
        <small v-if="!ability">数据示例</small>
      </div>
      <CarouselDots
        class="dots"
        :model-value="slide"
        @update:model-value="choose"
        v-model:paused="paused"
        :progress="progress"
        :labels="suites.map((s) => s.label)"
        aria-label="行业方案轮播"
      />
    </div>
    <div class="suite-tabs">
      <button
        v-for="(s, i) in solutions"
        :key="s.id"
        :aria-pressed="slide === i + 1"
        @click="choose(i + 1)"
      >
        <strong>{{ s.label }}</strong><span>{{ s.summary }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import HeroPrism from "../Home/HeroPrism.vue";
import CarouselDots from "../../layout/CarouselDots.vue";
import { useCarousel } from "../../layout/useCarousel";
import { scenes } from "./scenes";

const emit = defineEmits(["select"]);
const route = useRoute();
// 首屏先展示解决方案总览，再轮播三个行业方案
const overview = {
  id: "overview",
  label: "行业解决方案",
  short: "行业",
  visual: "overview",
  head: "把产品能力",
  benefit: "组合成可落地的行业方案",
  summary: "行业场景与方案总览",
  copy: "围绕制造、零售、政企等重点行业的客户决策场景，组合获客、内容与经营能力，形成可落地的营销方案。",
  abilities: [
    {
      name: "行业洞察",
      solution:
        "梳理目标行业的客户决策路径与竞争格局，确定优先投入的内容与渠道。",
      flow: ["客户路径", "竞争格局", "优先渠道"],
    },
    {
      name: "方案组合",
      solution: "按行业需求组合全域获客云、可信内容工场与数智经营云的能力。",
      flow: ["获客", "内容", "经营"],
    },
    {
      name: "分阶段落地",
      solution: "从内容建设到渠道分发，再按效果复测持续调整。",
      flow: ["内容建设", "渠道分发", "效果复测"],
    },
  ],
};
const suites = [
  overview,
  {
    id: "operator",
    label: "通信运营商",
    short: "运营商",
    visual: "sales",
    head: "每笔 AI 成本清晰可查",
    benefit: "渠道报价更有底气",
    summary: "用量计费与渠道赋能",
    copy: "按客户核算模型用量与费用，快速定位账单差异，为渠道套餐定价提供依据。",
    color: "#0862dd",
    mist: "#cde5ff",
  },
  {
    id: "global",
    label: "制造业全球出海",
    short: "制造业出海",
    visual: "radar",
    head: "展前吸引海外买家",
    benefit: "展后及时跟进每条询盘",
    summary: "海外获客与展会转化",
    copy: "海外 GEO 帮买家找到产品。扫码记录采购需求，展后自动整理跟进任务和外语邮件草稿。",
    color: "#006fa5",
    mist: "#bdeef6",
  },
  {
    id: "public",
    label: "政企可信传播",
    short: "政企传播",
    visual: "studio",
    head: "一份政策，多端解读",
    benefit: "从引用到发布全程可查",
    summary: "内容审核与品牌治理",
    copy: "依据有效政策文件生成解读稿和服务问答，核对引用、格式与表述，衔接人工审核，保留每次发布记录。",
    color: "#1544a3",
    mist: "#d3dcff",
  },
].map((suite) => ({
  ...scenes.find((scene) => scene.id === suite.id),
  ...suite,
}));

const { slide, paused, progress } = useCarousel(suites, 8000);
const current = computed(() => suites[slide.value]);
const solutions = suites.slice(1);
const kicker = computed(() =>
  current.value.id === "overview"
    ? "新熙解决方案"
    : current.value.label + "解决方案",
);
const consultTo = computed(() => ({
  path: "/contact.html",
  query:
    current.value.id === "overview"
      ? { topic: "solutions" }
      : { topic: "solutions", solution: current.value.id },
  hash: "#book",
}));
const selected = ref(null);

const ability = computed(() => current.value.abilities[selected.value]);

function choose(index) {
  selected.value = null;
  progress.value = 0;
  slide.value = index;
  paused.value = true;
  emit("select", current.value.id);
}
function chooseAbility(index) {
  selected.value = selected.value === index ? null : index;
  paused.value = true;
  emit("select", current.value.id);
}
watch(slide, () => {
  selected.value = null;
});
// 兼容已有的行业链接，只切换首屏，不再滚到独立行业屏。
watch(
  () => route.hash,
  (hash) => {
    const index = suites.findIndex((suite) => "#" + suite.id === hash);
    if (index >= 0) choose(index);
  },
  { immediate: true },
);
const metrics = {
  overview: [
    ["覆盖行业", "7 大"],
    ["标准方案", "12+ 套"],
    ["客户实践", "30+ 家"],
  ],
  operator: [
    ["本月服务客户", "128 家"],
    ["账单已核对", "126 家"],
    ["待核查", "2 家"],
  ],
  global: [
    ["展会询盘", "86 条"],
    ["重点买家", "24 家"],
    ["邮件草稿", "24 封"],
  ],
  public: [
    ["政策原文", "1 份"],
    ["渠道稿件", "3 篇"],
    ["审核记录", "可追溯"],
  ],
};
const marks = computed(() =>
  ability.value
    ? ability.value.flow.map((text, i) => ["0" + (i + 1), text])
    : metrics[current.value.id],
);
</script>

<style scoped>
.suite {
  padding-top: 64px;
  background:
    radial-gradient(ellipse at 84% 78%, #a6bcff, transparent 38%),
    radial-gradient(ellipse at 55% 85%, #91efff, transparent 30%),
    linear-gradient(110deg, #e5f1ff, #cce3ff);
}
.hero-inner,
.suite-tabs {
  width: min(var(--site-content-max), 92%);
  margin: auto;
  display: flex;
  align-items: center;
}
.hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: var(--hero-columns);
  gap: var(--hero-column-gap);
  align-items: center;
  min-height: var(--hero-body-height);
  padding: 60px 0 72px;
}
.pitch {
  z-index: 1;
}
.pitch b {
  font-size: 17px;
  color: #0565db;
}
.pitch h1 {
  font-size: var(--app-hero-title);
  font-style: italic;
  line-height: 1.32;
  margin: 12px 0;
  letter-spacing: -0.03em;
}
.pitch h1 span {
  color: #0668eb;
}
.pitch p {
  font-size: 17px;
  line-height: 1.75;
  margin: 0;
  max-width: 510px;
  min-height: 3.5em;
}
.abilities {
  display: flex;
  flex-wrap: wrap;
  margin: 15px 0 24px;
}
button {
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
}
.abilities button {
  font-size: 15px;
  line-height: 1.1;
  padding: 0 12px;
  border-right: 1px solid #adbfda;
}
.abilities button:first-child {
  padding-left: 0;
}
.abilities button:last-child {
  border: 0;
}
button:hover,
button[aria-pressed="true"] {
  color: #006be9;
}
.consult {
  display: inline-block;
  background: #0073f5;
  color: white;
  border-radius: 4px;
  padding: 13px 28px;
}
.art {
  width: min(100%, var(--hero-art-width));
  justify-self: center;
  position: relative;
  container-type: inline-size;
  aspect-ratio: var(--hero-art-ratio);
}
.mark {
  position: absolute;
  padding: 1.6cqw 2.5cqw;
  border: 1px solid white;
  border-radius: 2cqw;
  background: #ffffffdf;
  box-shadow: 0 12px 28px #345ecc22;
  color: #445976;
  font-size: 2.3cqw;
}
.mark strong {
  display: block;
  color: #075be0;
  font-size: 3.1cqw;
  margin-top: 0.4cqw;
}
.mark-0 {
  left: 2%;
  top: 17%;
}
.mark-1 {
  right: 1%;
  top: 29%;
}
.mark-2 {
  left: 9%;
  bottom: 10%;
}
.art small {
  position: absolute;
  bottom: 4%;
  right: 4%;
  color: #405c91;
}
.dots {
  position: absolute;
  bottom: 16px;
  left: 0;
}
.suite-tabs {
  background: white;
  border-radius: 10px 10px 0 0;
  box-shadow: 0 8px 32px #1c63be12;
}
.suite-tabs button {
  flex: 1;
  padding: 22px 4px;
  position: relative;
}
.suite-tabs button + button:before {
  content: "";
  position: absolute;
  left: 0;
  top: 25%;
  height: 50%;
  border-left: 1px solid #dae5f3;
}
.suite-tabs button[aria-pressed="true"]:after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 34%;
  width: 32%;
  height: 3px;
  background: #0473f5;
}
.suite-tabs strong {
  font-size: 19px;
}
.suite-tabs span {
  margin-left: 14px;
  font-size: 14px;
  color: #64768e;
}
@media (max-width: 1080px) {
  .suite-tabs span {
    display: none;
  }
}
@media (max-width: 760px) {
  .hero-inner {
    display: block;
    padding: 40px 0 56px;
  }
  .pitch,
  .art {
    width: min(100%, var(--hero-art-width));
  }
  .art {
    margin: 24px auto 0;
  }
  .dots {
    left: 50%;
    transform: translateX(-50%);
    bottom: 8px;
  }
  .suite-tabs strong {
    font-size: 14px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .art,
  .pitch {
    animation: appear 0.4s ease-out;
  }
  @keyframes appear {
    from {
      opacity: 0.2;
      transform: translateY(7px);
    }
  }
}
</style>
