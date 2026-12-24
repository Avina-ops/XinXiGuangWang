<script setup>
import { defineAsyncComponent, ref, nextTick, onUnmounted } from 'vue'
const ReportExample = defineAsyncComponent(() => import('./ReportExample.vue'))
const expanded = ref(false)
const preview = ref(null)
const trigger = ref(null)

let observer
onUnmounted(() => observer?.disconnect())

async function showExample(event) {
  trigger.value = event.currentTarget
  observer?.disconnect()
  expanded.value = true
  await nextTick()
  preview.value.focus({ preventScroll: true })
  preview.value.scrollIntoView({ block: 'start', behavior: 'instant' })
  // 整屏贴边时仍可能算作相交，用可见面积判断是否已离开。
  observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio === 0) {
      observer.disconnect()
      expanded.value = false
    }
  }, { threshold: 0.0001 })
  observer.observe(preview.value)
}

async function exitExample() {
  observer?.disconnect()
  expanded.value = false
  await nextTick()
  trigger.value.closest('section').scrollIntoView({ block: 'start', behavior: 'instant' })
  trigger.value.focus({ preventScroll: true })
}
import { Document, Link, DataAnalysis, View, List, Monitor, Histogram, Connection, TrendCharts } from '@element-plus/icons-vue'
import { chapters, comparison, metrics, services, layers, industries } from './content'
import CustomerPractice from './CustomerPractice.vue'
import PageContact from '../../layout/PageContact.vue'
import SiteFooter from '../../layout/SiteFooter.vue'

