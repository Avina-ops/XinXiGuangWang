<template>
  <div class="overview">
    <div class="sky">
      <div class="bound lead">
        <div>
          <b class="kicker">GEO 智能营销</b>
          <h1>{{ current[0] }}<br />{{ current[1] }}</h1>
          <p>{{ current[2] }}</p>
          <RouterLink v-if="slide === 0" class="primary" :to="audit"
            >立即申请品牌诊断</RouterLink
          >
          <RouterLink v-else-if="slide === 1" class="primary" to="#process"
            >查看优化流程 →</RouterLink
          >
          <RouterLink
            v-else-if="slide === 2"
            class="primary"
            to="#markets"
            @click="industryId = industries[0].id"
            >查看制造业场景 →</RouterLink
          >
          <template v-else>
            <RouterLink class="primary" to="/contact.html?topic=geo-plan#book"
              >获取专属营销方案</RouterLink
            >
            <RouterLink
              class="more"
              to="/contact.html?intent=demo&interest=全栈%20GEO%20智擎#book"
              >预约产品演示</RouterLink
            >
          </template>
          <RouterLink
            v-if="!slide"
            class="more"
            to="/contact.html?intent=demo#book"
            >预约产品演示</RouterLink
          >
          <div class="pager">
            <CarouselDots
              v-model="slide"
              v-model:paused="paused"
              :labels="slides.map((s) => s[1])"
              :progress="progress"
              aria-label="GEO 轮播控制"
            />
          </div>
        </div>
        <HeroPreview :slide="slide === 3 ? 9 : slide" />
      </div>
      <div
        class="tags"
        :class="{ 'showing-hint': hint?.target.closest('.tags') }"
      >
        <div
          v-for="group in tagGroups"
          :key="group.name"
          class="tag-row"
          role="group"
          :aria-label="group.name"
        >
          <div class="tag-track">
            <div
              v-for="copy in 2"
              :key="copy"
              class="tag-set"
              :aria-hidden="copy === 2"
            >
              <button
                v-for="metric in group.tags"
                :key="metric.name"
                type="button"
                :tabindex="copy === 2 ? -1 : 0"
                v-bind="metricEvents(metric)"
                @mousedown.prevent
              >
                {{ metric.name }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Teleport to="body">
      <Transition name="hint">
        <div v-if="hint" class="metric-hint" role="tooltip" :style="hint.style">
          {{ hint.text }}
        </div>
      </Transition>
    </Teleport>
    <GeoNav />
    <section id="avi">
      <div class="bound">
        <h2>洞察品牌 AI 搜索表现，精准定位优化方向</h2>
        <p>
          全面了解品牌在主流 AI
          平台中的曝光、推荐与竞争表现，快速发现影响客户选择的关键问题。
        </p>
        <div class="pair">
          <article class="radar advisor">
            <RouterLink class="primary" :to="audit">咨询诊断</RouterLink>
            <h3>GEO 营销顾问</h3>
            了解品牌在 AI 回答中的表现
            <div class="chat" role="group" aria-label="GEO 营销顾问对话示例">
              <div class="chat-row user">
                <div class="bubble">客户向 AI 咨询时，会推荐我的品牌吗？</div>
                <span class="avatar" aria-hidden="true"><User /></span>
              </div>
              <div class="chat-row consultant">
                <span class="avatar" aria-hidden="true"><ChatDotRound /></span>
                <div class="bubble">
                  <div class="bubble-head">
                    <b>GEO 营销顾问</b><small>六维品牌表现诊断</small>
                  </div>
                  <div
                    ref="radarViz"
                    class="radar-viz"
                    :class="{ entered: radarEntered }"
                    role="group"
                    aria-label="六维品牌表现诊断"
                  >
                    <svg
                      class="radar-svg"
                      viewBox="0 0 400 132"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id="geoRadarFill"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop stop-color="#59a4ff" stop-opacity=".62" />
                          <stop
                            offset="1"
                            stop-color="#1468ee"
                            stop-opacity=".26"
                          />
                        </linearGradient>
                        <radialGradient id="geoRadarGlow">
                          <stop stop-color="#2e87ff" stop-opacity=".2" />
                          <stop
                            offset="1"
                            stop-color="#2e87ff"
                            stop-opacity="0"
                          />
                        </radialGradient>
                      </defs>
                      <circle
                        cx="200"
                        cy="66"
                        r="54"
                        fill="url(#geoRadarGlow)"
                      />
                      <polygon
                        v-for="ring in radarRings"
                        :key="ring"
                        :points="ring"
                        fill="none"
                        stroke="#c8dcfb"
                        stroke-width="1"
                      />
                      <line
                        v-for="(end, i) in radarAxes"
                        :key="i"
                        x1="200"
                        y1="66"
                        :x2="end[0]"
                        :y2="end[1]"
                        stroke="#d5e4fa"
                        stroke-width="1"
                      />
                      <polygon
                        class="radar-area"
                        :points="radarPoints"
                        fill="url(#geoRadarFill)"
                        stroke="#1672ff"
                        stroke-width="2"
                        stroke-linejoin="round"
                      />
                      <circle
                        v-for="(pt, i) in radarVertices"
                        :key="i"
                        class="radar-dot"
                        :cx="pt[0]"
                        :cy="pt[1]"
                        r="3.5"
                        fill="#fff"
                        stroke="#1672ff"
                        stroke-width="2"
                        :style="{ animationDelay: 0.35 + i * 0.1 + 's' }"
                      />
                    </svg>
                    <button
                      v-for="(metric, i) in metrics"
                      :key="metric.name"
                      type="button"
                      class="radar-node"
                      :class="'node-' + i"
                      :style="{ animationDelay: 0.12 + i * 0.08 + 's' }"
                      v-bind="metricEvents(metric)"
                      @mousedown.prevent
                    >
                      <component :is="metricIcons[i]" /><span>{{
                        metric.name
                      }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article class="sample">
            <button class="primary" @click="report.showModal()">
              查看报告示例
            </button>
            <h3>品牌 AI 可见度报告</h3>
            看清差距和优化方向
            <Panel title="诊断报告示例" diagnostic />
          </article>
        </div>
        <DiagnosisPreview ref="report" :audit="audit" />
        <div class="strip">
          <div v-for="[icon, name, desc] in abilities" :key="name">
            <component :is="icon" /><b>{{ name }}</b
            >{{ desc }}
          </div>
        </div>
      </div>
    </section>
    <div id="why-geo">
      <section class="tools">
        <div class="bound">
          <h2>
            {{
              revised
                ? "从品牌曝光到客户信任"
                : "六大核心优势，提升品牌 AI 搜索竞争力"
            }}
          </h2>
          <p v-if="revised">
            围绕客户搜索、了解、比较和咨询的全过程，优化品牌在 AI
            搜索中的呈现，让客户更容易发现您的品牌、了解产品优势，并获得可信的决策依据。
          </p>
          <p v-else>
            以 AI
            搜索洞察驱动营销决策，让优质内容持续影响客户选择，创造更多增长机会。
          </p>
          <div class="pair">
            <article v-for="[title, desc, mode] in features" :key="title">
              <div>
                <h3>{{ title }}</h3>
                <p>{{ desc }}</p>
              </div>
              <FeatureVisual :mode="mode" />
            </article>
          </div>
        </div>
      </section>
      <section id="process" class="flow">
        <div class="bound">
          <h2>
            {{
              revised
                ? "从首次诊断到持续优化"
                : "全链路 GEO 智能营销，让增长更高效"
            }}
          </h2>
          <p v-if="revised">
            围绕企业的目标市场、重点产品与客户需求，制定分阶段的 GEO
            服务计划，通过内容建设、渠道传播与定期复测，持续改善品牌在 AI
            搜索中的表现。
          </p>
          <p v-else>
            围绕获客目标制定策略，发布后对照 AI
            推荐变化与客户反馈，持续优化下一轮内容。
          </p>
          <div class="steps" :class="{ 'with-outcomes': revised }">
            <article v-for="([name, desc], i) in stages" :key="name">
              <RevisedStepPreview v-if="revised" :step="i" />
              <StepPreview v-else :step="i" />
              <div class="step-head">
                <small>0{{ i + 1 }}</small>
                <h3>{{ name }}</h3>
              </div>
              <p>{{ desc }}</p>
              <div
                v-if="revised && i === 3"
                class="step-channels"
                aria-label="渠道示例"
              >
                <span v-for="channel in channels" :key="channel">{{
                  channel
                }}</span>
              </div>
            </article>
          </div>
          <p class="feedback">
            <template v-if="!revised"
              >用同一组问题复测 AI
              回答，再结合咨询和商机进展，决定下一轮优化重点。</template
            ><RouterLink class="more" to="/geo-functions.html#results"
              >查看复测方法 →</RouterLink
            >
          </p>
        </div>
      </section>
    </div>
    <section id="markets" class="markets">
      <div class="bound">
        <h2>深耕不同行业场景，打造专属 GEO 营销方案</h2>
        <p v-if="revised">
          结合不同行业的客户决策场景，提升品牌 AI
          搜索竞争力，拓展高价值获客渠道。
        </p>
        <p v-else>
          结合具体行业的业务特点与客户需求，提供更具针对性的品牌传播与营销增长方案。
        </p>
        <div
          class="choices"
          :class="{ expanded: revised }"
          role="group"
          aria-label="选择行业"
        >
          <button
            v-for="item in industries"
            :key="item.id"
            :aria-pressed="industry.id === item.id"
            @click="industryId = item.id"
          >
            {{ item.name }}
          </button>
        </div>
        <article id="marketing-results" :key="industry.id">
          <div class="market-copy">
            <h3>{{ industry.title }}</h3>
            <p>{{ industry.description }}</p>
            <div
              v-for="[label, benefit] in industry.points"
              :key="label"
              class="tick"
            >
              <b>{{ label }}</b><span>{{ benefit }}</span>
            </div>
            <RouterLink
              class="primary"
              :to="{
                path: '/contact.html',
                query: {
                  topic: 'geo-plan',
                  sector: industry.sector,
                  project: industry.name + ' GEO 营销',
                },
                hash: '#book',
              }"
              >{{ industry.action }} →</RouterLink
            >
          </div>
          <div
            class="scene"
            :class="industry.id"
            :style="{ backgroundPosition: industry.position }"
          >
            <div class="scene-preview">
              <div class="preview-heading">
                <template v-if="industry.id === 'export'">
                  <img
                    v-for="name in ['ChatGPT', 'Gemini']"
                    :key="name"
                    :src="platformIcons[name]"
                    :alt="name"
                  />
                </template>
                <component
                  v-else
                  :is="sceneIcons[industry.id]"
                  aria-hidden="true"
                />
                {{ industry.preview }}<span v-if="revised"> · 示例</span>
              </div>
              <b>{{ industry.detail }}</b>
              <div class="preview-result">
                <CircleCheckFilled aria-hidden="true" />{{ industry.result }}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
    <section class="trust">
      <div class="bound">
        <h2>自主研发与全链路服务保障</h2>
        <p>
          依托自主研发的 AI
          技术与智能营销引擎，贯通数据洞察、内容生产、营销决策与效果分析，为企业提供专业、可靠的全链路
          GEO 营销保障。
        </p>
        <div class="pair">
          <article>
            <h3>18 项软件著作权</h3>
            <div>
              <span v-for="(label, j) in copyrights" :key="label">
                <component :is="abilities[j][0]" />{{ label }}
              </span>
            </div>
          </article>
          <article class="engines">
            <h3>七大 AI 核心引擎</h3>
            <ul>
              <li v-for="[icon, name] in engines" :key="name">
                <component :is="icon" aria-hidden="true" />{{ name }}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
    <section class="questions">
      <div class="bound">
        <h2>常见问答</h2>
        <details
          v-for="([question, answer], i) in faq"
          :key="question"
          :open="!i"
          name="geo-faq"
        >
          <summary>{{ question }}</summary>
          <p>{{ answer }}</p>
        </details>
      </div>
    </section>
    <section class="geo-closing">
      <div class="bound">
        <h2>让下一次 AI 搜索，成为您的获客机会</h2>
        <p>立即了解品牌在 AI 搜索中的表现，获取专属 GEO 优化建议。</p>
        <div>
          <RouterLink class="primary" :to="audit">申请品牌诊断</RouterLink>
          <RouterLink class="demo" to="/contact.html?intent=demo#book"
            >预约产品演示</RouterLink
          >
        </div>
      </div>
    </section>
  </div>
  <SiteFooter />
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  Aim,
  ChatDotRound,
  CircleCheckFilled,
  Collection,
  Cpu,
  DataAnalysis,
  Document,
  Files,
  Link,
  Search,
  TrendCharts,
  User,
  View,
} from "@element-plus/icons-vue";
import { platformIcons } from "../../data/aiPlatforms";
import SiteFooter from "../../layout/SiteFooter.vue";
import CarouselDots from "../../layout/CarouselDots.vue";
import { useCarousel } from "../../layout/useCarousel";
import HeroPreview from "./HeroPreview.vue";
import GeoNav from "./GeoNav.vue";
import DiagnosisPreview from "./DiagnosisPreview.vue";
import RevisedStepPreview from "./RevisedStepPreview.vue";
import StepPreview from "./StepPreview.vue";
import FeatureVisual from "./FeatureVisual.vue";
import Panel from "./Panel.vue";
import {
  slides,
  metrics,
  tagGroups,
  abilities,
  features as originalFeatures,
  stages as originalStages,
  industries as originalIndustries,
  faq,
} from "./overview";
import {
  revisedFeatures,
  revisedStages,
  revisedIndustries,
} from "./serviceRevision";
import { Location, Reading, Monitor, Brush } from "@element-plus/icons-vue";

