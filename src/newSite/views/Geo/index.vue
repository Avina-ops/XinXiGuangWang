<script setup>
import { defineAsyncComponent, ref, nextTick, onUnmounted } from 'vue'
const ReportExample = defineAsyncComponent(() => import('./ReportExample.vue'))
const expanded = ref(false)
const openFaq = ref(0)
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
import { Monitor, Histogram, Connection, TrendCharts, Reading, Search, Share, EditPen, Promotion, DataAnalysis, Warning, Tickets, DocumentAdd, DocumentChecked, DataLine, RefreshRight } from '@element-plus/icons-vue'
import { chapters, comparison, capabilities, architecture, advantages, workflow, metrics, results, faqs, closing } from './content'
import CustomerPractice from './CustomerPractice.vue'
import PageContact from '../../layout/PageContact.vue'
import SiteFooter from '../../layout/SiteFooter.vue'

const audit = '/contact.html?topic=geo#book'
const icons = [Monitor, Search, TrendCharts, Reading, Connection, Histogram]
const openAdvantage = ref(0)
const aliases = { 'geo-hero': 'engines', practice: 'scenarios', avi: 'report' }
const stages = workflow.filter(([stage]) => stage)
// 闭环五环：每环一个节点图标，下方卡片承载该环的两步动作
const stageIcons = [Search, Share, EditPen, Promotion, DataAnalysis]
const stepIcons = [Warning, Search, TrendCharts, Tickets, DocumentAdd, DocumentChecked, Promotion, DataLine, Histogram, RefreshRight]
const flowStages = stages.map(([name], i) => ({
  name,
  icon: stageIcons[i],
  steps: workflow.slice(i * 2, i * 2 + 2).map(([, step, detail], j) => {
    const [num, ...title] = step.split(' ')
    return { num, title: title.join(' '), detail, icon: stepIcons[i * 2 + j] }
  }),
}))
const geoInterest = { path: '/contact.html', query: { interest: '全栈 GEO 智擎', intent: 'demo' }, hash: '#book' }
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
    <span v-if="aliases[part.id]" :id="aliases[part.id]" class="alias" aria-hidden="true"></span>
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
          <img class="brand-orbit reveal" src="/website/geo-orbit.svg" alt="">
        </div>
      </template>
      <template v-else>
        <header class="sec-head center reveal">
          <div class="sec-tag">{{ part.tag }}</div>
          <h2 class="sec-title">{{ part.title }}</h2>
          <div class="heading-rule" aria-hidden="true"></div>
          <p class="sec-desc">{{ part.desc }}</p>
        </header>

        <div v-if="part.id === 'capabilities'" class="benefits">
          <article class="reveal" v-for="([keyword, title, detail], i) in capabilities" :key="title">
            <h3>
              <component :is="icons[i]" aria-hidden="true" />{{ keyword }}
            </h3>
            <h4>{{ title }}</h4>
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
          <p class="note reveal">当 AI 成为客户了解市场的重要入口，企业既要关注品牌能否被发现，也要关注品牌如何被理解、评价与选择。</p>
        </template>

        <template v-else-if="part.id === 'avi'">
          <div class="dimensions">
            <article class="reveal" v-for="[name, description] in metrics" :key="name">
              <h3>{{ name }}</h3>
              <p>{{ description }}</p>
            </article>
          </div>
          <button type="button" class="btn btn-outline report-open" aria-controls="report-example"
            :aria-expanded="expanded" @click="showExample">查看完整报告示例 →</button>
        </template>

        <CustomerPractice v-else-if="part.id === 'practice'" />

        <div v-else-if="part.id === 'architecture'" class="rows">
          <div class="geo-list-head"><span>业务层级</span><span>核心能力</span><span>业务产出</span></div>
          <article class="reveal" v-for="[layer, action, output] in architecture" :key="layer">
            <h3>{{ layer }}</h3>
            <p>{{ action }}</p>
            <p class="output">{{ output }}</p>
          </article>
          <!-- <p class="note">↶ 效果分析与归因 → 更新市场洞察 → 调整经营目标与营销策略</p> -->
        </div>

        <ul v-else-if="part.id === 'why-geo'" class="faq-list advantages reveal">
          <li v-for="([name, title, detail], i) in advantages" :key="name" :class="{ open: openAdvantage === i }"
            @pointerenter="$event.pointerType === 'mouse' && (openAdvantage = i)"
            @pointerleave="$event.pointerType === 'mouse' && openAdvantage === i && (openAdvantage = null)">
            <button class="row-head" type="button" :aria-expanded="openAdvantage === i" :aria-controls="'adv-' + i"
              @click="openAdvantage = openAdvantage === i ? null : i">
              <span class="row-title"><strong>{{ name }}</strong>{{ title }}</span>
              <span class="row-toggle" aria-hidden="true">{{ openAdvantage === i ? '−' : '+' }}</span>
            </button>
            <div class="expand-panel" :inert="openAdvantage !== i">
              <div class="expand-clip">
                <p class="answer" :id="'adv-' + i">{{ detail }}</p>
              </div>
            </div>
          </li>
        </ul>

        <div v-else-if="part.id === 'geo-flow'" class="flow">
          <div class="flow-rail reveal" aria-hidden="true">
            <i class="flow-rail-down"></i>
            <i class="flow-rail-up"></i>
            <span class="flow-rail-label">持续优化</span>
          </div>
          <ol class="flow-stages reveal">
            <li v-for="(stage, i) in flowStages" :key="stage.name">
              <span class="flow-tile">
                <component :is="stage.icon" aria-hidden="true" />
              </span>
              <h3>{{ stage.name }}</h3>
              <svg v-if="i < flowStages.length - 1" class="flow-arrow" viewBox="0 0 46 12" aria-hidden="true">
                <path d="M1 6h40" />
                <path d="m36.4 1.6 4.7 4.4-4.7 4.4" />
              </svg>
            </li>
          </ol>
          <div class="flow-cards">
            <article v-for="stage in flowStages" :key="stage.name" class="reveal">
              <div v-for="step in stage.steps" :key="step.num" class="flow-step">
                <h4 class="flow-step-title">
                  <span class="flow-step-num">{{ step.num }}</span>
                  <component :is="step.icon" class="flow-step-icon" aria-hidden="true" />
                  <span>{{ step.title }}</span>
                </h4>
                <p>{{ step.detail }}</p>
              </div>
            </article>
          </div>
        </div>

        <template v-else-if="part.id === 'geo-evaluation'">
          <p class="note">品牌被发现 → 品牌被理解 → 品牌被信任 → 品牌被推荐 → 客户主动咨询 → 商机转化</p>
          <div class="evaluation-steps">
            <article v-for="[title, before, after, change] in results" :key="title" class="reveal">
              <h3>{{ title }}</h3>
              <p>优化前 {{ before }} → 优化后 {{ after }}</p>
              <strong class="evaluation-index">{{ change }}</strong>
            </article>
          </div>
          <!-- <p class="note">以上为模拟数据，不代表客户业绩或效果承诺。实际商机需结合可追踪的访问、咨询和销售记录核实。</p> -->
        </template>

        <ul v-else-if="part.id === 'geo-faq'" class="faq-list reveal" aria-label="GEO 常见问题">
          <li v-for="([question, answer], i) in faqs" :key="question" :class="{ open: openFaq === i }"
            @pointerleave="$event.pointerType === 'mouse' && openFaq === i && (openFaq = null)">
            <button type="button" class="row-head" :aria-expanded="openFaq === i" :aria-controls="'faq-answer-' + i"
              @pointerenter="$event.pointerType === 'mouse' && (openFaq = i)"
              @click="openFaq = openFaq === i ? null : i">
              <span class="row-title">{{ question }}</span>
              <span class="row-toggle" aria-hidden="true">{{ openFaq === i ? '−' : '+' }}</span>
            </button>
            <div class="expand-panel" :inert="openFaq !== i">
              <div class="expand-clip">
                <p :id="'faq-answer-' + i" class="answer">{{ answer }}</p>
              </div>
            </div>
          </li>
        </ul>

      </template>
    </div>
    <div v-if="part.id === 'why-geo'" class="geo-strengths reveal">
      <span>
        <Monitor aria-hidden="true" />全球覆盖
      </span>
      <span>
        <Histogram aria-hidden="true" />专业内容
      </span>
      <span>
        <Connection aria-hidden="true" />透明可查
      </span>
      <span>
        <TrendCharts aria-hidden="true" />商机转化
      </span>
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
    <PageContact :eyebrow="closing.tag" class="geo-cta" :title="closing.title" :desc="closing.desc"
      primary-text="申请免费 GEO 诊断" :primary-to="audit" secondary-text="咨询 GEO 营销方案"
      secondary-to="/contact.html?topic=geo-plan#book">
      <template #actions>
        <RouterLink class="btn btn-outline-light btn-lg" :to="geoInterest">预约平台演示</RouterLink>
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

