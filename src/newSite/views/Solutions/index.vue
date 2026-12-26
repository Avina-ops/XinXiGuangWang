<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  OfficeBuilding, ShoppingBag, FirstAidKit, Reading, Shop, Suitcase,
  Search, Monitor, ChatDotRound, User, Calendar, Refresh, EditPen, CircleCheck,
  Promotion, Tickets, Phone, Location, Timer, Postcard, ChatLineRound, Service
} from '@element-plus/icons-vue'
import { catalog } from '../../data/products'
import SiteFooter from '../../layout/SiteFooter.vue'
import { filters as caseFilters } from '../Cases/cases'
import { scenes, sectors } from './scenes'

const phaseIcons = {
  global: [Monitor, Search, Location, ChatLineRound],
  operator: [Service, Monitor, Tickets, CircleCheck, Promotion],
  public: [Calendar, EditPen, CircleCheck, ChatLineRound]
}
const flowIcons = {
  operator: [
    [Tickets, User, CircleCheck], [Monitor, OfficeBuilding, Calendar],
    [Tickets, OfficeBuilding, Timer], [Postcard, Tickets, CircleCheck], [User, Promotion, Monitor]
  ],
  public: [
    [Tickets, Calendar, CircleCheck], [Reading, EditPen, CircleCheck],
    [EditPen, User, Tickets], [ChatDotRound, User, Refresh]
  ],
  global: [
    [Tickets, EditPen, Monitor],
    [OfficeBuilding, EditPen, Calendar],
    [ChatDotRound, Monitor, Postcard],
    [Phone, Tickets, CircleCheck]
  ]
}
const selected = ref(scenes.map(() => 0))
const records = computed(() => scenes.map((s, i) => s.steps[selected.value[i]]))

const route = useRoute()
const sector = ref(sectors[0])
watch(() => route.query.sector, id => {
  sector.value = sectors.find(item => item.id === id) ?? sectors[0]
}, { immediate: true })
const hasCases = computed(() => caseFilters.some(filter => filter.sector === sector.value.id))
const industryIcons = [OfficeBuilding, ShoppingBag, FirstAidKit, Reading, Shop, Suitcase]
const productsByName = new Map(catalog.map(product => [product.name, product]))
const recommended = computed(() => sector.value.products.map(name => productsByName.get(name)))
const expanded = ref(false)
</script>

