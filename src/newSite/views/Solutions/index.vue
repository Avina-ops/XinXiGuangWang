<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  OfficeBuilding, ShoppingBag, FirstAidKit, Reading, Shop, Suitcase,
} from '@element-plus/icons-vue'
import { catalog } from '../../data/products'
import SiteFooter from '../../layout/SiteFooter.vue'
import { cases, filters } from '../Cases/cases'
import { scenes, sectors } from './scenes'

const route = useRoute()
const sector = ref(sectors[0])
const context = ref({})
const selectedName = computed(() => context.value.project
  || scenes.find(s => s.id === context.value.solution)?.name
  || sectors.find(s => s.id === context.value.sector)?.name)
const selection = ref(Object.fromEntries(scenes.map(scene => [scene.id, 0])))
const combo = ref(null)
const expanded = ref(false)
const filter = ref(filters[0].name)
const stories = computed(() => cases.filter(item => filter.value === filters[0].name || item.industry === filter.value))
const industryIcons = [OfficeBuilding, ShoppingBag, FirstAidKit, Reading, Shop, Suitcase]
const productsByName = new Map(catalog.map(product => [product.name, product]))
const recommended = computed(() => sector.value.products.map(name => productsByName.get(name)))

function chooseSector(item) {
  sector.value = item
  context.value = { sector: item.id }
}
function chooseAbility(scene, i) {
  selection.value[scene.id] = i
  context.value = { solution: scene.id }
}
function projectContext(item) {
  const { sector, solution } = filters.find(entry => entry.name === item.industry)
  return { sector, solution, project: item.headline }
}
function contact(details, topic = 'solutions') {
  const mode = topic === 'demo' ? { intent: 'demo' } : { topic }
  return { path: '/contact.html', query: { ...details, ...mode }, hash: '#book' }
}
function productLink(product) {
  return { path: '/products.html', query: { sector: sector.value.id }, hash: '#product-' + product.icon }
}
watch(() => route.fullPath, () => {
  const scene = scenes.find(item => '#' + item.id === route.hash)
  const item = sectors.find(entry => entry.id === route.query.sector)
  const project = cases.find(entry => entry.headline === route.query.project)
  if (route.hash === '#solution-contact' && project) context.value = projectContext(project)
  else if (scene) context.value = { solution: scene.id }
  else if (item && route.hash === '#industries') chooseSector(item)
  else context.value = {}
}, { immediate: true })
</script>

