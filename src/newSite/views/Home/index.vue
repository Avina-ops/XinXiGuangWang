<template>
  <section id="hero" class="brand-hero section-dark" data-enter-instant>
    <div class="container hero-layout">
      <HomeHeading label="AGENTIC MARKETING" title="让世界看见你|让增长可衡量" hero
        intro="新熙科技是一家 AI 驱动的营销科技公司。我们以 AI 智能体打通企业经营全链路，面向通信运营商、制造业等出海企业与政企机构，提供渠道拓客、品牌管理、出海推广、质量溯源等合规可控、效果可归因的智能增长服务。从市场洞察、内容生产到客户触达与商机成交，我们把行业知识、业务流程与智能体工程能力沉淀为可复用的能力资产，让 AI 不只是一套工具，而是长进业务流程的增长引擎。" />
      <div class="banner-actions">
        <RouterLink class="btn btn-primary" to="/contact.html?topic=geo#book">
          申请 GEO 诊断 ↗
        </RouterLink>
      </div>
    </div>
  </section>

  <section id="challenges" class="section-light">
    <div class="container center">
      <HomeHeading label="GROWTH CHALLENGES" title="时代在变|增长的方式也在改变"
        intro="人工智能正在改变人们获取信息、认识品牌与做出选择的方式，也在重新定义企业连接市场与客户的路径。" />
      <h3 class="guide">增长的挑战，始于这些关键命题</h3>
      <div class="cards four">
        <article v-for="[name, question, image] in challenges" :key="name" class="scene">
          <img :src="'/website/' + image" alt="" loading="lazy" />
          <h4>{{ name }}</h4>
          <p>{{ question }}</p>
        </article>
      </div>
    </div>
  </section>

  <section id="products">
    <div class="container center">
      <HomeHeading label="AI GROWTH PLATFORM" title="一个 AI 增长平台|连接企业经营全链路"
        intro="从市场洞察到内容生产，从客户触达到商机成交，我们以 AI 智能体为驱动，打通企业增长的每一个关键环节，让 AI 成为增长的内生引擎。" />
      <h3 class="guide">三大核心业务体系</h3>
      <div class="cards">
        <button v-for="([name, value, image], i) in clouds" :key="name" class="scene" :aria-pressed="activeCloud === i"
          @click="activeCloud = i" @mouseenter="activeCloud = i">
          <img :src="'/website/' + image" alt="" loading="lazy" />
          <strong>{{ name }}</strong>
          <span>{{ value }}</span>
        </button>
      </div>
      <RouterLink class="btn btn-primary" to="/products.html">
        探索产品体系 ↗
      </RouterLink>
    </div>
  </section>

  <section id="geo" class="section-dark">
    <div class="container split">
      <div>
        <HomeHeading label="XINXI GEO" title="让品牌价值|在 AI 时代被世界看见"
          intro="新熙 GEO 融合 AI 搜索洞察、企业知识与智能营销，从品牌认知到内容传播，从客户信任到商业转化，让品牌影响力成为企业增长的力量。" />
        <RouterLink class="btn btn-primary" to="/geo.html">
          探索新熙 GEO ↗
        </RouterLink>
      </div>
    </div>
    <div class="geo-wordmark" aria-hidden="true">新熙 <span>GEO</span></div>
  </section>

  <section id="solutions" class="section-light">
    <div class="container center">
      <HomeHeading label="INDUSTRY SOLUTIONS" title="让智能技术|真正走进产业与经营"
        intro="面向全球与本土市场，我们将人工智能与行业知识、业务流程相结合，让技术创新在不同产业中创造切实的商业价值。" />
      <h3 class="guide">重点行业解决方案</h3>
      <div class="cards">
        <RouterLink v-for="[name, value, image, id] in industries" :key="id" class="scene"
          :to="'/solutions.html#' + id">
          <img :src="'/website/' + image" alt="" loading="lazy" />
          <strong>{{ name }}</strong>
          <span>{{ value }}</span>
          <span>查看行业详情 ↗</span>
        </RouterLink>
      </div>
      <RouterLink class="btn btn-primary" to="/solutions.html">
        探索更多行业解决方案 ↗
      </RouterLink>
    </div>
  </section>

  <section id="technology" class="section-dark">
    <svg class="tech-network" viewBox="0 0 640 440" aria-hidden="true">
      <defs>
        <radialGradient id="tech-node-glow">
          <stop offset="0" stop-color="#e6f4ff" stop-opacity=".9" />
          <stop offset=".38" stop-color="#8fc2ff" stop-opacity=".32" />
          <stop offset="1" stop-color="#5f9dff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#b7d5ff" stroke-opacity=".2">
        <path
          d="M96 236 38 152M96 236 152 132M96 236 214 64M96 236 268 176M96 236 198 302M96 236 122 358M96 236 300 268M38 152 28 64M152 132 214 64M118 38 214 64M214 64 330 96M330 96 392 46M392 46 470 116M470 116 596 74M268 176 420 212M420 212 540 190M420 212 438 300M438 300 596 286M300 268 420 212M300 268 352 348M352 348 500 382M500 382 596 286M198 302 250 392M250 392 352 348M122 358 250 392" />
      </g>
      <g class="tech-node-halo" fill="url(#tech-node-glow)">
        <circle cx="96" cy="236" r="16" />
        <circle cx="28" cy="64" r="9" />
        <circle cx="118" cy="38" r="8" />
        <circle cx="214" cy="64" r="10" />
        <circle cx="330" cy="96" r="10" />
        <circle cx="392" cy="46" r="9" />
        <circle cx="470" cy="116" r="9" />
        <circle cx="596" cy="74" r="8" />
        <circle cx="38" cy="152" r="11" />
        <circle cx="152" cy="132" r="12" />
        <circle cx="268" cy="176" r="11" />
        <circle cx="420" cy="212" r="10" />
        <circle cx="540" cy="190" r="8" />
        <circle cx="198" cy="302" r="11" />
        <circle cx="300" cy="268" r="10" />
        <circle cx="438" cy="300" r="9" />
        <circle cx="596" cy="286" r="8" />
        <circle cx="122" cy="358" r="12" />
        <circle cx="250" cy="392" r="9" />
        <circle cx="352" cy="348" r="10" />
        <circle cx="500" cy="382" r="9" />
      </g>
      <g fill="#e9f5ff">
        <circle cx="96" cy="236" r="3" />
        <circle cx="28" cy="64" r="1.6" />
        <circle cx="118" cy="38" r="1.4" />
        <circle cx="214" cy="64" r="1.8" />
        <circle cx="330" cy="96" r="1.8" />
        <circle cx="392" cy="46" r="1.6" />
        <circle cx="470" cy="116" r="1.6" />
        <circle cx="596" cy="74" r="1.4" />
        <circle cx="38" cy="152" r="2" />
        <circle cx="152" cy="132" r="2.2" />
        <circle cx="268" cy="176" r="2" />
        <circle cx="420" cy="212" r="1.8" />
        <circle cx="540" cy="190" r="1.4" />
        <circle cx="198" cy="302" r="2" />
        <circle cx="300" cy="268" r="1.8" />
        <circle cx="438" cy="300" r="1.6" />
        <circle cx="596" cy="286" r="1.4" />
        <circle cx="122" cy="358" r="2.2" />
        <circle cx="250" cy="392" r="1.6" />
        <circle cx="352" cy="348" r="1.8" />
        <circle cx="500" cy="382" r="1.6" />
      </g>
    </svg>
    <div class="container split">
      <div>
        <HomeHeading label="TECHNOLOGY INNOVATION" title="AI 不止于生成|更要走进企业的业务流程"
          intro="以 Agentic OS 为技术底座，连接多元 AI 能力与企业知识、数据和业务系统，让人工智能从单一工具走向跨部门、跨场景的业务协作。" />
        <RouterLink class="btn btn-primary" to="/technology.html">
          探索技术创新 ↗
        </RouterLink>
      </div>
      <WorkflowDiagram />
    </div>
  </section>

  <section id="partners">
    <div class="container center">
      <HomeHeading label="CLIENTS &amp; PARTNERS" title="每一份信任|都是共同成长的力量" />
      <h3 class="guide">客户与合作伙伴</h3>
      <div class="cards four">
        <strong v-for="name in partners" :key="name" class="partner">
          {{ name }}
        </strong>
      </div>
    </div>
  </section>

  <PageClosing>
    <div class="channel-contact section-dark center">
      <div class="container">
        <HomeHeading label="GET IN TOUCH" title="下一次增长|从连接开始" intro="与我们一起，探索 AI 如何真正走进你的业务。" />
        <div class="choices">
          <RouterLink class="btn btn-primary" to="/contact.html?intent=demo#book">
            预约演示 ↗
          </RouterLink>
          <RouterLink class="btn btn-outline-light" to="/contact.html?topic=solutions#book">
            咨询解决方案 ↗
          </RouterLink>
        </div>
      </div>
    </div>
  </PageClosing>