/* 与首屏一致：主体垂直居中，四项标签条贴住整屏底部 */
#why-geo {
  display: flex;
  flex-direction: column;
  align-content: normal;
  padding-block-end: 0;
  background: linear-gradient(165deg, #fff 10%, #f0f6ff);
}

#why-geo>.container {
  flex: 1;
  display: grid;
  align-content: center;
  width: min(92%, 1680px);
  max-width: none;
}

#why-geo .sec-head,
#why-geo .sec-desc {
  max-width: none;
  width: 100%;
}

.geo-strengths {
  position: sticky;
  bottom: 0;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 0;
  padding: clamp(8px, 1.1vh, 14px) 5%;
  border-top: 1px solid #c6d9f2;
  background: #f4f8ff;
  color: #165cc9;
  font-size: clamp(14px, 1.05vw, 17px);
  font-weight: 600;
  text-align: center;
}

.geo-strengths span {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, .7vw, 12px);
  min-height: clamp(36px, 4.8dvh, 52px);
}

.geo-strengths svg {
  width: 1.2em;
  height: 1.2em;
  flex: none;
}

.geo-strengths span+span {
  border-left: 1px solid #bfd4f3;
}

@media (max-width: 760px) {
  .geo-strengths {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 8px;
  }

  .geo-strengths span {
    min-height: 38px;
    font-size: 14px;
    gap: 6px;
  }

  .geo-strengths span:nth-child(3) {
    border-left: 0;
  }
}