<template>
  <section id="solutions-hero" class="panel night brand-hero">
    <div class="hero-photo" aria-hidden="true">
      <img class="hero-photo-img" src="./industry-scenes.svg" alt="">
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
      <h1 class="page-banner-title reveal">面向千行百业的<br>智能增长解决方案</h1>
      <div class="heading-rule" aria-hidden="true"></div>
      <p class="page-banner-desc reveal">立足全球视野与本土实践，新熙融合人工智能、营销科技与行业经验，面向不同行业的经营特点与发展需求，提供从市场拓展、品牌建设到客户经营与业务管理的数智化解决方案。
      </p>
      <div class="banner-actions">
        <RouterLink class="btn btn-lg btn-primary" to="#classics">探索行业解决方案</RouterLink>
        <RouterLink class="btn btn-lg btn-outline-light" to="/contact.html?topic=solutions#book">咨询解决方案</RouterLink>
      </div>
    </div>
  </section>

  <section id="classics" class="panel classics">
    <div class="wrap">
      <header class="case-heading reveal">
        <small class="sec-tag">INDUSTRY OVERVIEW</small>
        <h2>多元行业需求，一体化智能解决方案</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="solution-intro">从全球市场拓展到本土业务经营，从品牌传播到客户服务，新熙将产品能力与行业专业知识相结合，为不同领域、不同发展阶段的企业提供适配业务需求的解决方案。</p>
      </header>
      <div class="classic-grid">
        <RouterLink v-for="scene in scenes" :key="scene.id" :to="'#' + scene.id" class="overview-link reveal">
          <img :src="'/website/' + scene.image + '.webp'" alt="" loading="lazy">
          <h3>{{ scene.name }}</h3>
          <p>{{ scene.direction }}</p>
          <strong>{{ scene.action }} →</strong>
        </RouterLink>
      </div>
      <nav class="shortcuts" aria-label="更多行业入口">
        <RouterLink v-for="item in sectors" :key="item.id" :to="{ query: { sector: item.id }, hash: '#industries' }"
          @click="chooseSector(item)">{{ item.name }} ↗</RouterLink>
      </nav>
    </div>
  </section>

  <section v-for="scene in scenes" :key="scene.id" :id="scene.id" class="panel featured"
    :class="{ night: scene.id === 'operator' }">
    <div class="wrap">
      <header class="case-heading reveal">
        <small class="sec-tag">{{ scene.name }}</small>
        <h2>{{ scene.title }}</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="solution-intro">{{ scene.intro }}</p>
      </header>
      <div class="feature-body">
        <div class="diagram reveal" :style="{ backgroundImage: 'url(/website/' + scene.image + '.webp)' }">
          <div :key="selection[scene.id]" aria-live="polite">
            <strong>{{ scene.abilities[selection[scene.id]].name }}</strong>
            <ol>
              <li v-for="step in scene.abilities[selection[scene.id]].flow" :key="step">{{ step }}</li>
            </ol>
            <p>{{ scene.abilities[selection[scene.id]].delivery }}</p>
          </div>
        </div>
        <div class="abilities reveal">
          <div v-for="(ability, i) in scene.abilities" :key="ability.name">
            <button type="button" :aria-expanded="selection[scene.id] === i" :aria-controls="scene.id + i"
              @click="chooseAbility(scene, i)">
              <span>0{{ i + 1 }}</span>{{ ability.name }}
              <span aria-hidden="true">{{ selection[scene.id] === i ? '−' : '+' }}</span>
            </button>
            <div class="expand-panel" :inert="selection[scene.id] !== i">
              <div class="expand-clip" :id="scene.id + i">
                <p><b>行业挑战</b>{{ ability.challenge }}</p>
                <p><b>解决方式</b>{{ ability.solution }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="value-bar">
        <div><strong>{{scene.abilities.map(item => item.name).join(' → ')}}</strong>{{ scene.value }}</div>
        <RouterLink class="btn btn-primary" :to="contact({ solution: scene.id })">咨询{{ scene.name }}方案 →</RouterLink>
      </div>
    </div>
  </section>

  <section id="industries" class="panel night">
    <div class="wrap">
      <div class="industry-heading reveal">
        <small class="sec-tag">INDUSTRY APPLICATIONS</small>
        <h2>融合行业经验，拓展 AI 应用的更多可能</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="solution-intro">从工业制造到消费零售，从专业服务到本地生活，新熙结合不同行业的客户需求、经营模式与业务特点，灵活组合产品与技术能力，为企业提供更具针对性的智能化解决方案。</p>
      </div>
      <div class="industry-board reveal">
        <div class="industry-menu" role="group" aria-label="选择行业">
          <button v-for="(item, j) in sectors" :key="item.id" :aria-pressed="item.id === sector.id"
            @pointerenter="$event.pointerType === 'mouse' && chooseSector(item)" @click="chooseSector(item)">
            <component :is="industryIcons[j]" aria-hidden="true" />{{ item.name }}
          </button>
        </div>
        <div class="industry-story" aria-live="polite">
          <h3>{{ sector.title }}</h3>
          <p>{{ sector.intro }}</p>
          <div class="focus">{{ sector.focus }}</div>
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
            <RouterLink class="btn btn-primary" :to="contact({ sector: sector.id })">
              咨询行业方案
              →
            </RouterLink>
            <button class="btn btn-outline-light" type="button" @click="combo.showModal()">查看相关产品组合</button>
          </div>
        </div>
        <aside class="industry-products reveal">
          <h4>推荐产品组合</h4>
          <RouterLink v-for="product in recommended" :key="product.code" :to="productLink(product)">
            <b>{{ product.name }} ↗</b>
            <span>{{product.tags.filter(tag => !tag.includes("+")).slice(0, 2).join(' · ')}}</span>
          </RouterLink>
        </aside>
      </div>
      <div class="other">
        无论企业处于何种行业与发展阶段，新熙都愿意从您的业务需求出发，共同探索适合的 AI 应用路径。
        <RouterLink :to="contact({ sector: 'other' })">咨询其他行业需求 →</RouterLink>
      </div>
      <dialog ref="combo" aria-labelledby="combo-title" @click.self="combo.close()">
        <div>
          <button class="close" aria-label="关闭产品组合" @click="combo.close()">×</button>
          <h3 id="combo-title">{{ sector.name }} · 推荐产品组合</h3>
          <RouterLink v-for="p in recommended" :key="p.code" :to="productLink(p)">
            <strong>{{ p.name }} ↗</strong>{{ p.detail }}
          </RouterLink>
          <RouterLink class="btn btn-primary" :to="contact({ sector: sector.id })">咨询行业方案</RouterLink>
        </div>
      </dialog>
    </div>
  </section>

  <section id="applications" class="panel stories">
    <div class="wrap">
      <header class="case-heading reveal">
        <small class="sec-tag">CUSTOMER STORIES</small>
        <h2>与行业同行，见证数智化实践成果</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="solution-intro">每一次合作，都源于对行业与客户需求的深入理解。新熙以专业的产品、技术与服务，陪伴企业实现从业务创新到价值提升的持续发展。</p>
      </header>
      <div class="filters" role="group" aria-label="按行业筛选案例">
        <button v-for="item in filters" :key="item.name" :aria-pressed="filter === item.name"
          @click="filter = item.name; context = { sector: item.sector, solution: item.solution }">{{ item.name
          }}</button>
      </div>
      <div class="story-grid">
        <RouterLink v-for="item in stories" :key="item.displayOrder" class="story"
          :to="{ query: { project: item.headline }, hash: '#solution-contact' }"
          @click="context = projectContext(item)">
          <div class="client" :style="{ color: item.color }">
            <component :is="item.icon" aria-hidden="true" />{{ item.clientType }}
          </div>
          <h3>{{ item.headline }}</h3>
          <p>{{ item.summary }}</p>
          <strong>咨询类似项目 ↗</strong>
        </RouterLink>
      </div>
    </div>
  </section>

  <section id="solution-contact" class="panel night">
    <div class="consult reveal">
      <small class="sec-tag">SOLUTION CONSULTATION</small>
      <h2>您的增长难题，我们一起解决</h2>
      <div class="heading-rule" aria-hidden="true"></div>
      <p>无论是开拓全球市场、提升品牌影响力，还是推动业务创新与智能化升级，新熙都愿与您深入交流，结合行业特点与企业实际需求，共同规划适合的发展路径。</p>
      <div v-if="selectedName" class="intent">
        已选 · {{ selectedName }}
        <button type="button" @click="context = {}">清除</button>
      </div>
      <div class="actions">
        <RouterLink class="btn btn-primary cta-swap" :to="contact(context)">
          <span class="cta-label">
            <span class="cta-idle">咨询行业解决方案 →</span>
            <span class="cta-hover" aria-hidden="true">联系我们</span>
          </span>
        </RouterLink>
        <RouterLink class="btn btn-ghost" :to="contact(context, 'demo')">预约产品演示 →</RouterLink>
        <RouterLink class="btn btn-ghost" :to="contact(context, 'technology')">预约技术交流 →</RouterLink>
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
