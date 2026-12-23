<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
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
const fairIcons = [
  [Tickets, EditPen, Monitor],
  [ChatDotRound, Monitor, Postcard],
  [Phone, Tickets, CircleCheck]
]
const pages = [['solutions-hero', '行业总览'], ...scenes.map(s => [s.id, s.name]), ['industries', '更多行业'], ['solution-contact', '方案咨询']]
const preview = ref(scenes[0])
const selected = ref([0, 3, 1])
const records = computed(() => scenes.map((s, i) => s.steps[selected.value[i]]))
const question = ref(false)
const sector = ref(sectors[0])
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
const recommended = computed(() => sector.value[3].split('、').map(name => catalog.get(name)))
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
function showQuestion(i) {
  selected.value[i] = 1;
  question.value = true;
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
      <small class="sec-tag">SOLUTIONS</small>
      <h1 class="page-banner-title">行业解决方案</h1>
      <p class="page-banner-desc">新熙科技以三大业务云为基础，帮助制造企业开拓海外市场、运营商管控 AI 成本、政企机构开展可信传播。</p>
      <RouterLink v-for="(s, i) in scenes" :key="s.id" :to="'#' + s.id" class="entry"
        :class="{ chosen: preview.id === s.id }" @mouseenter="selectPreview(s)" @focus="selectPreview(s)">
        <small>0{{ i + 1 }}</small>{{ s.name }} <span>{{ s.material }}</span> ↘
      </RouterLink>
      <RouterLink class="next" to="#industries">更多行业应用 ↓</RouterLink>
    </div>
  </section>

  <section v-for="(s, i) in scenes" :id="s.id" :key="s.id" class="panel"
    :class="{ night: s.id === 'operator', example: s.id !== 'global' }">
    <div class="wrap">
      <div class="industry-heading">
        <small class="sec-tag">{{ s.tag }}</small>
        <h2>{{ s.title }}<em>{{ s.focus }}</em></h2>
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
          <template v-if="s.id === 'global'">
            <ol class="industry-flow" aria-label="业务流程">
              <li v-for="(step, j) in records[i].flow" :key="step">
                <component :is="fairIcons[selected[i]][j]" aria-hidden="true" />
                {{ step }}
              </li>
            </ol>
          </template>
          <template v-else>
            <div class="paper">
              <header>
                {{ s.id === 'operator' ? '模拟业务数据 · 06 月账期 · AI-0618' : '虚构示例文件' }}
                <button v-if="s.id === 'operator'" @pointerenter="$event.pointerType === 'mouse' && (selected[i] = 1)"
                  @click="selected[i] = selected[i] === 1 ? 3 : 1">
                  {{ selected[i] === 1 ? '返回 BSS 对账' : '追溯本笔费用' }} →
                </button>
                <button v-else @pointerenter="$event.pointerType === 'mouse' && (showQuestion(i))"
                  @click="question = selected[i] !== 1 || !question; selected[i] = 1">
                  {{ selected[i] === 1 && question ? '查看企业申报指南' : '查看公众问答' }} →
                </button>
              </header>
              <div class="pair">
                <article><strong>{{ records[i].source }}</strong>{{ records[i].detail }}</article>
                <article v-if="s.id === 'public' && selected[i] === 1 && question">
                  <strong>公众问答</strong>个人可以申报吗？<br>第三条规定，申报主体为园区企业。
                </article>
                <article v-else><strong>{{ records[i].result }}</strong>{{ records[i].summary }}</article>
              </div>
            </div>
          </template>
          <div class="actions">
            <RouterLink class="btn btn-primary" :to="'/contact.html?solution=' + s.id + '#book'">{{ s.consult }} →
            </RouterLink>
            <RouterLink class="btn" :to="s.link">{{ s.more }} ↗</RouterLink>
          </div>
        </div>
      </div>
    </div>
    <RouterLink class="next wrap" :to="'#' + pages[i + 2][0]">{{ pages[i + 2][1] }} ↓</RouterLink>
  </section>

  <section id="industries" class="panel night">
    <div class="wrap">
      <div class="industry-heading">
        <small class="sec-tag">MORE INDUSTRIES</small>
        <h2>深耕多元行业，探索更多增长可能</h2>
      </div>
      <div class="industry-board">
        <div class="industry-menu" role="group" aria-label="选择行业">
          <button v-for="(item, j) in sectors" :key="item[0]" :aria-pressed="item[0] === sector[0]"
            @pointerenter="$event.pointerType === 'mouse' && (sector = item)" @click="sector = item">
            <component :is="industryIcons[j]" aria-hidden="true" />{{ item[1] }}
          </button>
        </div>
        <div class="industry-story" aria-live="polite">
          <h3>{{ sector[1] }}解决方案</h3>
          <p>{{ sector[2] }}</p>
          <ol class="industry-flow" :aria-label="sector[4] + '示例'">
            <li v-for="(step, j) in sector[5].split(' → ')" :key="step">
              <component :is="processIcons[sector[0]][j]" aria-hidden="true" />
              {{ step }}
            </li>
          </ol>
          <div class="actions">
            <RouterLink class="btn btn-primary" :to="'/contact.html?sector=' + sector[0] + '#book'">咨询行业方案 →
            </RouterLink>
            <RouterLink class="btn btn-outline-light" :to="'/products.html?sector=' + sector[0] + '#' + sector[6]">
              查看相关产品</RouterLink>
          </div>
        </div>
        <aside class="industry-products">
          <h4>推荐产品组合</h4>
          <RouterLink v-for="product in recommended" :key="product.code"
            :to="'/products.html?sector=' + sector[0] + '#' + product.cloud">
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