@media (min-width: 1001px) and (max-height: 800px) {
  .geo-strengths {
    padding-block: 10px;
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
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
  min-height: 1.5em;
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
  position: relative;
  background: #f5f8fd;
  grid-template-columns: minmax(0, 1fr);
}

#practice .container {
  width: min(88%, 1560px);
  max-width: none;
  margin-inline: auto;
}

#architecture {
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

#site-content #practice {
  height: auto;
  min-height: 100dvh;
  min-height: 100svh;
  box-sizing: border-box;
  padding-block: calc(var(--header-height) + 2dvh) 2dvh;
  grid-template-rows: minmax(0, 1fr);
  --heading-size: clamp(24px, min(3vw, 4.7dvh), 44px);
  --intro-size: clamp(15px, min(1.35vw, 2.2dvh), 21px);
}

#practice .container {
  display: grid;
  grid-template-rows: auto auto;
  align-content: center;
  margin-block: 0;
}

#practice .heading-rule {
  margin-block: clamp(8px, 1.5dvh, 18px);
}

@media (max-height: 740px) {
  #practice .sec-head {
    margin-bottom: 12px;
  }

  #practice .sec-desc {
    line-height: 1.4;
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

/* 引擎条自带上下等距留白，去掉首屏区块的底部内边距，避免下方多出一截 */
.geo-page.geo-hero {
  padding-block-end: 0;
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

h3 {
  font-size: clamp(20px, 1.5vw, 30px);
  line-height: 1.4;
  font-weight: 600;
  margin: 0;
}

/* 首屏底部：覆盖的主流 AI 引擎，整行铺满 */
.ai-engines {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px clamp(16px, 2vw, 32px);
  margin-top: clamp(16px, 2.4vh, 28px);
  padding: clamp(16px, 2.4vh, 26px) 5%;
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
  width: clamp(30px, 2.4vw, 44px);
  height: clamp(30px, 2.4vw, 44px);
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

#avi .dimensions-heading {
  margin: 0 0 clamp(10px, 1.4vh, 18px);
  color: var(--heading-ink, #102749);
  font-size: clamp(18px, 1.3vw, 22px);
  font-weight: 700;
  text-align: left;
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



/* 列表屏（品牌可见度、行业优化重点、行业应用、全流程服务）共用一套略小于原服务列表的字号 */
#avi,
#practice,
#architecture {
  --list-title-size: var(--subheading-size);
  --list-body-size: clamp(15px, 0.95vw, 18px);
  --list-meta-size: clamp(12.5px, 0.85vw, 15px);
}

@media (max-width: 900px) {

  #avi,
  #practice,
  #architecture {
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
  padding-block: clamp(6px, 1.15vh, 16px);
}

#architecture .rows h3 {
  margin: 0;
}

#architecture .sec-head {
  margin-bottom: clamp(12px, 2vh, 24px);
}

