<script setup>
import { Document, Link, DataAnalysis } from '@element-plus/icons-vue'
import { chapters, comparison, metrics, services, layers, industries, faq } from './content'
import PageContact from '../../layout/PageContact.vue'
import SiteFooter from '../../layout/SiteFooter.vue'

const audit = '/contact.html?topic=geo#book'
const cards = { monitor: layers, avi: metrics }
const aliases = { avi: 'engines', report: 'scenarios' }
// 三层示意图：图标与逐层落点
const layerIcons = [Document, Link, DataAnalysis]
const layerSteps = ['信源可信', '信源可回溯', '描述可对比']
const pad = index => String(index + 1).padStart(2, '0')
// 首屏底部：已覆盖的 AI 引擎
const engines = [
  { name: '豆包', icon: '/AiPlatformIcon/DouBao.png' },
  { name: 'DeepSeek', icon: '/AiPlatformIcon/Deepseek.png' },
  { name: '文心一言', icon: '/AiPlatformIcon/WenXINYiYan.png' },
  { name: '混元', icon: '/AiPlatformIcon/TengXunYuanBao.png' },
  { name: '通义千问', icon: '/AiPlatformIcon/TongYiQianWen.png' },
  { name: 'ChatGPT', icon: '/AiPlatformIcon/ChatGPT.png' },
]
</script>