const audit = '/contact.html?topic=geo#book'
const benefits = [
  [View, '全球多平台监测', '不同市场的客户能否找到品牌？', '围绕同一类采购需求，对比不同市场、语种与平台的回答，找出多语言产品资料的缺口。'],
  [List, '企业品牌知识优化', 'AI 介绍的产品信息是否准确？', '以审核通过的产品资料为依据，核对各渠道的参数与服务说明，保留出处和修订记录。'],
  [Link, '引用来源与内容分析', '哪些资料影响了品牌呈现？', '沿公开引用链接核对原文，对比竞品资料，定位过期信息和缺失的选型依据。'],
  [DataAnalysis, '营销效果关联分析', '品牌曝光能否带来有效询盘？', '对来源可追踪的访问，结合询盘、报价与跟进记录，比较各渠道带来的有效商机。']
]
const cards = { monitor: layers, avi: metrics }
const aliases = { avi: 'engines', report: 'scenarios' }
// 三层示意图：图标与逐层落点
const layerIcons = [Document, Link, DataAnalysis]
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
    'section-light': part.id === 'search-shift'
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
            <div class="heading-rule" aria-hidden="true"></div>
            <p class="geo-hero-sub">{{ part.desc }}</p>
            <div class="actions">
              <RouterLink class="btn btn-primary btn-lg" :to="audit">申请免费 GEO 诊断 →
              </RouterLink>
              <button type="button" class="btn btn-outline-light btn-lg" aria-controls="report-example"
                :aria-expanded="expanded" @click="showExample">查看诊断报告示例</button>
              <div class="report-tags">
                <span>品牌可见度分析</span>
                <span>竞品表现对比</span>
                <span>引用来源分析</span>
                <span>优化方向建议</span>
              </div>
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
      </template>
      <template v-else>
        <header v-if="part.id !== 'monitor'" class="sec-head center">
          <div class="sec-tag">{{ part.tag }}</div>
          <h2 class="sec-title">{{ part.title }}<template v-if="part.highlight"><span class="brand-highlight">{{
            part.highlight }}</span>？</template>
          </h2>
          <div v-if="part.id === 'why-geo'" class="geo-strengths">
            <span>
              <Monitor aria-hidden="true" />多平台监测
            </span>
            <span>
              <Histogram aria-hidden="true" />竞品对比
            </span>
            <span>
              <Connection aria-hidden="true" />引用溯源
            </span>
            <span>
              <TrendCharts aria-hidden="true" />持续优化
            </span>
          </div>
          <div class="heading-rule" aria-hidden="true"></div>
          <p class="sec-desc">{{ part.desc }}</p>
        </header>

        <div v-if="part.id === 'monitor'" class="monitor">
          <div class="monitor-intro reveal">
            <div class="sec-tag monitor-tag">{{ part.tag }}</div>
            <h2 class="monitor-title">{{ part.title }}</h2>
            <div class="heading-rule" aria-hidden="true"></div>
            <p class="monitor-desc">{{ part.desc }}</p>
            <RouterLink class="tech-link" to="/technology.html">了解技术架构 <span aria-hidden="true">→</span></RouterLink>
          </div>
          <ol class="monitor-cards">
            <li v-for="([name, en, desc, fields], i) in layers" :key="name" class="reveal">
              <article class="monitor-card">
                <div class="monitor-card-main">
                  <div class="monitor-card-top">
                    <span class="monitor-num">{{ pad(i) }}</span>
                    <small>{{ en }}</small>
                  </div>
                  <h3><span class="monitor-icon">
                      <component :is="layerIcons[i]" />
                    </span>{{ name }}</h3>
                  <p>{{ desc }}</p>
                </div>
                <div class="monitor-tags">
                  <span v-for="field in fields.split('、')" :key="field">{{ field }}</span>
                </div>
              </article>
            </li>
          </ol>
        </div>

        <div v-else-if="part.id === 'why-geo'" class="benefits">
          <article v-for="[icon, title, question, detail] in benefits" :key="title">
            <h3>{{ title }}
              <component :is="icon" aria-hidden="true" />
            </h3>
            <h4>{{ question }}</h4>
            <p>{{ detail }}</p>
          </article>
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
          <button type="button" class="btn btn-outline report-open" aria-controls="report-example"
            :aria-expanded="expanded" @click="showExample">查看诊断报告示例 →</button>
        </template>

        <CustomerPractice v-else-if="part.id === 'practice'" />

        <div v-else-if="part.id === 'geo-flow'" class="rows">
          <div class="geo-list-head">
            <span>服务阶段</span>
            <span>工作内容</span>
            <span>交付成果</span>
          </div>
          <article class="reveal" v-for="[stage, en, action, output] in services" :key="en">
            <div><small>{{ en }}</small>
              <h3>{{ stage }}</h3>
            </div>
            <p>{{ action }}</p>
            <p class="output">{{ output }}</p>
          </article>
        </div>

        <div v-else-if="part.id === 'report'" class="rows">
          <div class="geo-list-head">
            <span>行业</span>
            <span>典型 AI 搜索问题</span>
            <span>优化重点</span>
          </div>
          <article class="reveal" v-for="[name, question, focus] in industries" :key="name">
            <h3>{{ name }}</h3>
            <p>{{ question }}</p>
            <p class="output">{{ focus }}</p>
          </article>
        </div>
      </template>
    </div>
    <div v-if="part.id === 'geo-hero'" class="ai-engines reveal">
      <span class="ai-engines-label">已覆盖 14+ 主流 AI 引擎，部分平台展示</span>
      <ul>
        <li v-for="engine in engines" :key="engine.name">
          <img :src="engine.icon" :alt="engine.name" loading="lazy" />{{ engine.name }}
        </li>
      </ul>
    </div>
  </section>
  <section v-show="expanded" id="report-example" ref="preview" class="geo-page" tabindex="-1" aria-label="品牌诊断报告示例"
    @keydown.esc="exitExample">
    <button type="button" class="btn btn-outline report-open" @click="exitExample">← 返回原位置</button>
    <ReportExample v-if="expanded" :audit="audit" />
  </section>
  <section id="geo-closing" class="geo-page geo-closing">
    <PageContact eyebrow="GET IN TOUCH" class="geo-cta" title="了解您的品牌在 AI 搜索中的表现"
      desc="提交品牌名称、企业官网与目标市场，获取品牌可见度分析、竞品对比及针对性的优化建议。" primary-text="申请免费 GEO 诊断" :primary-to="audit" secondary-text="">
      <template #actions>
        <button type="button" class="btn btn-outline-light btn-lg" aria-controls="report-example"
          :aria-expanded="expanded" @click="showExample">
          查看诊断报告示例
        </button>
      </template>
    </PageContact>
    <SiteFooter />
  </section>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.actions .report-tags {
  flex-basis: 100%;
  margin-top: 4px;
}

