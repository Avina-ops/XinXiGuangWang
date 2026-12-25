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
import { Link, DataAnalysis, View, List, Monitor, Histogram, Connection, TrendCharts } from '@element-plus/icons-vue'
import { chapters, comparison, metrics, services, industries } from './content'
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
const aliases = { avi: 'engines', report: 'scenarios' }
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
    'brand-hero geo-hero': part.id === 'geo-hero',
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
            <div class="actions banner-actions">
              <RouterLink class="btn btn-primary btn-lg" :to="audit">申请免费 GEO 诊断
              </RouterLink>
              <button type="button" class="btn btn-outline-light btn-lg" aria-controls="report-example"
                :aria-expanded="expanded" @click="showExample">查看诊断报告示例</button>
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
        <header class="sec-head center reveal">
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

        <div v-if="part.id === 'why-geo'" class="benefits">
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

        <template v-else-if="part.id === 'avi'">
          <p v-if="part.caption" class="metrics-caption reveal">{{ part.caption }}</p>
          <div class="dimensions">
            <article class="reveal" v-for="[name, en, description] in metrics" :key="name">
              <small>{{ en }}</small>
              <h3>{{ name }}</h3>
              <p>{{ description }}</p>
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

#avi .dimensions article p {
  font-size: var(--list-body-size);
}

#avi .metrics-caption {
  font-size: var(--list-body-size);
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
  .rows article {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }

  .ai-engines ul {
    flex-basis: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  }

  .ai-engines-label {
    white-space: normal;
  }

  .geo-page {
    padding-block: calc(var(--header-height) + 24px) 40px;
  }
}

@media (max-width: 480px) {
  .ai-engines img {
    display: none;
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
