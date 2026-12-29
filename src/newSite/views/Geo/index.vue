<template>
  <section id="geo-hero" class="brand-hero geo-hero section-dark" @click="lightUp">
    <span ref="ripple" class="geo-wave" aria-hidden="true"></span>
    <div class="container">
      <div class="geo-hero-content">
        <HomeHeading v-bind="headings[0]" hero />
        <div class="banner-actions">
          <RouterLink class="btn btn-primary" :to="audit">申请 GEO 诊断 ↗</RouterLink>
          <a class="btn btn-outline-light" href="#avi">查看诊断报告示例 ↓</a>
        </div>
        <div id="engines" aria-hidden="true">
          <div class="engine-orbit">
            <span v-for="(engine, i) in engines" :key="engine.name" class="engine-node"
              :style="{ '--angle': i * 60 + 'deg', '--i': i }">
              <span class="engine-face">
                <img :src="engine.icon" :alt="engine.name" width="34" height="34" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <nav class="geo-sections" aria-label="GEO 营销专题">
    <template v-for="[label, url] in geoLinks" :key="label">
      <RouterLink v-if="url" :to="url" :class="{ selected: featuresVisible === url.includes('#') }"
        :aria-current="featuresVisible === url.includes('#') ? 'location' : null" aria-current-value="false">
        {{ label }}
      </RouterLink>
      <span v-else aria-disabled="true" title="暂未开放">{{ label }}</span>
    </template>
  </nav>

  <section v-for="(group, i) in groups" :key="headings[i + 1].id" :id="headings[i + 1].id" class="geo-block"
    :class="{ 'section-light': i % 2 === 0 }">
    <div class="container geo-columns" :class="{ 'geo-columns-reverse': i % 2 === 0 }">
      <div v-if="i === 0" class="advantages-intro">
        <HomeHeading v-bind="headings[1]" />
        <RouterLink class="btn btn-primary" to="/products.html">探索更多产品能力 ↗</RouterLink>
      </div>
      <div v-else-if="i === 2" class="advantages-intro">
        <HomeHeading v-bind="headings[i + 1]" />
        <div class="geo-actions">
          <button class="btn btn-outline" @click="report.showModal()">
            查看完整诊断报告示例 ↗
          </button>
          <RouterLink class="btn btn-primary" :to="audit">申请 GEO 诊断 ↗</RouterLink>
        </div>
      </div>
      <div v-else class="advantages-intro">
        <HomeHeading v-bind="headings[i + 1]" />
        <RouterLink class="btn btn-primary" to="/technology.html">了解技术架构 ↗</RouterLink>
      </div>
      <AdvantageCards v-if="i === 0" :items="advantages" />
      <div v-else-if="i === 2" class="diagnosis-cards">
        <article v-for="([name, detail], index) in group" :key="name">
          <h3>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <rect x="8" y="6" width="24" height="24" rx="6" fill="#cbf5ff" />
              <path :d="dimensionIcons[index]" fill="none" stroke="#086afa" stroke-width="2" stroke-linecap="round"
                stroke-linejoin="round" />
            </svg>
            {{ name }}
          </h3>
          <p>{{ detail }}</p>
        </article>
      </div>
      <div v-else class="workflow">
        <div class="geo-options" role="group" aria-label="营销阶段">
          <button v-for="([name], j) in group" :key="name" type="button" :aria-pressed="activeStage === j"
            aria-controls="stage-steps" @click="activeStage = j">
            {{ name }}
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M2 12h19m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                stroke-linejoin="round" />
            </svg>
          </button>
        </div>
        <div id="stage-steps" aria-live="polite">
          <article v-for="[name, detail] in group[activeStage][1]" :key="name">
            <span>{{ name.slice(0, 2) }}</span>
            <h3>{{ name.slice(2).trim() }}</h3>
            <p>{{ detail }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section :id="headings[4].id" class="geo-block section-light">
    <div class="container geo-columns geo-columns-reverse">
      <div class="advantages-intro">
        <HomeHeading v-bind="headings[4]" />
        <RouterLink class="btn btn-primary" :to="plan">咨询 GEO 营销方案 ↗</RouterLink>
      </div>
      <div class="impact-cards">
        <article v-for="([title, metrics], index) in impact" :key="title">
          <h3>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <rect x="8" y="6" width="24" height="24" rx="6" fill="#cbf5ff" />
              <path
                :d="index === 0 ? 'M2 15Q14 -3 26 15Q14 33 2 15ZM18 15a4 4 0 1 1-8 0 4 4 0 1 1 8 0' : 'M3 25V4M3 25H27M7 18l6-7 5 4 8-10M19 5h7v7'"
                stroke="#086afa" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none" />
            </svg>
            {{ title }}
          </h3>
          <dl>
            <div v-for="[name, description] in metrics" :key="name">
              <dt>{{ name }}</dt>
              <dd>{{ description }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </div>
  </section>

  <section id="geo-faq" class="geo-block section-light">
    <div class="container geo-columns geo-columns-reverse">
      <HomeHeading v-bind="headings[5]" />
      <div class="faq-list">
        <div v-for="([question, answer], i) in faqs" :key="question" class="faq-card"
          @pointerenter="hoverFaq($event, i)" @pointerleave="openFaq === i && hoverFaq($event, -1)">
          <button type="button" :aria-expanded="openFaq === i" :aria-controls="'geo-answer-' + i"
            @click="openFaq = openFaq === i ? -1 : i">
            {{ question }}
          </button>
          <div :id="'geo-answer-' + i" class="faq-answer" :aria-hidden="openFaq !== i">
            <div>
              <p>{{ answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <PageClosing id="geo-closing">
    <div class="channel-contact section-dark center">
      <div class="container">
        <HomeHeading v-bind="headings[6]" />
        <div class="choices">
          <RouterLink class="btn btn-primary" :to="audit">申请 GEO 诊断 ↗</RouterLink>
          <RouterLink class="btn btn-outline-light" :to="plan">咨询营销方案 ↗</RouterLink>
        </div>
      </div>
    </div>
  </PageClosing>
  <dialog ref="report" aria-label="品牌诊断报告示例">
    <button class="btn btn-outline" @click="report.close()">关闭报告 ×</button>
    <ReportExample :audit="audit" />
  </dialog>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { geoLinks } from "../../data/geoNavigation";
const featuresVisible = ref(false);
let heroObserver;
onMounted(() => {
  heroObserver = new IntersectionObserver(([entry]) => {
    featuresVisible.value = entry.intersectionRatio < 0.5;
  }, { threshold: 0.5 });
  heroObserver.observe(document.getElementById("geo-hero"));
});
onUnmounted(() => heroObserver?.disconnect());
import HomeHeading from "../Home/HomeHeading.vue";
import PageClosing from "../../layout/PageClosing.vue";
import ReportExample from "./ReportExample.vue";
import AdvantageCards from "./AdvantageCards.vue";
import { headings, advantages, workflow, dimensions, faqs } from "./content";

const audit = "/contact.html?topic=geo#book";
const plan = "/contact.html?topic=geo-plan#book";
const report = ref(null);
const ripple = ref(null);
function lightUp(event) {
  if (
    event.target.closest("a, button") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const wave = ripple.value;
  wave.style.left = event.clientX - bounds.left + "px";
  wave.style.top = event.clientY - bounds.top + "px";
  wave.getAnimations().forEach((animation) => animation.cancel());
  wave.animate(
    [
      { transform: "scale(.03)", opacity: 1 },
      { transform: "scale(1)", opacity: 0 },
    ],
    { duration: 950, easing: "ease-out" },
  );
}
const openFaq = ref(-1);
function hoverFaq(event, index) {
  if (event.pointerType === 'mouse') openFaq.value = index;
}
const activeStage = ref(0);
const stages = [
  ["市场洞察", workflow.slice(0, 2)],
  ["智能决策", workflow.slice(2, 4)],
  ["营销执行", workflow.slice(4, 7)],
  ["效果验证", workflow.slice(7)],
];
const dimensionIcons = [
  "M4 16s5-8 12-8 12 8 12 8-5 8-12 8-12-8-12-8ZM16 12.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7",
  "M6 26V15M13 26V8M20 26V18M27 26V11",
  "M13 16h6M15 9l-3 3a4 4 0 0 0 0 6l3 3M17 9l3 3a4 4 0 0 1 0 6l-3 3",
  "M6 25l9-9 4 4-9 9H6ZM19 12l3-3 4 4-3 3",
];
const impact = [
  [
    "品牌影响力",
    [
      ["品牌提及率", "AI 回答中提及品牌的比例"],
      ["品牌相关引用率", "AI 回答中引用品牌资料的比例"],
      ["品牌推荐表现", "品牌获推荐及被列为首选的次数"],
      ["信息准确率", "核查信息中与品牌事实相符的比例"],
    ],
  ],
  [
    "商业价值",
    [
      ["有效客户访问", "来自 AI 搜索的有效访问次数"],
      ["客户咨询", "通过表单、电话等渠道咨询的客户数"],
      ["有效销售线索", "经销售确认有明确需求的客户数"],
      ["销售商机", "由有效线索转化而来的商机数"],
    ],
  ],
];
const groups = [advantages, stages, dimensions];
const engines = [
  { name: "豆包", icon: "/AiPlatformIcon/DouBao.png" },
  { name: "DeepSeek", icon: "/AiPlatformIcon/Deepseek.png" },
  { name: "文心一言", icon: "/AiPlatformIcon/WenXINYiYan.png" },
  { name: "混元", icon: "/AiPlatformIcon/TengXunYuanBao.png" },
  { name: "通义千问", icon: "/AiPlatformIcon/TongYiQianWen.png" },
  { name: "ChatGPT", icon: "/AiPlatformIcon/ChatGPT.png" },
];
</script>

<style scoped>
.geo-sections {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  gap: clamp(8px, 4vw, 64px);
  background: white;
  box-shadow: 0 3px 12px #142c5814;
  font-size: clamp(12px, 3.4vw, 16px);
  line-height: 50px;
  white-space: nowrap;
}

.geo-sections a {
  color: #26364d;
}

.geo-sections a:hover,
.geo-sections .selected {
  color: #006be8;
  box-shadow: inset 0 -3px #0073f5;
}

.geo-sections span {
  color: #78859a;
  cursor: not-allowed;
}

@media (max-width: 1000px) {
  .geo-sections {
    top: 64px;
  }

  #why-geo {
    scroll-margin-top: 50px;
  }
}

.geo-wave {
  position: absolute;
  pointer-events: none;
  opacity: 0;
  width: 440px;
  height: 440px;
  margin: -220px;
  border-radius: 50%;
  border: 2px solid #a3efff;
  box-shadow:
    0 0 32px #278fff,
    inset 0 0 48px #379fff;
}

.channel-contact {
  position: relative;
  isolation: isolate;
}

.choices {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: clamp(20px, 3vh, 36px);
}

.geo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 24px;
}

/* 第四屏左侧与第二屏一致：独立白卡片网格 */
.diagnosis-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(12px, 1vw, 20px);
  text-align: left;
}

.diagnosis-cards article {
  padding: clamp(14px, 2.5vh, 28px) clamp(14px, 1.5vw, 30px);
  background: white;
  border: 1px solid #e7eef9;
  border-radius: 10px;
  box-shadow: 0 8px 30px #183e780a;
}

.diagnosis-cards h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding-bottom: clamp(10px, 1.6vh, 18px);
  border-bottom: 1px solid #e6edf6;
  color: #122b52;
  font-size: clamp(15px, 1.1vw, 19px);
  line-height: 1.4;
}

.diagnosis-cards svg {
  width: 32px;
  flex: none;
}

.diagnosis-cards p {
  margin: clamp(10px, 1.6vh, 18px) 0 0;
  font-size: 14px;
  line-height: 1.65;
  color: #506482;
}

@media (max-width: 640px) {
  .diagnosis-cards {
    grid-template-columns: 1fr;
  }
}

/* 六个平台图标沿圆环持续旋转：转到正前方清晰，两侧与后方模糊缩小 */
#engines {
  position: absolute;
  top: 50%;
  left: 69%;
  width: 200px;
  height: 200px;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.engine-orbit {
  position: absolute;
  inset: 0;
  animation: engine-orbit 20s linear infinite;
}

.engine-node {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 34px;
  height: 34px;
  margin: -17px 0 0 -17px;
  transform: rotate(var(--angle)) translateY(-80px) rotate(calc(-1 * var(--angle)));
}

.engine-face {
  display: block;
  animation: engine-depth 20s linear infinite;
  animation-delay: calc(-10s - var(--i) * 3.3333s);
}

#engines img {
  display: block;
  width: 34px;
  height: 34px;
  background: white;
  border-radius: 9px;
  padding: 4px;
  animation: engine-upright 20s linear infinite;
}