.geo-page button.btn {
  appearance: none;
  font-family: inherit;
  justify-content: center;
  cursor: pointer;
  transition: background-color .18s, border-color .18s, color .18s;
}

.geo-page button.btn-outline-light {
  background: rgb(255 255 255 / 7%);
  border-color: rgb(255 255 255 / 60%);
  color: white;
  font-size: 14px;
  line-height: 1.7;
}

.actions>.btn.btn-lg {
  font-size: 17px;
  line-height: 1.7;
}

.geo-page button.btn-outline-light:hover {
  background: #ffffff26;
  border-color: white;
}

.geo-page button.btn:focus-visible {
  outline: 3px solid #57baff;
  outline-offset: 4px;
}

.geo-page button.report-open {
  background: white;
  color: #195bc4;
  border-color: #3974ce;
  font-size: 16px;
  line-height: 1.6;
  padding: 11px 24px;
  display: flex;
  width: fit-content;
  margin: 20px auto;
}

.geo-page button.report-open:hover {
  background: #195bc4;
  color: white;
}

@media (max-width: 540px) {
  .actions>.btn.btn-lg {
    width: 100%;
    justify-content: center;
    padding: 12px;
    font-size: 15px;
  }
}

#report-example {
  background: #f1f6ff;
  outline: none;
}

.brand-highlight {
  color: #2165da;
  white-space: nowrap;
}

#why-geo {
  background: linear-gradient(165deg, #fff 10%, #f0f6ff);
}

#why-geo .container {
  width: min(92%, 1680px);
  max-width: none;
}

#why-geo .sec-head,
#why-geo .sec-desc {
  max-width: none;
  width: 100%;
}

.geo-strengths {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: clamp(14px, 2.4dvh, 28px) auto;
  color: #165cc9;
  font-size: clamp(18px, 1.55vw, 26px);
  font-weight: 600;
  text-align: center;
}

.geo-strengths span {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 1vw, 18px);
  min-height: clamp(56px, 8dvh, 88px);
}

.geo-strengths svg {
  width: 1.55em;
  height: 1.55em;
  flex: none;
}

.geo-strengths span+span {
  border-left: 1px solid #bfd4f3;
}

@media (max-width: 760px) {
  .geo-strengths {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 12px;
  }

  .geo-strengths span {
    min-height: 44px;
    font-size: 16px;
    gap: 6px;
  }

  .geo-strengths span:nth-child(3) {
    border-left: 0;
  }
}

@media (min-width: 1001px) and (max-height: 800px) {
  .geo-strengths {
    margin-block: 12px;
  }

  #why-geo .benefits h3 {
    margin-block: 10px;
    padding-bottom: 10px;
  }
}

#why-geo .sec-head {
  margin-bottom: 0;
}

.benefits {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(22px, 3vw, 52px);
  margin-top: clamp(32px, calc(12dvh - 48px), 88px);
  color: #10294e;
}

.benefits svg {
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  color: #2165da;
}

.benefits h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 18px 0;
  padding-bottom: 18px;
  border-bottom: 1px solid #c6d9f2;
  font-size: clamp(21px, 1.6vw, 26px);
}

.benefits h4 {
  min-height: 3em;
  font-size: clamp(17px, 1.2vw, 20px);
  line-height: 1.5;
}

.benefits p {
  margin-top: 10px;
  color: #48607d;
  font-size: clamp(16px, 1.1vw, 18px);
  line-height: 1.8;
}

@media (max-width: 1000px) {
  .benefits {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .benefits h4 {
    min-height: 0;
  }
}

@media (max-width: 600px) {
  .benefits {
    grid-template-columns: 1fr;
  }

  .benefits svg {
    width: 24px;
    height: 24px;
  }

  .benefits h3 {
    margin-top: 0;
    padding-bottom: 10px;
  }
}

.tech-link {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  margin-top: 22px;
  padding-bottom: 4px;
  border-bottom: 1px solid currentColor;
  color: #91e1ff;
}

.tech-link:hover {
  color: white;
}

#practice {
  background: #f5f8fd;
  grid-template-columns: minmax(0, 1fr);
}