<template>
  <section v-for="part in chapters" :id="part.id" :key="part.id" class="geo-page" :class="{
    'geo-hero': part.id === 'geo-hero',
    'section-dark': part.id === 'monitor',
    'section-light': ['search-shift', 'geo-flow', 'diagnosis'].includes(part.id)
  }">
    <span v-if="part.id === 'avi'" id="capabilities" class="alias" aria-hidden="true"></span>
    <span v-if="aliases[part.id]" :id="aliases[part.id]" class="alias" aria-hidden="true"></span>
    <div v-if="part.id === 'geo-hero'" class="hero-grid"></div>
    <div class="container">
      <template v-if="part.id === 'geo-hero'">
        <div class="pair split-layout">
          <div class="geo-hero-content">
            <div class="geo-kicker">{{ part.tag }}</div>
            <h1 class="geo-hero-title">{{ part.title }}</h1>
            <p class="geo-hero-sub">{{ part.desc }}</p>
            <div class="actions">
              <RouterLink class="btn btn-primary btn-lg cta-swap" :to="audit">
                <span class="cta-label">
                  <span class="cta-idle">申请 GEO 诊断 →</span>
                  <span class="cta-hover" aria-hidden="true">联系我们</span>
                </span>
              </RouterLink>
            </div>
          </div>
          <dl class="overview reveal">
            <div>
              <dt>品牌提及</dt>
              <dd>客户搜索同类产品时，AI 是否提到您的品牌？</dd>
            </div>
            <div>
              <dt>引用来源</dt>
              <dd>AI 介绍您的产品时，引用了哪些公开资料？</dd>
            </div>
            <div>
              <dt>信息准确性</dt>
              <dd>回答中的产品参数与服务范围是否符合实际？</dd>
            </div>
          </dl>
        </div>
        <div class="ai-engines reveal">
          <span class="ai-engines-label">覆盖主流 AI 引擎</span>
          <ul>
            <li v-for="engine in engines" :key="engine.name">
              <img :src="engine.icon" :alt="engine.name" loading="lazy" />{{ engine.name }}
            </li>
          </ul>
        </div>
      </template>
      <template v-else>
        <header v-if="part.id !== 'monitor'" class="sec-head">
          <div class="sec-tag">{{ part.tag }}</div>
          <h2 class="sec-title">{{ part.title }}</h2>
          <p class="sec-desc">{{ part.desc }}<template v-if="part.emphasis">{{ part.emphasis }}{{
            part.ending }}</template>
          </p>
        </header>

        <div v-if="part.id === 'monitor'" class="monitor">
          <div class="monitor-intro reveal">
            <div class="sec-tag monitor-tag">{{ part.tag }}</div>
            <h2 class="monitor-title">{{ part.title }}</h2>
            <p class="monitor-desc">{{ part.desc }}</p>
            <ol class="monitor-steps">
              <li v-for="([name], i) in layers" :key="name">
                <component :is="layerIcons[i]" />
                <span><strong>{{ name }}</strong><small>{{ layerSteps[i] }}</small></span>
              </li>
            </ol>
          </div>
          <ol class="monitor-cards">
            <li v-for="([name, en, desc, fields], i) in layers" :key="name" class="reveal">
              <article class="monitor-card">
                <div class="monitor-card-main">
                  <div class="monitor-card-top">
                    <span class="monitor-num">{{ pad(i) }}</span>
                    <small>{{ en }}</small>
                  </div>
                  <h3>
                    <span class="monitor-icon">
                      <component :is="layerIcons[i]" />
                    </span>{{ name }}
                  </h3>
                  <p>{{ desc }}</p>
                </div>
                <div class="monitor-tags">
                  <span v-for="field in fields.split('、')" :key="field">{{ field }}</span>
                </div>
              </article>
            </li>
          </ol>
        </div>

        <template v-else-if="part.id === 'search-shift'">
          <table class="comparison reveal" aria-label="SEO 与 GEO 五项对比">
            <thead>
              <tr>
                <th scope="col">比较维度</th>
                <th scope="col">SEO <span>搜索引擎优化</span></th>
                <th scope="col">GEO <span>生成式引擎优化</span></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="[dimension, seo, geo] in comparison" :key="dimension">
                <th scope="row">{{ dimension }}</th>
                <td>{{ seo }}</td>
                <td>{{ geo }}</td>
              </tr>
            </tbody>
          </table>
        </template>

        <template v-else-if="cards[part.id]">
          <p v-if="part.caption" class="metrics-caption reveal">{{ part.caption }}</p>
          <div class="dimensions">
            <article class="reveal" v-for="[name, en, description, fields] in cards[part.id]" :key="name">
              <small>{{ en }}</small>
              <h3>{{ name }}</h3>
              <p>{{ description }}</p>
              <div v-if="fields" class="fields">{{ fields }}</div>
            </article>
          </div>
        </template>

        <div v-else-if="part.id === 'geo-flow'" class="rows">
          <article class="reveal" v-for="[stage, en, action, output] in services" :key="en">
            <div><small>{{ en }}</small>
              <h3>{{ stage }}</h3>
            </div>
            <p>{{ action }}</p>
            <p class="output">{{ output }}</p>
          </article>
        </div>

        <div v-else-if="part.id === 'report'" class="rows">
          <article class="reveal" v-for="[name, focus, indicators] in industries" :key="name">
            <h3>{{ name }}</h3>
            <p>{{ focus }}</p>
            <p class="output">{{ indicators }}</p>
          </article>
        </div>

        <template v-else-if="part.id === 'diagnosis'">
          <div class="dimensions">
            <article class="reveal" v-for="[q, a] in faq" :key="q">
              <h3>{{ q }}</h3>
              <p>{{ a }}</p>
            </article>
          </div>
          <div class="actions reveal">
            <RouterLink class="btn btn-primary btn-lg cta-swap" :to="audit">
              <span class="cta-label">
                <span class="cta-idle">申请 GEO 诊断 →</span>
                <span class="cta-hover" aria-hidden="true">联系我们</span>
              </span>
            </RouterLink>
          </div>
        </template>
      </template>
    </div>
  </section>
  <section id="geo-closing" class="geo-page geo-closing">
    <PageContact eyebrow="GET IN TOUCH" class="geo-cta" title="从“被看见”，到“被信任”"
      desc="GEO 不是一次性优化，而是 7×24 监测、月度迭代、季度复盘的持续战略。立即预约免费 GEO 诊断，获取品牌 AVI 可见度指数与专属优化建议。" primary-text="免费 GEO 诊断"
      primary-to="/contact.html?topic=geo#book" secondary-text="查看全栈 GEO 智擎" secondary-to="/products.html#cloud1" />
    <SiteFooter />
  </section>
</template>

<style scoped>
.geo-page {
  min-height: 100svh;
  display: grid;
  align-content: center;
  font-size: var(--copy-size, 17px);
}

.alias {
  position: absolute;
  top: 0;
}

.geo-page:not(.geo-hero) {
  --screen-width: min(90%, 2200px);
}

.pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--column-gap);
  align-items: center;
}

.actions {
  margin-top: clamp(22px, 4vh, 44px);
}

.overview {
  margin: 0;
}

.overview div {
  padding: clamp(14px, 2.5vh, 32px) 0;
  border-bottom: 1px solid #ffffff38;
}

dt,
h3 {
  font-size: clamp(20px, 1.5vw, 30px);
  line-height: 1.4;
  font-weight: 600;
  margin: 0;
}

dd {
  color: #cee3ff;
  margin: 6px 0 0;
}

/* 首屏底部：覆盖的主流 AI 引擎 */
.ai-engines {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px clamp(16px, 2vw, 30px);
  margin-top: clamp(24px, 4vh, 44px);
  padding-top: clamp(16px, 2.4vh, 26px);
  border-top: 1px solid #ffffff1f;
}

