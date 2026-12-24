<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  OfficeBuilding, ShoppingBag, FirstAidKit, Reading, Shop, Suitcase,
  Monitor, ChatDotRound, User, VideoPlay, Calendar, Refresh, EditPen, CircleCheck,
  Promotion, Tickets, Phone, Clock, Location, Film, Timer, Postcard, ChatLineRound, Service
} from '@element-plus/icons-vue'
import { clouds } from '../../data/products'
import SiteFooter from '../../layout/SiteFooter.vue'
import { scenes, sectors } from './scenes'

const phaseIcons = {
  global: [Calendar, Location, ChatLineRound],
  operator: [Service, Monitor, Tickets, CircleCheck],
  public: [Calendar, EditPen, CircleCheck, ChatLineRound]
}
const flowIcons = {
  operator: [
    [Tickets, User, CircleCheck], [Monitor, OfficeBuilding, Calendar],
    [Tickets, OfficeBuilding, Timer], [Postcard, Tickets, CircleCheck]
  ],
  public: [
    [Tickets, Calendar, CircleCheck], [Reading, EditPen, CircleCheck],
    [EditPen, User, Tickets], [ChatDotRound, User, Refresh]
  ],
  global: [
    [Tickets, EditPen, Monitor],
    [ChatDotRound, Monitor, Postcard],
    [Phone, Tickets, CircleCheck]
  ]
}
const pages = [['solutions-hero', '行业总览'], ...scenes.flatMap(s => [
  [s.id, s.name], [s.id + '-flow', s.flowTitle]
]), ['industries', '更多行业'], ['solution-contact', '方案咨询']]
const preview = ref(scenes[0])
const selected = ref([0, 0, 0])
const records = computed(() => scenes.map((s, i) => s.steps[selected.value[i]]))

const route = useRoute()
const sector = ref(sectors.find(item => item.id === route.query.sector) ?? sectors[0])
const industryIcons = [OfficeBuilding, ShoppingBag, FirstAidKit, Reading, Shop, Suitcase]
const processIcons = {
  manufacturing: [Monitor, ChatDotRound, User],
  retail: [VideoPlay, Calendar, Refresh],
  healthcare: [EditPen, CircleCheck, Promotion],
  education: [Tickets, Phone, Clock],
  local: [Location, Film, Timer],
  business: [Postcard, ChatLineRound, Service]
}
const catalog = new Map(clouds.flatMap(cloud => cloud.products.map(product =>
  [product.name, { ...product, cloud: cloud.id }])))
const recommended = computed(() => sector.value.products.map(name => catalog.get(name)))
const current = ref(0)
const menu = ref(false)
const expanded = ref(false)
let previewTimer
let heroObserver
let heroVisible = false
function restartPreviewTimer() {
  clearInterval(previewTimer)
  if (!heroVisible || document.hidden) return
  previewTimer = setInterval(() => {
    const index = scenes.findIndex(s => s.id === preview.value.id)
    preview.value = scenes[(index + 1) % scenes.length]
  }, 3000)
}
function selectPreview(scene) {
  preview.value = scene
  restartPreviewTimer()
}
function updatePage() {
  current.value = pages.reduce((active, [id], i) =>
    document.getElementById(id)?.getBoundingClientRect().top <= innerHeight / 2 ? i : active, 0)
}
onMounted(() => {
  updatePage()
  heroObserver = new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting
    restartPreviewTimer()
  })
  heroObserver.observe(document.getElementById('solutions-hero'))
  document.addEventListener('visibilitychange', restartPreviewTimer)
  window.addEventListener('scroll', updatePage, { passive: true })
})
onUnmounted(() => {
  heroObserver.disconnect()
  document.removeEventListener('visibilitychange', restartPreviewTimer)
  clearInterval(previewTimer)
  window.removeEventListener('scroll', updatePage)
})
</script>