#geo-evaluation {
  grid-template-columns: minmax(0, 1fr);
  background: linear-gradient(180deg, #f4f9ff, #eaf3ff);
}

#geo-evaluation>.container {
  width: min(92%, 1680px);
  max-width: none;
}

#geo-evaluation .sec-head {
  margin-bottom: 0;
}

/* 与「为什么选择新熙 GEO」四项横排样式一致：图标位改为序号，下方补一行说明 */
.evaluation-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: clamp(14px, 2.4dvh, 28px) auto;
  color: #165cc9;
  text-align: center;
}

.evaluation-steps article {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 1vh, 10px);
  min-height: clamp(56px, 8dvh, 88px);
  padding: clamp(10px, 1.6vh, 18px) 12px;
}

.evaluation-steps article+article {
  border-left: 1px solid #bfd4f3;
}

.evaluation-head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 1vw, 18px);
}

.evaluation-index {
  flex: none;
  font: 700 clamp(19px, 1.35vw, 24px) / 1 var(--font-en);
  letter-spacing: .04em;
  color: #165cc9;
}

.evaluation-steps h3 {
  margin: 0;
  color: #165cc9;
  font-size: clamp(18px, 1.4vw, 24px);
  font-weight: 600;
}

.evaluation-steps p {
  margin: 0;
  color: #526b8f;
  font-size: clamp(14px, 0.95vw, 16px);
  line-height: 1.6;
}

@media (min-width: 1001px) and (max-height: 800px) {
  .evaluation-steps {
    margin-block: 12px;
  }
}

@media (max-width: 760px) {
  .evaluation-steps {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 12px;
  }

  .evaluation-steps article:nth-child(3) {
    border-left: 0;
  }

  .evaluation-head {
    gap: 6px;
  }

  .evaluation-steps h3 {
    font-size: 16px;
  }

  .evaluation-steps p {
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .evaluation-steps {
    grid-template-columns: minmax(0, 1fr);
  }

  .evaluation-steps article+article {
    border-left: 0;
  }
}

#geo-faq {
  background: #f4f8ff;
}

/* 与首页第二屏右侧难题列表保持一致的折叠展开与背景色 */
.faq-list {
  --accent: #2563eb;
  --gap: clamp(12px, 1.2vw, 20px);
  max-width: 960px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  border-top: 1px solid #dbe5f2;
}

.faq-list li {
  border-bottom: 1px solid #dbe5f2;
}

.faq-list .row-head {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 28px;
  align-items: center;
  gap: var(--gap);
  padding: clamp(17px, 2.9dvh, 30px) 4px;
  background: none;
  border: 0;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background .2s;
}

.faq-list .row-head:hover {
  background: #f0f6ff;
}