<template>
  <section id="solutions-hero" class="panel night brand-hero">
    <div class="hero-photo" aria-hidden="true">
      <div class="hero-photo-img" :style="{ backgroundImage: 'url(/website/' + scenes[2].image + '.webp)' }"></div>
    </div>
    <svg class="hero-network" viewBox="0 0 640 440" aria-hidden="true">
      <defs>
        <radialGradient id="hero-node-glow">
          <stop offset="0" stop-color="#e6f4ff" stop-opacity=".9" />
          <stop offset=".38" stop-color="#8fc2ff" stop-opacity=".32" />
          <stop offset="1" stop-color="#5f9dff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#b7d5ff" stroke-opacity=".2">
        <path
          d="M96 236 38 152M96 236 152 132M96 236 214 64M96 236 268 176M96 236 198 302M96 236 122 358M96 236 300 268M38 152 28 64M152 132 214 64M118 38 214 64M214 64 330 96M330 96 392 46M392 46 470 116M470 116 596 74M268 176 420 212M420 212 540 190M420 212 438 300M438 300 596 286M300 268 420 212M300 268 352 348M352 348 500 382M500 382 596 286M198 302 250 392M250 392 352 348M122 358 250 392" />
      </g>
      <g class="hero-node-halo" fill="url(#hero-node-glow)">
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
    <div class="wrap">
      <small class="sec-tag reveal">INDUSTRY SOLUTIONS</small>
      <h1 class="page-banner-title reveal">让 AI 走进业务现场<br>解决企业真正关心的问题</h1>
      <div class="heading-rule" aria-hidden="true"></div>
      <p class="page-banner-desc reveal">从帮助中国制造企业寻找海外买家，到帮助通信运营商算清每一笔 AI 成本，再到守护政企机构对外发布的信息准确性。我们将 AI
        融入企业每天都在发生的业务，让技术带来切实的改变。</p>
      <div class="banner-actions">
        <RouterLink class="btn btn-lg btn-primary" to="#global">探索行业方案</RouterLink>
        <RouterLink class="btn btn-lg btn-outline-light" to="/contact.html?topic=solutions#book">咨询解决方案</RouterLink>
      </div>
    </div>
  </section>

  <template v-for="(s, i) in scenes" :key="s.id">
    <section :id="s.id" class="panel overview" :class="{ night: s.id === 'operator' }">
      <div class="wrap">
        <div class="industry-heading reveal">
          <small class="sec-tag">{{ s.name }} · {{ s.tag }}</small>
          <h2>{{ s.title }}<em>{{ s.focus }}</em></h2>
          <div class="heading-rule" aria-hidden="true"></div>
          <p class="overview-copy">{{ s.overview }}</p>
        </div>
        <div class="overview-grid">
          <div class="pain-list reveal">
            <h3>行业痛点</h3>
            <ul>
              <li v-for="pain in s.pains" :key="pain">{{ pain }}</li>
            </ul>
          </div>
          <div class="capabilities reveal">
            <h3>核心解决能力</h3>
            <dl>
              <div v-for="[name, detail] in s.capabilities" :key="name">
                <dt>{{ name }}</dt>
                <dd>{{ detail }}</dd>
              </div>
            </dl>
          </div>
        </div>
        <RouterLink class="next" :to="'#' + s.id + '-flow'">{{ s.next }} ↓</RouterLink>
      </div>
    </section>
    <section :id="s.id + '-flow'" class="panel" :class="{ night: s.id === 'operator', example: s.id !== 'global' }">
      <div class="wrap">
        <div class="industry-heading reveal">
          <small class="sec-tag">{{ s.flowTag }}</small>
          <h2>{{ s.flowTitle }}</h2>
          <div class="heading-rule" aria-hidden="true"></div>
          <p :class="s.id === 'global' ? 'export-intro' : 'solution-intro'">{{ s.intro }}</p>
        </div>
        <div class="industry-board reveal">
          <div class="industry-menu" role="group" :aria-label="s.name + '业务环节'">
            <button v-for="(phase, j) in s.steps" :key="phase.name" :aria-pressed="selected[i] === j"
              @click="selected[i] = j">
              <component :is="phaseIcons[s.id][j]" aria-hidden="true" />{{ phase.name }}
            </button>
          </div>
          <div class="industry-story" aria-live="polite">
            <h3>{{ records[i].title }}</h3>
            <p>{{ records[i].copy }}</p>
            <ol class="industry-flow" aria-label="业务流程">
              <li v-for="(step, j) in records[i].flow" :key="step">
                <component :is="flowIcons[s.id][selected[i]][j]" aria-hidden="true" />
                {{ step }}
              </li>
            </ol>
            <dl class="phase-facts">
              <dt>相关产品与能力</dt>
              <dd>{{ records[i].tools }}</dd>
              <dt>主要交付成果</dt>
              <dd>{{ records[i].delivery }}</dd>
            </dl>
            <div class="actions">
              <RouterLink class="btn btn-primary" :to="'/contact.html?topic=solutions&solution=' + s.id + '#book'">{{
                s.consult }} →
              </RouterLink>
              <RouterLink class="btn" :to="s.link">{{ s.more }} ↗</RouterLink>
            </div>
          </div>
        </div>
      </div>
      <RouterLink class="next wrap" :to="'#' + (scenes[i + 1]?.id ?? 'industries')">
        {{ scenes[i + 1]?.name ?? '更多行业' }} ↓
      </RouterLink>
    </section>
  </template>

  <section id="industries" class="panel night">
    <div class="wrap">
      <div class="industry-heading reveal">
        <small class="sec-tag">INDUSTRY APPLICATIONS</small>
        <h2>更多行业，更多 AI 应用可能</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="solution-intro">从工业品销售到连锁门店运营，从健康科普到教育招生，了解 AI 如何参与获客、内容生产和客户管理。</p>
      </div>
      <div class="industry-board reveal">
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
                  <th scope="col">行业需求</th>
                  <th scope="col">解决方式</th>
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
          <div class="actions">
            <RouterLink class="btn btn-primary" :to="'/contact.html?topic=solutions&sector=' + sector.id + '#book'">
              咨询行业方案
              →
            </RouterLink>
            <RouterLink v-if="hasCases" class="btn btn-outline-light"
              :to="{ path: '/cases.html', query: { sector: sector.id }, hash: '#applications' }">查看行业案例 →</RouterLink>
            <RouterLink v-else class="btn btn-outline-light"
              :to="'/products.html?sector=' + sector.id + '#product-' + recommended[0].icon">
              查看相关产品</RouterLink>
          </div>
        </div>
        <aside class="industry-products reveal">
          <h4>推荐产品组合</h4>
          <RouterLink v-for="product in recommended" :key="product.code"
            :to="'/products.html?sector=' + sector.id + '#product-' + product.icon">
            <b>{{ product.name }} ↗</b>
            <span>{{product.tags.filter(tag => !tag.includes("+")).slice(0, 2).join(' · ')}}</span>
          </RouterLink>
        </aside>
      </div>
      <RouterLink class="next" to="#solution-contact">方案咨询 ↓</RouterLink>
    </div>
  </section>

  <section id="solution-contact" class="panel night">
    <div class="consult reveal">
      <small class="sec-tag">SOLUTION CONSULTATION</small>
      <h2>从您最想解决的问题开始</h2>
      <div class="heading-rule" aria-hidden="true"></div>
      <p>无论是拓展海外市场、优化 AI 服务经营，还是提升对外传播的可信度，我们都愿意从您的实际业务出发，结合现有系统与发展目标，共同规划适合企业的解决方案。</p>
      <div class="actions">
        <RouterLink class="btn btn-primary cta-swap" to="/contact.html?topic=solutions#book">
          <span class="cta-label">
            <span class="cta-idle">咨询解决方案 →</span>
            <span class="cta-hover" aria-hidden="true">联系我们</span>
          </span>
        </RouterLink>
        <RouterLink class="btn btn-ghost" to="/cases.html">查看客户案例 →</RouterLink>
      </div>
    </div>
    <div class="footer-area" @pointerleave="$event.pointerType === 'mouse' && (expanded = false)">
      <button class="footer-toggle" :aria-expanded="expanded"
        @pointerenter="$event.pointerType === 'mouse' && (expanded = true)" @click="expanded = !expanded">
        {{ expanded ? '收起网站导航 −' : '展开网站导航 +' }}
      </button>
      <SiteFooter :class="{ compact: !expanded }" />
    </div>
  </section>
</template>

<style scoped src="./solutions.css"></style>