</template>

<script setup>
import { ref } from "vue";
import PageClosing from "../../layout/PageClosing.vue";
import WorkflowDiagram from "./WorkflowDiagram.vue";
import HomeHeading from "./HomeHeading.vue";

const challenges = [
  ["品牌认知", "如何让品牌被更多客户发现与信任？", "geo-skyline-small.webp"],
  ["内容营销", "如何将企业知识转化为有价值的品牌内容？", "team-content.webp"],
  ["客户增长", "如何将品牌影响力转化为真实的商业机会？", "team-sales.webp"],
  ["经营决策", "如何衡量投入与业务增长之间的关系？", "business.webp"],
];
const clouds = [
  ["全域获客云", "洞察市场需求，连接全球客户", "acquisition.webp"],
  ["可信内容工场", "沉淀企业知识，传递品牌价值", "content.webp"],
  ["数智经营云", "连接客户与数据，衡量增长价值", "business.webp"],
];
const industries = [
  ["制造业全球出海", "让中国制造，连接全球市场", "industry.webp", "global"],
  ["通信运营商", "让智能算力，创造商业价值", "network-bg.svg", "operator"],
  [
    "政企可信传播",
    "让每一次信息发布，都有可靠依据",
    "geo-skyline-small.webp",
    "public",
  ],
];
const partners = ["中国电信", "中国联通", "文鼎数字科技", "金熙文化传媒"];
const activeCloud = ref(0);
</script>