.faq-list li.open {
  background: #eaf3ff;
}

.faq-list li.open .row-head:hover {
  background: transparent;
}

.faq-list .row-title {
  color: #17345f;
  font-size: clamp(16px, 1.25vw, 20px);
  font-weight: 700;
  line-height: 1.4;
}

.faq-list .row-toggle {
  display: grid;
  place-items: center;
  justify-self: end;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: var(--accent);
  font-size: 20px;
  line-height: 1;
}

.faq-list li.open .row-toggle {
  background: var(--accent);
  color: #061331;
}

.faq-list .answer {
  margin: 0;
  padding: 0 4px 14px;
  color: #5a7091;
  font-size: clamp(15px, 1.1vw, 18px);
  line-height: 1.75;
}

#architecture .geo-list-head {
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

#architecture .rows article small {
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



@media(max-width:900px) {

  #architecture .rows article {
    gap: 6px;
    padding-block: 16px;
  }

  .rows .output::before {
    content: "业务产出 · ";
  }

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

  #why-geo {
    padding-block-end: 0;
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

.brand-orbit {
  width: 100%;
  max-height: 54svh;
  object-fit: contain;
}

#capabilities {
  background: #f5f9ff;
}

/* 闭环屏：顶部回流线（持续优化）+ 五段流程节点 + 五张双步骤卡片 */
#geo-flow {
  background: linear-gradient(180deg, #f4f8ff 0%, #eef5ff 100%);
}

.flow {
  --flow-gap: clamp(10px, 1.1vw, 18px);
  --flow-w: min(96vw, 1520px);
  --flow-bg: #f4f8ff;
  width: var(--flow-w);
  max-width: none;
  margin-inline: calc((100% - var(--flow-w)) / 2);
}

.flow-rail {
  position: relative;
  height: clamp(26px, 3.6vh, 42px);
  margin-top: clamp(30px, 4.4vh, 48px);
}

/* 顶部长横线：从最后一环上方向左回到第一环上方 */
.flow-rail::before {
  content: "";
  position: absolute;
  top: 0;
  left: calc((100% - 4 * var(--flow-gap)) / 10);
  right: calc((100% - 4 * var(--flow-gap)) / 10);
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, #a9c6ed, #c6dbf5);
}