@keyframes engine-orbit {
  to {
    transform: rotate(360deg);
  }
}

@keyframes engine-upright {
  to {
    transform: rotate(-360deg);
  }
}

@keyframes engine-depth {
  0% {
    filter: blur(0);
    opacity: 1;
    transform: scale(1.15);
  }

  25% {
    filter: blur(1.4px);
    opacity: 0.85;
    transform: scale(1);
  }

  50% {
    filter: blur(3px);
    opacity: 0.45;
    transform: scale(0.78);
  }

  75% {
    filter: blur(1.4px);
    opacity: 0.85;
    transform: scale(1);
  }

  100% {
    filter: blur(0);
    opacity: 1;
    transform: scale(1.15);
  }
}

@media (max-width: 1000px) {
  #engines {
    position: static;
    width: 200px;
    height: 200px;
    margin: 24px auto 0;
    transform: none;
  }
}

.geo-columns {
  display: grid;
  grid-template-columns: 44% 51%;
  gap: 5%;
  align-items: center;
}

@media (width > 1000px) {
  .geo-columns-reverse {
    grid-template-columns: 51% 44%;
  }

  .geo-columns-reverse>.home-heading,
  .geo-columns-reverse>.advantages-intro {
    order: 1;
  }
}

.impact-cards {
  display: grid;
  gap: clamp(14px, 2vh, 22px);
  text-align: left;
}