<style scoped>
#technology {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 74% 48%, #102d60, transparent 55%), #060e21;
}

#technology .split>div {
  position: relative;
  z-index: 1;
}

/* 第六屏左下角：网络星图，呼应“连接与数据”的视觉语言 */
#technology .tech-network {
  position: absolute;
  left: -1%;
  bottom: 3%;
  width: min(50vw, 700px);
  height: auto;
  opacity: 0.72;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(ellipse at 30% 62%,
      #000 36%,
      transparent 84%);
  mask-image: radial-gradient(ellipse at 30% 62%, #000 36%, transparent 84%);
}

#technology .tech-node-halo circle {
  animation: tech-node-pulse 5.6s ease-in-out infinite;
}

#technology .tech-node-halo circle:nth-child(2n) {
  animation-duration: 7.2s;
  animation-delay: -1.8s;
}

#technology .tech-node-halo circle:nth-child(3n) {
  animation-duration: 6.4s;
  animation-delay: -3.2s;
}

@keyframes tech-node-pulse {
  50% {
    opacity: 0.4;
  }
}

@media (max-width: 1000px) {
  #technology .tech-network {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  #technology .tech-node-halo circle {
    animation: none;
  }
}

#hero {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  isolation: isolate;
  overflow: hidden;
  background: #062657;
}

#hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  transform-origin: 78% 43%;
  background:
    linear-gradient(90deg, #06265799 5%, #06265755 50%, transparent 75%),
    var(--hero-image) center / 100% 100% no-repeat;
}

@media (prefers-reduced-motion: no-preference) {
  #hero::before {
    animation: hero-pullback var(--hero-duration, 4.6s) cubic-bezier(.35, 0, .55, 1),
      hero-focus 3s ease-out;
  }

  #hero :deep(.sec-tag) {
    animation: hero-fade .7s .5s backwards;
  }

  #hero :deep(h1) {
    animation: hero-rise .9s .7s ease-out backwards;
  }

  #hero :deep(.heading-rule) {
    animation: hero-line .7s 1s ease-out backwards;
  }

  #hero :deep(.sec-desc) {
    animation: hero-rise .8s 1.2s ease-out backwards;
  }

  #hero .banner-actions .btn {
    animation: hero-fade .8s 1.5s backwards;
  }

  #hero .banner-actions .btn:focus {
    opacity: 1 !important;
  }
}

@keyframes hero-pullback {
  from {
    transform: scale(var(--hero-zoom, 1.8));
  }

  to {
    transform: scale(1);
  }
}

@keyframes hero-focus {
  from {
    filter: blur(var(--hero-blur, 14px)) brightness(.8);
  }

  /* 2.5 秒时亮度恢复，最后 0.5 秒完成对焦 */
  83.333333% {
    filter: blur(1px) brightness(1);
  }

  to {
    filter: none;
  }
}

@keyframes hero-fade {
  from {
    opacity: 0;
  }
}

@keyframes hero-rise {
  from {
    opacity: 0;
    translate: 0 12px;
  }
}

@keyframes hero-line {
  from {
    opacity: 0;
    scale: 0 1;
  }
}

@media (min-width: 1001px) {
  #hero {
    /* 导航悬浮在背景图之上，不再额外预留导航高度，文案才能相对整屏垂直居中 */
    padding-block: 0;
  }
}