.flow-rail-down,
.flow-rail-up {
  position: absolute;
  top: 0;
  width: 2px;
  background: linear-gradient(180deg, #a9c6ed, #8fb4e6);
}

/* 左侧下行支路：箭头落在第一环节点上方 */
.flow-rail-down {
  bottom: -2px;
  left: calc((100% - 4 * var(--flow-gap)) / 10);
  transform: translateX(-50%);
}

.flow-rail-down::after {
  content: "";
  position: absolute;
  bottom: 1px;
  left: 50%;
  width: 8px;
  height: 8px;
  border-right: 2px solid #86ade3;
  border-bottom: 2px solid #86ade3;
  transform: translate(-50%, 0) rotate(45deg);
}

/* 右侧上行支路：从最后一环节点一侧接出 */
.flow-rail-up {
  right: calc((100% - 4 * var(--flow-gap)) / 10);
  height: calc(100% + 4px);
  transform: translateX(50%);
  background: linear-gradient(180deg, #c6dbf5, #a9c6ed);
}

.flow-rail-label {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  padding-inline: clamp(10px, 1.1vw, 18px);
  background: var(--flow-bg);
  color: #17376b;
  font-size: clamp(13px, 0.95vw, 16px);
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.flow-stages {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--flow-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

.flow-stages li {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, 0.75vw, 13px);
}

.flow-tile {
  flex: none;
  display: grid;
  place-items: center;
  width: clamp(42px, 3.7vw, 56px);
  height: clamp(42px, 3.7vw, 56px);
  border: 1px solid #e7effb;
  border-radius: clamp(11px, 1vw, 15px);
  background: #fff;
  box-shadow: 0 10px 24px rgba(31, 86, 168, 0.09);
  color: #2b6ae0;
}

.flow-tile svg {
  width: 50%;
  height: 50%;
}

.flow-stages h3 {
  margin: 0;
  color: #0f2a52;
  font-weight: 700;
  line-height: 1.3;
  white-space: nowrap;
}

.flow-arrow {
  position: absolute;
  top: 50%;
  left: calc(100% + var(--flow-gap) / 2);
  width: clamp(26px, 3vw, 50px);
  height: auto;
  transform: translate(-50%, -50%);
  fill: none;
  stroke: #8fb3e6;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  overflow: visible;
}

.flow-cards {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--flow-gap);
  margin-top: clamp(16px, 2.6vh, 30px);
}

.flow-cards article {
  min-width: 0;
  padding: clamp(16px, 1.7vw, 24px) clamp(13px, 1.15vw, 19px);
  border: 1px solid #e6eefb;
  border-radius: clamp(12px, 1vw, 16px);
  background: #fff;
  box-shadow: 0 14px 34px rgba(24, 74, 152, 0.07);
}

.flow-step+.flow-step {
  margin-top: clamp(12px, 1.7vh, 18px);
  padding-top: clamp(12px, 1.7vh, 18px);
  border-top: 1px dashed #c9dbf2;
}

.flow-step-title {
  display: flex;
  align-items: center;
  gap: clamp(5px, 0.45vw, 8px);
  margin: 0;
  color: #10294e;
  font-size: clamp(13.5px, 1vw, 16.5px);
  font-weight: 700;
  line-height: 1.4;
}

.flow-step-num {
  flex: none;
  font-family: var(--font-en);
  letter-spacing: 0.02em;
}

.flow-step-icon {
  flex: none;
  width: 1.15em;
  height: 1.15em;
  color: #2f6fe0;
}

.flow-step p {
  margin: clamp(5px, 0.7vh, 8px) 0 0;
  color: #66788f;
  font-size: clamp(12.5px, 0.92vw, 15px);
  line-height: 1.72;
  text-wrap: pretty;
}

#capabilities .benefits {
  margin-top: 20px;
}

#capabilities article {
  padding: 0 20px 20px;
  background: white;
  border: 1px solid #dfe9fa;
  border-radius: 14px;
}

.note,
.rows .note {
  text-align: center;
  color: #245597;
  margin: 22px auto 0;
  line-height: 1.8;
}

.faq-list .row-head {
  padding-block: clamp(12px, 1.8vh, 20px);
}

.advantages {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(32px, 4vw, 72px);
  width: 100%;
  max-width: 1440px;
  margin-top: clamp(20px, 3vh, 40px);
}

.advantages strong {
  display: block;
  margin-bottom: 6px;
  color: #165cc9;
}



@media (max-width: 900px) {
  .brand-orbit {
    display: none;
  }

  .flow {
    width: 100%;
    margin-inline: 0;
  }

  .advantages {
    grid-template-columns: 1fr;
  }

  /* 移动端：回流线收起，五环改为胶囊序列，卡片单列排布 */
  .flow-rail {
    display: none;
  }

  .flow-stages {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 8px;
  }

  .flow-stages li {
    justify-content: flex-start;
    gap: 8px;
    padding: 5px 14px 5px 5px;
    border: 1px solid #e4eefb;
    border-radius: 999px;
    background: #fff;
  }

  .flow-stages h3 {
    font-size: 15px;
  }

  .flow-tile {
    width: 32px;
    height: 32px;
    border: 0;
    border-radius: 50%;
    background: #edf4ff;
    box-shadow: none;
  }

  .flow-tile svg {
    width: 18px;
    height: 18px;
  }

  .flow-arrow {
    display: none;
  }

  .flow-cards {
    grid-template-columns: 1fr;
    gap: 12px;
    margin-top: 16px;
  }

  .flow-cards article {
    padding: 16px 18px;
  }

  .flow-step-title {
    font-size: 15px;
  }

  .flow-step p {
    font-size: 14px;
  }
}

@media (min-width: 601px) and (max-width: 900px) {
  .flow-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
