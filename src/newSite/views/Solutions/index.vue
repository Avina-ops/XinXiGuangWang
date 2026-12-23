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
const topic = ref('')
const current = ref(0)
const menu = ref(false)
const expanded = ref(false)
function updatePage() {
  current.value = pages.reduce((active, [id], i) =>
    document.getElementById(id)?.getBoundingClientRect().top <= innerHeight / 2 ? i : active, 0)
}
onMounted(() => {
  updatePage()
  window.addEventListener('scroll', updatePage, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', updatePage))
</script>

<template>
  <nav class="progress-sol" aria-label="本页目录" :class="{ open: menu }">
    <button :aria-expanded="menu" @click="menu = !menu">本页目录</button>
    <RouterLink v-for="([id, name], i) in pages" :key="id" :to="'#' + id"
      :aria-current="current === i ? 'location' : undefined" @click="menu = false">
      <span>{{ name }}</span> 0{{ i + 1 }}
    </RouterLink>
  </nav>
  <section id="solutions-hero" class="panel night" :style="{ '--photo': 'url(/website/' + preview.image + '.webp)' }">
    <div class="wrap">
      <small>SOLUTIONS</small>
      <h1>行业解决方案</h1>
      <p>从制造企业开拓海外市场，到运营商管理 AI 成本、政企机构解读政策，新熙科技将三大业务云融入行业日常工作。</p>
      <RouterLink v-for="(s, i) in scenes" :key="s.id" :to="'#' + s.id" class="entry"
        :class="{ chosen: preview.id === s.id }" @mouseenter="preview = s" @focus="preview = s">
        <small>0{{ i + 1 }}</small>{{ s.name }} <span>{{ s.material }}</span> ↘
      </RouterLink>
      <RouterLink class="next" to="#industries">更多行业应用 ↓</RouterLink>
    </div>
  </section>

  <section v-for="(s, i) in scenes" :id="s.id" :key="s.id" class="panel" :class="{ night: i === 1 }">
    <div class="wrap split">
      <div>
        <small>{{ s.tag }}</small>
        <h2>{{ s.title }}<br><em>{{ s.focus }}</em></h2>
        <p>{{ s.intro }}</p>
        <div class="actions">
          <RouterLink class="btn btn-primary" :to="'/contact.html?solution=' + s.id + '#book'">{{ s.consult }} →
          </RouterLink>
          <RouterLink :to="s.link">{{ s.more }} ↗</RouterLink>
        </div>
      </div>
      <div v-if="s.id === 'global'" class="fair">
        <div class="phases" role="group" aria-label="展会阶段">
          <button v-for="([name], j) in s.steps" :key="name" :aria-pressed="selected[i] === j"
            @click="selected[i] = j">{{ name }}</button>
        </div>
        <div class="sample" aria-live="polite">
          <div class="caption">工业泵出海示例 · PX-80</div>
          <div class="flow">
            <div v-for="col in [2, 4]" :key="col">
              <strong>{{ records[i][col] }}</strong>
              <div v-for="line in records[i][col + 1].split('\n')" :key="line">{{ line }}</div>
            </div>
          </div>
          <div class="tools-used"><b>相关能力</b>{{ records[i][1] }}</div>
        </div>
      </div>
      <div v-else class="stage">
        <div class="paper">
          <header>{{ i === 2 ? '虚构示例文件' : '模拟业务数据 · 06 月账期 · AI-0618' }}</header>
          <div class="pair" aria-live="polite">
            <article><strong>{{ records[i][2] }}</strong>{{ records[i][3] }}</article>
            <article v-if="i === 2 && selected[i] === 1 && question"><strong>公众问答</strong>个人可以申报吗？<br>第三条规定，申报主体为园区企业。
            </article>
            <article v-else><strong>{{ records[i][4] }}</strong>{{ records[i][5] }}</article>
          </div>
          <button v-if="i === 1" @click="selected[i] = selected[i] === 1 ? 3 : 1">{{ selected[i] === 1 ? '返回 BSS 对账' :
            '追溯本笔费用' }}
            →</button>
          <button v-if="i === 2" @click="selected[i] = 1; question = !question">{{ question ? '查看企业申报指南' : '查看公众问答' }}
            →</button>
        </div>
        <div class="options">
          <button v-for="([name, desc], j) in s.steps" :key="name" :aria-pressed="selected[i] === j"
            @click="selected[i] = j">
            <b>{{ name }}</b>{{ desc }}
          </button>
        </div>
      </div>
    </div>
    <RouterLink class="next wrap" :to="'#' + pages[i + 2][0]">{{ pages[i + 2][1] }} ↓</RouterLink>
  </section>

  <section id="industries" class="panel night">
    <div class="wrap">
      <div class="industry-heading">
        <small>MORE INDUSTRIES</small>
        <h2>更多行业，<em>更多增长场景</em></h2>
      </div>
      <div class="industry-board">
        <div class="industry-menu" role="group" aria-label="选择行业">
          <button v-for="(item, j) in sectors" :key="item[0]" :aria-pressed="item[0] === sector[0]"
            @click="sector = item">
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
      <small>SOLUTION CONSULTATION</small>
      <h2>您的行业，我们懂</h2>
      <p>告诉我们您的业务流程和最想改善的环节，一起找到合适的产品与实施方式。</p>
      <div class="actions">
        <select v-model="topic" aria-label="咨询方向">
          <option value="">选择咨询方向（可选）</option>
          <option v-for="s in scenes" :key="s.id" :value="'solution=' + s.id">{{ s.name }}</option>
          <optgroup label="其他行业">
            <option v-for="[id, name] in sectors" :key="id" :value="'sector=' + id">{{ name }}</option>
          </optgroup>
        </select>
        <RouterLink class="btn btn-primary" :to="'/contact.html?' + (topic || 'topic=solutions') + '#book'">预约方案咨询 →
        </RouterLink>
        <RouterLink to="/products.html">浏览产品中心 ↗</RouterLink>
        <RouterLink to="#solutions-hero">返回顶部 ↑</RouterLink>
      </div>
    </div>
    <button class="footer-toggle" :aria-expanded="expanded" @click="expanded = !expanded">
      {{ expanded ? '收起网站导航 −' : '展开网站导航 +' }}
    </button>
    <SiteFooter :class="{ compact: !expanded }" />
  </section>
</template>

<style scoped src="./solutions.css"></style>