#practice .container {
  width: min(88%, 1280px);
  max-width: none;
  margin-inline: auto;
}

#geo-flow {
  background: #fff;
  grid-template-columns: minmax(0, 1fr);
  --screen-width: min(94%, 1480px);
}

#practice .sec-head {
  margin-bottom: clamp(16px, 2.6dvh, 32px);
}

#practice .sec-desc {
  margin-bottom: 0;
}

@media(min-width:1001px) and (max-height:900px) {
  #practice {
    padding-block: calc(var(--header-height) + 12px) 12px;
  }
}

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

/* 首屏：内容垂直居中，AI 引擎条贴住首屏底部 */
.geo-hero {
  display: flex;
  flex-direction: column;
  align-content: normal;
}

.geo-hero>.container {
  flex: 1;
  display: grid;
  align-content: center;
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

/* 首屏底部：覆盖的主流 AI 引擎，整行铺满 */
.ai-engines {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px clamp(16px, 2vw, 32px);
  margin-top: clamp(16px, 2.4vh, 28px);
  padding: clamp(14px, 2vh, 22px) 5% clamp(18px, 3vh, 30px);
  border-top: 1px solid #ffffff1f;
}

.ai-engines-label {
  color: #9fc0e8;
  font-size: clamp(14px, 1vw, 16px);
  white-space: nowrap;
}

.ai-engines ul {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  gap: clamp(10px, 1vw, 18px);
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ai-engines li {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, .8vw, 12px);
  min-width: 0;
  padding: clamp(10px, 1.4vh, 16px) clamp(10px, 1.2vw, 20px);
  border: 1px solid #ffffff26;
  border-radius: 999px;
  background: #ffffff0d;
  color: #dbe8f8;
  font-size: clamp(14px, 1vw, 17px);
  line-height: 1.4;
  transition: border-color .2s ease, background .2s ease;
}

.ai-engines li:hover {
  border-color: #4f8cff80;
  background: #4f8cff1f;
}

.ai-engines img {
  width: clamp(22px, 1.9vw, 34px);
  height: clamp(22px, 1.9vw, 34px);
  object-fit: contain;
  border-radius: 6px;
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

#avi {
  position: relative;
  isolation: isolate;
  background: #f8fbff;
}

#avi::before,
#avi::after {
  content: "";
  position: absolute;
  z-index: -1;
  pointer-events: none;
  background: url("./visibility-glow.svg") top right / contain no-repeat;
}

#avi::before {
  inset: 0 0 auto auto;
  width: min(52%, 900px);
  aspect-ratio: 12 / 7;
}

#avi::after {
  inset: auto auto 0 0;
  width: min(39%, 680px);
  aspect-ratio: 12 / 7;
  transform: rotate(180deg);
  opacity: .55;
}

@media (max-width: 760px) {
  #avi::before {
    width: 86%;
    opacity: .72;
  }

  #avi::after {
    width: 72%;
  }
}

#avi .sec-head {
  margin-bottom: 2.5vh;
}

#avi .dimensions article {
  padding-block: clamp(12px, 2vh, 28px);
}

#avi .dimensions article small {
  font-size: var(--list-meta-size);
}

#avi .dimensions article h3 {
  font-size: var(--list-title-size);
}

#avi .dimensions article p,
#avi .dimensions .fields {
  font-size: var(--list-body-size);
}

#avi .metrics-caption {
  font-size: var(--list-body-size);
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
  padding-left: calc(clamp(18px, 1.9vw, 32px) + clamp(34px, 2.6vw, 44px) + 14px);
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
  width: clamp(34px, 2.6vw, 44px);
  aspect-ratio: 1;
  color: #a9c6ff;
  font-size: clamp(24px, 2vw, 34px);
  filter: drop-shadow(0 0 10px #4f8cff80);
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

/* 列表屏（品牌可见度、行业优化重点、行业应用、全流程服务）共用一套略小于原服务列表的字号 */
#avi,
#report,
#practice,
#geo-flow {
  --list-title-size: clamp(20px, 1.35vw, 26px);
  --list-body-size: clamp(15px, 0.95vw, 18px);
  --list-meta-size: clamp(12.5px, 0.85vw, 15px);
}