.impact-cards article {
  padding: clamp(16px, 2.5vh, 28px) clamp(16px, 2vw, 34px);
  border: 1px solid #e7eef9;
  border-radius: 10px;
  background: white;
  box-shadow: 0 8px 30px #183e780a;
}

.impact-cards h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding-bottom: 12px;
  border-bottom: 1px solid #e6edf6;
  font-size: 19px;
  color: #122b52;
}

.impact-cards svg {
  width: 32px;
}

.impact-cards dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(12px, 2vh, 22px) 22px;
  margin: 16px 0 0;
}

.impact-cards dt {
  color: #19488c;
  font-size: 16px;
  font-weight: 600;
}

.impact-cards dd {
  margin: 4px 0 0;
  color: #506482;
  font-size: 14px;
  line-height: 1.55;
}

@media (max-width: 540px) {
  .impact-cards dl {
    grid-template-columns: 1fr;
  }
}

.workflow {
  display: grid;
  gap: 20px;
  min-width: 0;
}

.geo-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 34px;
}

.geo-options button,
#stage-steps {
  background: white;
  border: 1px solid #e7eef9;
  border-radius: 10px;
  box-shadow: 0 8px 30px #183e780a;
}

.geo-options button {
  position: relative;
  overflow: visible;
  padding: clamp(18px, 2.6vh, 30px) 6px;
  color: #122b52;
  font-size: clamp(16px, 1.15vw, 20px);
  font-weight: 600;
  cursor: pointer;
}