.hero-layout {
  display: block;
  padding-block: 40px;
}

@media (max-width: 1000px) {
  #hero::before {
    --hero-zoom: 1.12;
    --hero-duration: 2.5s;
    --hero-blur: 6px;
    transform-origin: center;
  }

  #hero .hero-layout .banner-actions {
    display: contents;
  }

  #hero .hero-layout .banner-actions .btn {
    width: fit-content;
    height: auto;
    min-height: 0;
    margin-top: clamp(20px, 3vh, 36px);
    padding: 9px 18px;
    border-radius: 6px;
    font:
      bold 16px/1.7 "Microsoft YaHei",
      sans-serif;
    background: var(--grad-blue);
  }
}

.btn {
  width: fit-content;
  justify-content: center;
}

.btn,
.cards,
.choices,
.guide {
  margin-top: clamp(20px, 3vh, 36px);
}

.cards,
.split {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.four {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.split {
  grid-template-columns: 1.1fr 1fr;
  align-items: center;
  gap: 5%;
}

.guide,
.choices {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

#site-content.screens h3.guide {
  width: 100%;
  margin-bottom: 0;
  font-size: clamp(15px, 1.2vw, 18px);
  font-weight: 600;
}

.guide+.cards,
.guide+.choices {
  margin-top: 18px;
}

.guide::before,
.guide::after {
  content: "";
  width: 8%;
  height: 1px;
  background: #abc3de;
}

.scene {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  gap: 10px;
  padding: clamp(16px, 2vw, 30px);
  min-height: clamp(220px, 34vh, 380px);
  background: #092146;
  color: white;
  text-align: left;
  font: inherit;
  border: none;
  border-radius: 12px;
}

.scene img,
.scene::after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
  opacity: 0.65;
  transition: 0.35s ease;
}

.scene::after {
  content: "";
  z-index: -1;
  opacity: 1;
  background: linear-gradient(transparent, #03142ee8 90%);
}

.scene:is(:hover, :focus-visible, [aria-pressed="true"]) img {
  transform: scale(1.05);
  opacity: 1;
}

.scene h4,
.scene strong,
.partner {
  font-size: clamp(18px, 1.6vw, 24px);
}

.scene p {
  margin: 0;
  line-height: 1.65;
  color: white;
}

button {
  cursor: pointer;
}

button.scene[aria-pressed="true"] {
  box-shadow: 0 0 0 3px #2484ef;
}

@media (hover: hover) and (min-width: 901px) {
  button.scene[aria-pressed="false"] span {
    display: none;
  }
}

#geo {
  background: url("/website/geo-field.svg") center / 100% 100% no-repeat #101c34;
  --text-dim: #e1e9f7;
}

.geo-wordmark {
  position: absolute;
  opacity: 0.7;
  left: 71.5%;
  top: 34%;
  transform: translate(-50%, -50%);
  white-space: nowrap;
  font-size: clamp(42px, 3.8vw, 76px);
  font-weight: 700;
  line-height: 1.35;
  color: #f1f7ff;
  filter: drop-shadow(0 4px 16px #619aff55);
  pointer-events: none;
}

.geo-wordmark span {
  display: inline-block;
  font:
    italic 800 1.25em/1.2 Arial,
    sans-serif;
  padding-right: 0.1em;
  letter-spacing: -0.045em;
  background: linear-gradient(110deg, #a3d8ff 35%, white 48%, #99ceff 60%) 100% 0 / 300% 100%;
  background-clip: text;
  color: transparent;
}

@media (prefers-reduced-motion: no-preference) {
  .geo-wordmark span {
    animation: geo-shine 6s ease-in-out infinite;
  }
}

@keyframes geo-shine {

  0%,
  25% {
    background-position: 100% 0;
  }

  65%,
  100% {
    background-position: 0 0;
  }
}

@media (max-width: 900px) {
  .geo-wordmark {
    display: none;
  }

  #geo {
    background-size: auto 100%;
    background-position: 68% center;
    padding-bottom: max(180px, 35vh);
  }
}

.choices {
  flex-wrap: wrap;
}

.choices .btn {
  margin: 0;
}

.partner {
  padding: 36px 4px;
  background: #f4f8ff;
  color: #193e78;
}

.channel-contact {
  position: relative;
  isolation: isolate;
}

@media (max-width: 900px) {
  .four {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .split {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .cards:not(.four) {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  #challenges .cards {
    grid-template-columns: 1fr;
  }

  .partner {
    font-size: 16px;
  }
}
</style>