const props = defineProps({ revised: Boolean });
const features = computed(() =>
  props.revised ? revisedFeatures : originalFeatures,
);
const stages = computed(() => (props.revised ? revisedStages : originalStages));

const audit = "/contact.html?topic=geo#book";
// 04 多渠道传播步骤中展示的渠道示例
const channels = ["央视网", "抖音", "快手", "微信公众号"];
const report = ref(null);
const hint = ref(null);
const { slide, paused, progress } = useCarousel(slides);
const current = computed(() => slides[slide.value]);
const industries = computed(() =>
  props.revised ? revisedIndustries : originalIndustries,
);
const industryId = ref(originalIndustries[0].id);
const industry = computed(
  () =>
    industries.value.find((item) => item.id === industryId.value) ??
    industries.value[0],
);
const sceneIcons = {
  saas: DataAnalysis,
  telecom: Cpu,
  public: Document,
  local: Location,
  education: Reading,
  electronics: Monitor,
  beauty: Brush,
};
const copyrights = [
  "GEO 分析",
  "渠道运营",
  "内容创作",
  "客户经营",
  "智能体开发",
];
const engines = [
  [View, "AI 品牌认知引擎"],
  [Link, "AI 引用信源引擎"],
  [Search, "用户需求洞察引擎"],
  [Collection, "企业品牌事实引擎"],
  [Aim, "智能营销决策引擎"],
  [Files, "多模态内容编排引擎"],
  [TrendCharts, "营销效果归因引擎"],
];
const metricIcons = [
  View,
  Aim,
  TrendCharts,
  DataAnalysis,
  Link,
  CircleCheckFilled,
];
const radarViz = ref(null);
const radarEntered = ref(false);
const radarPointAt = (ratio, i) => {
  const angle = (Math.PI * i) / 3;
  return [
    200 + Math.sin(angle) * 38 * ratio,
    66 - Math.cos(angle) * 38 * ratio,
  ];
};
const radarRings = [1, 0.75, 0.5, 0.25].map((r) =>
  Array.from({ length: 6 }, (_, i) =>
    radarPointAt(r, i)
      .map((v) => v.toFixed(1))
      .join(","),
  ).join(" "),
);
const radarAxes = Array.from({ length: 6 }, (_, i) =>
  radarPointAt(1, i).map((v) => v.toFixed(1)),
);
// 仅用于呈现六维轮廓，不展示具体数值
const radarShape = [0.86, 0.64, 0.5, 0.68, 0.46, 0.9];
const radarVertices = radarShape.map((ratio, i) =>
  radarPointAt(ratio, i).map((v) => v.toFixed(1)),
);
const radarPoints = radarVertices.map((pt) => pt.join(",")).join(" ");

