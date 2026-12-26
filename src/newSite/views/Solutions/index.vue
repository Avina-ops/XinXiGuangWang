<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  OfficeBuilding, ShoppingBag, FirstAidKit, Reading, Shop, Suitcase,
} from '@element-plus/icons-vue'
import { catalog } from '../../data/products'
import SiteFooter from '../../layout/SiteFooter.vue'
import { cases } from '../Cases/cases'
import { scenes, sectors } from './scenes'

const stories = [...cases].sort((a, b) => a.displayOrder - b.displayOrder)
const active = ref(null)
function closeScene(id) {
  if (active.value === id) active.value = null
}

const route = useRoute()
const sector = ref(sectors[0])
watch(() => route.query.sector, id => {
  sector.value = sectors.find(item => item.id === id) ?? sectors[0]
}, { immediate: true })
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
      <p class="page-banner-desc reveal">从海外询盘跟进到门店营销，从 AI 服务计费到政策解读，看看不同团队如何用 AI 处理日常业务。</p>
      <div class="banner-actions">
        <RouterLink class="btn btn-lg btn-primary" to="#applications">查看客户案例</RouterLink>
        <RouterLink class="btn btn-lg btn-outline-light" to="/contact.html?topic=solutions#book">咨询解决方案</RouterLink>
      </div>
    </div>
  </section>

  <section id="applications" class="panel stories">
    <div class="wrap">
      <header class="case-heading reveal">
        <small class="sec-tag">CUSTOMER STORIES</small>
        <h2>客户案例</h2>
        <div class="heading-rule" aria-hidden="true"></div>
      </header>
      <div class="story-grid">
        <article v-for="item in stories" :key="item.displayOrder" class="story reveal">
          <div class="client" :style="{ color: item.color }">
            <component :is="item.icon" aria-hidden="true" />{{ item.clientType }}
          </div>
          <h3>{{ item.headline }}</h3>
          <p>{{ item.summary }}</p>
        </article>
      </div>
    </div>
  </section>

  <section id="classics" class="panel classics">
    <div class="wrap">
      <header class="case-heading reveal">
        <small class="sec-tag">FEATURED CASES</small>
        <h2>经典案例</h2>
        <div class="heading-rule" aria-hidden="true"></div>
      </header>
      <div class="classic-grid">
        <button v-for="scene in scenes" :key="scene.id" :id="scene.id" type="button" class="classic"
          :aria-expanded="active === scene.id" @pointerenter="$event.pointerType === 'mouse' && (active = scene.id)"
          @pointerleave="$event.pointerType === 'mouse' && closeScene(scene.id)"
          @click="active = active === scene.id ? null : scene.id" @blur="closeScene(scene.id)"
          @keydown.esc="closeScene(scene.id)">
          <img :src="'/website/' + scene.image + '.webp'" alt="" loading="lazy" />
          <strong>{{ scene.name }}</strong>
          <span class="brief" :aria-hidden="active === scene.id">{{ scene.value }}</span>
          <span class="details" :aria-hidden="active !== scene.id">
            <b>行业痛点</b>{{ scene.pains.join('；') }}。
            <b>核心解决能力</b>{{scene.capabilities.map(([name]) => name).join(' · ')}}
            <b>业务流程</b>{{scene.steps.map(step => step.name).join(' → ')}}
          </span>
          <span class="hint">{{ active === scene.id ? '收起详情 −' : '查看详情 ＋' }}</span>
        </button>
      </div>
    </div>
  </section>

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
            <RouterLink class="btn btn-outline-light"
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
        <RouterLink class="btn btn-ghost" to="#applications">查看客户案例 →</RouterLink>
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