.geo-options button:nth-child(4) {
  grid-area: 2 / 1;
}

.geo-options button:hover {
  border-color: #80baff;
}

.geo-options button[aria-pressed="true"] {
  background: linear-gradient(120deg, #1045bb, #168ae9);
  border-color: transparent;
  color: white;
  box-shadow: 0 8px 20px #135ad82b;
}

.geo-options svg {
  position: absolute;
  width: 22px;
  height: 22px;
  color: #3889ef;
  pointer-events: none;
  top: 50%;
  left: calc(100% + 18px);
  transform: translate(-50%, -50%) rotate(var(--angle, 0deg));
}

.geo-options button:nth-child(2) svg {
  left: 50%;
  top: calc(100% + 18px);
  --angle: 90deg;
}

.geo-options button:nth-child(3) svg {
  left: -18px;
  --angle: 180deg;
}

.geo-options button:nth-child(4) svg {
  left: 50%;
  top: -18px;
  --angle: 270deg;
}

#stage-steps {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  padding: clamp(20px, 2vw, 34px) 0;
  text-align: left;
  min-height: 230px;
}

#stage-steps article {
  padding: 0 clamp(14px, 1.35vw, 26px);
}

#stage-steps article+article {
  border-left: 1px solid #e1eaf6;
}

#stage-steps span {
  font: 700 32px/1.1 Arial, sans-serif;
  color: #609bf0;
}