function hideHint() {
  hint.value = null;
}

function showHint(event, metric) {
  const target = event.currentTarget;
  const box = target.getBoundingClientRect();
  const above = box.top > 62;
  hint.value = {
    target,
    text: metric.hint,
    style: {
      left: `clamp(min(140px, 50vw), ${box.left + box.width / 2}px, max(50vw, 100vw - 140px))`,
      top: (above ? box.top - 10 : box.bottom + 10) + "px",
      transform: above ? "translate(-50%, -100%)" : "translateX(-50%)",
    },
  };
}

function metricEvents(metric) {
  return {
    "aria-label": metric.name + "，" + metric.hint,
    "data-active": hint.value?.text === metric.hint,
    onPointerenter: (event) => {
      if (event.pointerType !== "touch") showHint(event, metric);
    },
    onPointerleave: (event) => {
      if (event.pointerType !== "touch") hideHint();
    },
    onFocus: (event) => showHint(event, metric),
    onBlur: hideHint,
    onClick: (event) => showHint(event, metric),
    onKeydown: (event) => {
      if (event.key === "Escape") hideHint();
    },
  };
}

function dismissOutside(event) {
  if (hint.value && !hint.value.target.contains(event.target)) hideHint();
}

let radarObserver;
onMounted(() => {
  document.addEventListener("pointerdown", dismissOutside);
  window.addEventListener("scroll", hideHint, true);
  window.addEventListener("resize", hideHint);
  if (radarViz.value && window.IntersectionObserver) {
    radarObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        radarEntered.value = true;
        radarObserver.disconnect();
      },
      { threshold: 0.25 },
    );
    radarObserver.observe(radarViz.value);
  }
});
onUnmounted(() => {
  document.removeEventListener("pointerdown", dismissOutside);
  window.removeEventListener("scroll", hideHint, true);
  window.removeEventListener("resize", hideHint);
  radarObserver?.disconnect();
});
</script>

<style scoped src="./overview.css"></style>