.ai-engines-label {
  color: #9fc0e8;
  font-size: 14px;
  white-space: nowrap;
}

.ai-engines ul {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ai-engines li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border: 1px solid #ffffff26;
  border-radius: 999px;
  background: #ffffff0d;
  color: #dbe8f8;
  font-size: 14px;
  line-height: 1.4;
  transition: border-color .2s ease, background .2s ease;
}

.ai-engines li:hover {
  border-color: #4f8cff80;
  background: #4f8cff1f;
}

.ai-engines img {
  width: 18px;
  height: 18px;
  object-fit: contain;
  border-radius: 4px;
}

small {
  display: block;
  color: #2258ac;
  font: 600 clamp(13px, 1vw, 17px)/1.4 Arial, sans-serif;
  letter-spacing: .08em;
  margin-bottom: 8px;
}

.section-dark :is(.sec-tag, small) {
  color: #82ddff;
}

.dimensions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.8vh var(--column-gap);
}

.dimensions article {
  padding-block: clamp(16px, 2.6vh, 36px);
  border-top: 2px solid #5897f4;
}

.dimensions p {
  margin: 12px 0 0;
}

.section-dark .dimensions p {
  color: #d7e6fa;
}

.fields {
  margin-top: 22px;
  color: #8ddfff;
}

.metrics-caption {
  margin: 0 0 14px;
  font-size: clamp(16px, 1vw, 18px);
  font-weight: 600;
}

#avi .sec-head {
  margin-bottom: 2.5vh;
}

#avi .dimensions article {
  padding-block: clamp(12px, 2vh, 28px);
}