#stage-steps h3 {
  margin: 10px 0;
  color: #122b52;
  font-size: clamp(16px, 1.1vw, 19px);
}

#stage-steps p {
  font-size: 14px;
  line-height: 1.7;
}

@media (max-width: 640px) {
  #stage-steps {
    grid-auto-flow: row;
    padding: 0 18px;
    min-height: 0;
  }

  #stage-steps article {
    padding: 16px 0;
  }

  #stage-steps article+article {
    border-left: 0;
    border-top: 1px solid #e1eaf6;
  }

  #stage-steps span {
    float: left;
    margin-right: 10px;
    font-size: 22px;
  }

  #stage-steps h3 {
    margin: 0;
  }
}

.faq-list {
  display: grid;
  gap: clamp(12px, 2vh, 20px);
  align-content: start;
}

@media (min-width: 1001px) and (hover: hover) {
  .faq-list {
    min-height: calc(4 * clamp(64px, 8vh, 80px) + 3 * clamp(12px, 2vh, 20px) + 130px);
  }
}

.faq-card {
  --pad: clamp(16px, 1.6vw, 30px);
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 14px #1b487d1c;
  text-align: left;
}

.faq-card button {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px var(--pad);
  min-height: clamp(64px, 8vh, 80px);
  width: 100%;
  border: none;
  background: transparent;
  color: #142e54;
  text-align: left;
  font-size: clamp(16px, 1.1vw, 18px);
  line-height: 1.5;
  cursor: pointer;
}

.faq-card button::before,
.faq-card button::after {
  content: "";
  flex: none;
}

.faq-card button::before {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #0874ff;
}

.faq-card button::after {
  margin-left: auto;
  width: 10px;
  height: 10px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.faq-card button[aria-expanded="true"]::after {
  color: #0874ff;
  transform: rotate(225deg);
}

.faq-answer {
  display: grid;
  grid-template-rows: 0fr;
}

.faq-answer[aria-hidden="false"] {
  grid-template-rows: 1fr;
}

.faq-answer>div {
  overflow: hidden;
}

.faq-card .faq-answer p {
  margin: 0;
  padding: 0 var(--pad) 22px calc(var(--pad) + 22px);
  font-size: 14px;
}

@media (prefers-reduced-motion: no-preference) {
  .faq-answer {
    transition: grid-template-rows .24s ease;
  }

  .faq-card button::after {
    transition: transform .24s ease;
  }
}

.geo-block p {
  margin: 8px 0 0;
  line-height: 1.75;
  color: #506482;
}

.advantages-intro>.btn {
  margin-top: 24px;
}

dialog {
  margin: auto;
  width: min(94vw, 1240px);
  max-height: 90dvh;
  border: none;
  border-radius: 16px;
  padding: 18px;
  overscroll-behavior: contain;
}

dialog::backdrop {
  background: #001533aa;
}

dialog>button {
  position: sticky;
  top: 0;
  background: white;
  z-index: 2;
}

@media (max-width: 1000px) {
  .geo-columns {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .geo-options button {
    font-size: 14px;
  }
}
</style>