<template>
  <nav class="progress-sol" aria-label="本页目录" :class="{ open: menu }">
    <button :aria-expanded="menu" @pointerenter="$event.pointerType === 'mouse' && (menu = true)"
      @click="menu = !menu">本页目录</button>
    <RouterLink v-for="([id, name], i) in pages" :key="id" :to="'#' + id"
      :aria-current="current === i ? 'location' : undefined" @click="menu = false">
      <span>{{ name }}</span> 0{{ i + 1 }}
    </RouterLink>
  </nav>
  <section id="solutions-hero" class="panel night">
    <div class="hero-photo" aria-hidden="true">
      <Transition name="hero-fade">
        <div :key="preview.id" class="hero-photo-img"
          :style="{ backgroundImage: 'url(/website/' + preview.image + '.webp)' }"></div>
      </Transition>
    </div>
    <div class="wrap">
      <small class="sec-tag">INDUSTRY SOLUTIONS</small>
      <h1 class="page-banner-title">深入行业场景，释放 AI 增长价值</h1>
      <div class="heading-rule" aria-hidden="true"></div>
      <p class="page-banner-desc">新熙科技依托三大业务云，将 AI 搜索优化、智能内容生产与经营分析融入企业日常工作，帮助团队拓展市场、管控成本、统一对外信息。</p>
      <RouterLink v-for="(s, i) in scenes" :key="s.id" :to="'#' + s.id" class="entry"
        :class="{ chosen: preview.id === s.id }" @mouseenter="selectPreview(s)" @focus="selectPreview(s)">
        <small>0{{ i + 1 }}</small>
        <div>{{ s.name }}<div class="entry-value">{{ s.value }}</div>
        </div>
      </RouterLink>
      <RouterLink class="next" to="#industries">更多行业应用 ↓</RouterLink>
    </div>
  </section>

  <template v-for="(s, i) in scenes" :key="s.id">
    <section :id="s.id" class="panel overview" :class="{ night: s.id === 'operator' }">
      <div class="wrap">
        <div class="industry-heading">
          <small class="sec-tag">{{ s.tag }}</small>
          <h2>{{ s.title }}<em>{{ s.focus }}</em></h2>
          <div class="heading-rule" aria-hidden="true"></div>
          <p class="overview-copy">{{ s.overview }}</p>
        </div>
        <div class="overview-grid">
          <div class="pain-list">
            <h3>四大核心痛点</h3>
            <ul>
              <li v-for="pain in s.pains" :key="pain">{{ pain }}</li>
            </ul>
          </div>
          <div class="capabilities">
            <h3>{{ s.capabilities.length === 5 ? '五' : '四' }}大解决能力</h3>
            <dl>
              <div v-for="[name, detail] in s.capabilities" :key="name">
                <dt>{{ name }}</dt>
                <dd>{{ detail }}</dd>
              </div>
            </dl>
          </div>
        </div>
        <RouterLink class="next" :to="'#' + s.id + '-flow'">了解{{ s.flowTitle }} ↓</RouterLink>
      </div>
    </section>
    <section :id="s.id + '-flow'" class="panel" :class="{ night: s.id === 'operator', example: s.id !== 'global' }">
      <div class="wrap">
        <div class="industry-heading">
          <small class="sec-tag">BUSINESS WORKFLOW</small>
          <h2>{{ s.flowTitle }}</h2>
          <div class="heading-rule" aria-hidden="true"></div>
          <p v-if="s.intro" class="solution-intro">{{ s.intro }}</p>
          <p v-else class="export-intro">让海外买家找到合适的产品，让销售团队跟进每一条询盘。</p>
        </div>
        <div class="industry-board">
          <div class="industry-menu" role="group" :aria-label="s.name + '业务环节'">
            <button v-for="(phase, j) in s.steps" :key="phase.name" :aria-pressed="selected[i] === j"
              @pointerenter="$event.pointerType === 'mouse' && (selected[i] = j)" @click="selected[i] = j">
              <component :is="phaseIcons[s.id][j]" aria-hidden="true" />{{ phase.name }}
            </button>
          </div>
          <div class="industry-story" aria-live="polite">
            <h3>{{ records[i].title }}</h3>
            <p>{{ records[i].copy }}</p>
            <div v-if="records[i].tools" class="export-tools">相关产品与能力　{{ records[i].tools }}</div>
            <ol class="industry-flow" aria-label="业务流程">
              <li v-for="(step, j) in records[i].flow" :key="step">
                <component :is="flowIcons[s.id][selected[i]][j]" aria-hidden="true" />
                {{ step }}
              </li>
            </ol>
            <div class="actions">
              <RouterLink class="btn btn-primary" :to="'/contact.html?solution=' + s.id + '#book'">{{ s.consult }} →
              </RouterLink>
              <RouterLink class="btn" :to="s.link">{{ s.more }} ↗</RouterLink>
            </div>
          </div>
        </div>
      </div>
      <RouterLink class="next wrap" :to="'#' + pages[2 * i + 3][0]">{{ pages[2 * i + 3][1] }} ↓</RouterLink>
    </section>
  </template>

  <section id="industries" class="panel night">
    <div class="wrap">
      <div class="industry-heading">
        <small class="sec-tag">MORE INDUSTRIES</small>
        <h2>深耕多元行业，探索更多增长可能</h2>
      </div>
      <div class="industry-board">
        <div class="industry-menu" role="group" aria-label="选择行业">
          <button v-for="(item, j) in sectors" :key="item.id" :aria-pressed="item.id === sector.id"
            @pointerenter="$event.pointerType === 'mouse' && (sector = item)" @click="sector = item">
            <component :is="industryIcons[j]" aria-hidden="true" />{{ item.name }}
          </button>
        </div>
        <div class="industry-story" aria-live="polite">
          <h3>{{ sector.title }}</h3>
          <p>{{ sector.intro }}</p>
          <div class="sector-pairs">
            <table>
              <thead>
                <tr>
                  <th scope="col">行业痛点</th>
                  <th scope="col">解决能力</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="[pain, ability] in sector.pairs" :key="pain">
                  <th scope="row">{{ pain }}</th>
                  <td>{{ ability }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ol class="industry-flow" :aria-label="sector.name + '业务流程'">
            <li v-for="(step, j) in sector.flow" :key="step">
              <component :is="processIcons[sector.id][j]" aria-hidden="true" />
              {{ step }}
            </li>
          </ol>
          <div class="actions">
            <RouterLink class="btn btn-primary" :to="'/contact.html?sector=' + sector.id + '#book'">咨询行业方案 →
            </RouterLink>
            <RouterLink class="btn btn-outline-light"
              :to="'/products.html?sector=' + sector.id + '#' + recommended[0].cloud">
              查看相关产品</RouterLink>
          </div>
        </div>
        <aside class="industry-products">
          <h4>推荐产品组合</h4>
          <RouterLink v-for="product in recommended" :key="product.code"
            :to="'/products.html?sector=' + sector.id + '#' + product.cloud">
            <b>{{ product.name }} ↗</b>
            <span>{{product.tags.filter(tag => !tag.includes("+")).slice(0, 2).join(' · ')}}</span>
          </RouterLink>
        </aside>
      </div>
      <RouterLink class="next" to="#solution-contact">方案咨询 ↓</RouterLink>
    </div>
  </section>

  <section id="solution-contact" class="panel night">
    <div class="consult">
      <small class="sec-tag">SOLUTION CONSULTATION</small>
      <h2>为您的行业，定制合适的解决方案</h2>
      <div class="heading-rule" aria-hidden="true"></div>
      <p>告诉我们您的业务流程和最想改善的环节，一起找到合适的产品与实施方式。</p>
      <div class="actions">
        <RouterLink class="btn btn-primary cta-swap" to="/contact.html?topic=solutions#book">
          <span class="cta-label">
            <span class="cta-idle">定制解决方案 →</span>
            <span class="cta-hover" aria-hidden="true">联系我们</span>
          </span>
        </RouterLink>
        <RouterLink class="btn btn-ghost" to="/cases.html">查看客户案例 →</RouterLink>
      </div>
    </div>
    <button class="footer-toggle" :aria-expanded="expanded"
      @pointerenter="$event.pointerType === 'mouse' && (expanded = true)" @click="expanded = !expanded">
      {{ expanded ? '收起网站导航 −' : '展开网站导航 +' }}
    </button>
    <SiteFooter :class="{ compact: !expanded }" />
  </section>
</template>

<style scoped src="./solutions.css"></style>