/* 三层监测架构：左说明 + 右三层卡片 */
#monitor {
  position: relative;
  overflow: hidden;
  --screen-width: min(86%, 1240px);
  /* 蓝到黑的斜向渐变：左侧偏蓝，右侧压暗，让卡片发光更突出 */
  background:
    radial-gradient(52% 48% at 86% 26%, #10397f4d, transparent 72%),
    radial-gradient(58% 52% at 4% 76%, #0d2f6b3d, transparent 72%),
    linear-gradient(115deg, #0a1a37 0%, #050c1c 46%, #000206 100%);
}

/* 背景网格 */
#monitor::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(#9fc6ff0f 1px, transparent 1px),
    linear-gradient(90deg, #9fc6ff0f 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(72% 72% at 52% 46%, #000 12%, transparent 78%);
  pointer-events: none;
}

/* 背景斜向极光光带，缓慢漂移 */
#monitor::after {
  content: '';
  position: absolute;
  inset: -12% -8%;
  background:
    linear-gradient(104deg, transparent 12%, #2f7bff3d 24%, transparent 37%),
    linear-gradient(104deg, transparent 34%, #4f8cff2e 45%, transparent 57%),
    linear-gradient(112deg, transparent 58%, #2f6fd626 69%, transparent 81%);
  filter: blur(26px);
  pointer-events: none;
  animation: monitor-aurora 18s ease-in-out infinite alternate;
}

@keyframes monitor-aurora {
  from {
    translate: -1% 1%;
  }

  to {
    translate: 1% -1%;
  }
}

#monitor>.container {
  position: relative;
  z-index: 1;
}

.monitor {
  display: grid;
  grid-template-columns: minmax(0, .78fr) minmax(0, .92fr);
  gap: clamp(56px, 7vw, 132px);
  align-items: center;
}

.monitor-tag {
  color: #6ed0ff;
}

.monitor-title {
  margin: 14px 0 16px;
  font-size: clamp(28px, 2.6vw, 42px);
  line-height: 1.3;
}

.monitor-desc {
  max-width: 27em;
  margin: 0;
  color: #a9c2e3;
}

.monitor-steps {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: clamp(20px, 3vh, 34px) 0 0;
  padding: clamp(14px, 2vh, 22px) 0 0;
  border-top: 1px solid #ffffff1f;
  box-shadow: 0 -1px 14px #2f6fd629;
  list-style: none;
}

.monitor-steps li {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #6fa8f0;
  font-size: 18px;
}

.monitor-steps li>svg {
  filter: drop-shadow(0 0 7px #4f8cff99);
}

.monitor-steps li:not(:last-child)::after {
  content: '→';
  margin-left: 2px;
  color: #3d6da8;
  font-size: 14px;
}

.monitor-steps strong {
  display: block;
  color: #e4eeff;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

#monitor .monitor-steps small {
  display: block;
  margin: 0;
  color: #7d97bd;
  font-size: 12px;
  letter-spacing: 0;
  line-height: 1.4;
}

.monitor-cards {
  position: relative;
  display: grid;
  --monitor-gap: clamp(20px, 2.8vh, 34px);
  gap: var(--monitor-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* 左侧竖向主干，串联三层 */
.monitor-cards::before {
  content: '';
  position: absolute;
  left: -44px;
  top: 6%;
  bottom: 6%;
  width: 1px;
  background: linear-gradient(180deg, transparent, #6fa8ffe6 14%, #6fa8ffe6 86%, transparent);
  box-shadow: 0 0 12px #4f8cffb3;
  pointer-events: none;
}

.monitor-cards li {
  position: relative;
}

/* 每层卡片外圈的蓝色光晕，缓慢呼吸 */
.monitor-cards li::before {
  content: '';
  position: absolute;
  inset: 4% -1%;
  border-radius: 24px;
  background: radial-gradient(58% 68% at 50% 50%, #3d8dff73, transparent 72%);
  filter: blur(20px);
  pointer-events: none;
  animation: monitor-halo 7s ease-in-out infinite;
}

@keyframes monitor-halo {
  50% {
    opacity: .38;
  }
}

/* 层与层之间的下行箭头，落在两层之间的间隙正中 */
.monitor-cards li:not(:last-child)::after {
  content: '↓';
  position: absolute;
  top: calc(100% + var(--monitor-gap)/2);
  left: 50%;
  translate: -50% -50%;
  color: #eaf4ff;
  font-size: 22px;
  line-height: 1;
  text-shadow:
    0 0 6px #cfe6ff,
    0 0 14px #6fa8ff,
    0 0 26px #2f7bff;
}

.monitor-card {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
  gap: clamp(14px, 1.6vw, 26px);
  align-items: center;
  padding: clamp(16px, 2.3vh, 28px) clamp(18px, 1.9vw, 32px);
  /* 左侧留出图标位，图标挂在标题行左侧 */
  padding-left: calc(clamp(18px, 1.9vw, 32px) + clamp(36px, 2.8vw, 46px) + 14px);
  border: 1px solid transparent;
  border-radius: 14px;
  background:
    linear-gradient(100deg, #0c1f3f 0%, #11315e 55%, #14396b 100%) padding-box,
    linear-gradient(135deg, #a8ccff 0%, #2a5fa8 34%, #16386b 64%, #74aeff 100%) border-box;
  box-shadow:
    0 0 26px #2f7bff59,
    0 0 62px #1f4fb83d,
    0 0 1px #a8caff80,
    0 14px 34px #04122b80,
    inset 0 1px 0 #b3d2ff45,
    inset 0 0 28px #1b4f9e33;
}

/* 卡片顶边的发光扫线 */
.monitor-card::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 10%;
  right: 10%;
  height: 1px;
  background: linear-gradient(90deg, transparent, #a8ccff, transparent);
  box-shadow: 0 0 14px #6fa8ff;
  pointer-events: none;
}

/* 卡片左侧接入竖向主干的横向连线 */
.monitor-card::after {
  content: '';
  position: absolute;
  top: 50%;
  right: 100%;
  width: 30px;
  height: 1px;
  background: linear-gradient(90deg, #6fa8ff00, #a8ccff);
  box-shadow: 0 0 10px #4f8cffcc;
  pointer-events: none;
}

.monitor-card-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.monitor-num {
  color: #8fb8ff;
  font: 700 clamp(20px, 1.6vw, 26px)/1 ui-monospace, Menlo, monospace;
  text-shadow: 0 0 14px #4f8dffb3;
}

#monitor .monitor-card-top small {
  margin: 0;
  color: #6ea8ff;
  font-size: 12px;
  letter-spacing: .1em;
}

.monitor-card h3 {
  position: relative;
  margin: 10px 0 8px;
  font-size: clamp(18px, 1.35vw, 23px);
}

.monitor-card p {
  margin: 0;
  color: #a6bfe0;
  font-size: 14px;
  line-height: 1.6;
}

.monitor-icon {
  position: absolute;
  right: 100%;
  top: 50%;
  translate: 0 -50%;
  margin-right: 14px;
  display: grid;
  place-items: center;
  width: clamp(36px, 2.8vw, 46px);
  aspect-ratio: 1;
  border: 1px solid transparent;
  border-radius: 10px;
  background:
    linear-gradient(#0a1e3c, #0a1e3c) padding-box,
    linear-gradient(150deg, #a6ccff, #2a5fa8 55%, #5b9bff) border-box;
  color: #a9c6ff;
  font-size: clamp(16px, 1.25vw, 20px);
  box-shadow: 0 0 20px #2f74de59, inset 0 0 16px #2f74de3d;
}

.monitor-tags {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  padding-left: clamp(12px, 1.4vw, 20px);
  border-left: 1px solid #3a72bd;
  box-shadow: -1px 0 10px #2f6fd63d;
}

.monitor-tags span {
  padding: 8px 4px;
  border: 1px solid #33689f;
  border-radius: 6px;
  background: #0d2342;
  color: #c8dcf7;
  font-size: 12.5px;
  text-align: center;
  white-space: nowrap;
  box-shadow: inset 0 0 12px #2f6fd626;
}

.rows article {
  display: grid;
  grid-template-columns: 1fr 2fr 1.35fr;
  align-items: center;
  gap: var(--column-gap);
  border-top: 1px solid #ccd9ec;
  padding-block: clamp(14px, 2.6vh, 34px);
}

.rows p {
  margin: 0;
}

.output {
  color: #195bc4;
}

.cta-label {
  display: inline-grid;
  place-items: center;
}

.cta-label>span {
  grid-area: 1 / 1;
  transition: opacity .18s ease, transform .18s ease;
}

.cta-hover {
  opacity: 0;
  transform: translateY(4px);
}

.cta-swap:is(:hover, :focus-visible) .cta-idle {
  opacity: 0;
  transform: translateY(-4px);
}

.cta-swap:is(:hover, :focus-visible) .cta-hover {
  opacity: 1;
  transform: none;
}

.geo-page.geo-closing {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-content: normal;
  min-height: 100svh;
  min-height: 100dvh;
  padding: 0;
}

.geo-closing .geo-cta {
  flex: 1 0 auto;
  display: grid;
  align-content: center;
  padding: calc(var(--header-height) + clamp(22px, 4dvh, 52px)) 0 clamp(26px, 4.5dvh, 56px);
}

.geo-closing :deep(.footer) {
  padding-block: clamp(22px, 3.2dvh, 44px);
}

.geo-closing :deep(.footer-bottom) {
  margin-top: clamp(16px, 2.2dvh, 28px);
  padding-top: clamp(12px, 1.6dvh, 18px);
}

@media (min-width: 1001px) {
  #report {
    --screen-width: min(94%, 2200px);
  }
}

@media(max-width:900px) {

  .pair,
  .dimensions,
  .rows article,
  .monitor,
  .monitor-card {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }

  .monitor {
    gap: 28px;
  }

  .monitor-cards::before,
  .monitor-card::after {
    display: none;
  }

  .geo-page {
    padding-block: calc(var(--header-height) + 24px) 40px;
  }
}

.comparison {
  width: 100%;
  table-layout: fixed;
  border-spacing: 0;
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 38px #14386a0c;
  text-align: left
}

.comparison :is(th, td) {
  padding: clamp(14px, 2.2vh, 32px) clamp(18px, 2vw, 42px);
  line-height: 1.5
}

.comparison th:first-child {
  width: 19%
}

.comparison thead th {
  color: #fff;
  font-size: 1.12em;
  font-weight: 700
}

/* 比较维度列：行标签，用浅底深字与右侧两组数据拉开层级 */
.comparison thead th:first-child {
  background: #e8eef7;
  color: #122f56;
  font-weight: 600
}

/* SEO 列：深海军蓝 */
.comparison thead th:nth-child(2) {
  background: #122f56
}

/* GEO 列：品牌亮蓝 */
.comparison thead th:last-child {
  background: #165dda
}

/* 表头栏间细分隔线，强化三栏边界 */
.comparison thead th+th {
  border-left: 1px solid #ffffff2e
}

.comparison tbody td:last-child {
  background: #eaf3ff;
  color: #103e80
}

.comparison tbody tr+tr>* {
  border-top: 1px solid #d9e5f3
}

@media (min-width: 901px) and (max-height: 800px) {
  #report .rows article {
    padding-block: 12px;
  }
}

@media(max-width:700px) {
  .comparison :is(th, td) {
    padding: 12px 7px;
    font-size: 14px;
    overflow-wrap: anywhere
  }

  .comparison th:first-child {
    width: 22%
  }

  .comparison thead span {
    display: block;
    font-size: 12px
  }

  .monitor-steps {
    display: none;
  }

  .monitor-tags {
    padding-left: 10px;
  }

  .monitor-tags span {
    font-size: 12px;
  }
}
</style>