@media (max-width: 900px) {

  #avi,
  #report,
  #practice,
  #geo-flow {
    --list-title-size: 20px;
    --list-body-size: 15px;
    --list-meta-size: 12.5px;
  }
}

.rows article {
  display: grid;
  grid-template-columns: 1fr 2fr 1.35fr;
  align-items: center;
  gap: var(--column-gap);
  border-top: 1px solid #ccd9ec;
  padding-block: clamp(14px, 2.6vh, 34px);
}

#report .geo-list-head,
#geo-flow .geo-list-head {
  grid-template-columns: 1fr 2fr 1.35fr;
}

.rows .geo-list-head+article {
  border-top: 0;
}

.rows article h3 {
  font-size: var(--list-title-size);
}

.rows article p {
  font-size: var(--list-body-size);
}

#geo-flow .rows article small {
  font-size: var(--list-meta-size);
}

.rows p {
  margin: 0;
}

.output {
  color: #195bc4;
}

.report-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.report-tags span {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 13px;
  border: 1px solid #7ccbff55;
  border-radius: 10px;
  background:
    linear-gradient(180deg, #ffffff2e 0%, #ffffff00 54%),
    linear-gradient(150deg, #225da2aa, #081f46d9);
  box-shadow:
    inset 0 1px 0 #ffffff66,
    inset 0 -3px 0 #020f2b99,
    0 8px 16px -6px #000a2299,
    0 2px 4px #00000040,
    0 1px 0 #7ccbff33;
  color: #edf7ff;
  font-size: clamp(12px, .9vw, 14px);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: .02em;
  text-shadow: 0 1px 2px #000b2499;
  cursor: default;
  user-select: none;
}

.report-tags span::before {
  content: "";
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 1.5px;
  transform: rotate(45deg);
  background: linear-gradient(135deg, #d8f7ff, #38b6ff);
  box-shadow: 0 0 8px #5cc8ffcc, inset 0 0 1px #fff;
}

@media (max-width: 600px) {
  .report-tags {
    display: grid;
    grid-template-columns: repeat(2, max-content);
    justify-content: start;
    text-align: center;
  }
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
    --screen-width: min(88%, 1280px);
    grid-template-columns: minmax(0, 1fr);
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

  .ai-engines li {
    flex: 1 1 30%;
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
  text-align: left;
}

.comparison :is(th, td) {
  padding: clamp(14px, 2.2vh, 32px) clamp(18px, 2vw, 42px);
  line-height: 1.5;
}

.comparison th:first-child {
  width: 19%;
}

.comparison thead th {
  color: #fff;
  font-size: 1.12em;
  font-weight: 700;
}

/* 比较维度列：深海军蓝底白字，作为行标签与右侧两组数据拉开层级 */
.comparison thead th:first-child {
  background: #122f56;
  color: #fff;
  font-weight: 600;
}

/* SEO 列：红色，与 GEO 品牌蓝形成对比 */
.comparison thead th:nth-child(2) {
  background: #d92d20;
}

/* GEO 列：品牌亮蓝 */
.comparison thead th:last-child {
  background: #165dda;
}

/* 表头栏间细分隔线，强化三栏边界 */
.comparison thead th+th {
  border-left: 1px solid #ffffff2e;
}

.comparison tbody td:last-child {
  background: #eaf3ff;
  color: #103e80;
}

.comparison tbody tr+tr>* {
  border-top: 1px solid #d9e5f3;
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
    overflow-wrap: anywhere;
  }

  .comparison th:first-child {
    width: 22%;
  }

  .comparison thead span {
    display: block;
    font-size: 12px;
  }

  .monitor-tags {
    padding-left: 10px;
  }

  .monitor-tags span {
    font-size: 12px;
  }
}
</style>

<style>
/* GEO 三处三列列表共用的轻量表头：白底屏用品牌蓝底白字，浅蓝底屏改用红底白字 */
.geo-list-head {
  display: grid;
  align-items: center;
  gap: var(--column-gap);
  padding: 7px 4px;
  margin-inline: -4px;
  background: #165cc9;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .05em;
  line-height: 1.4;
}

.geo-list-head span {
  min-width: 0;
}

@media (max-width: 900px) {
  .geo-list-head {
    display: none;
  }
}
</style>
