<template>
  <div class="portal">
    <div id="hero" ref="banner" class="mast">
      <div class="wrap">
        <div class="pitch">
          <b class="topic">{{ current.title }}</b>
          <h1>{{ current.name }}</h1>
          <p>{{ current.intro }}</p>
          <div class="pitch-actions">
            <button class="action" @click="jump(current.target, current.cloud)">{{ current.cta }}</button>
            <RouterLink v-if="current.target === 'platform'" class="demo-link" :to="demo">预约产品演示</RouterLink>
          </div>
        </div>
        <div class="art" :class="current.visual" :key="current.title">
          <div v-if="current.visual === 'overview'" class="hub" aria-hidden="true">
            <i></i><i></i><i></i><strong>AI</strong>
          </div>
          <div v-else class="scene">
            <template v-if="current.visual === 'radar'">
              <div class="sweep"></div><Aim />
            </template>
            <template v-else-if="current.visual === 'studio'">
              <div class="poster"><VideoPlay /></div>
            </template>
            <svg v-else-if="current.visual === 'sales'" viewBox="0 0 220 160" aria-hidden="true">
              <defs><linearGradient id="sales-fill" x2="0" y2="1">
                <stop stop-color="#265cff"/><stop offset="1" stop-color="#4acfff"/>
              </linearGradient></defs>
              <rect v-for="(h,k) in [40,72,55,93,112]" :key="k" :x="12+k*41" :y="150-h"
                width="24" :height="h" rx="6" fill="url(#sales-fill)" />
              <path d="M12 92 65 52 107 72 198 10m-26 0h26v26" stroke="#2565fa" fill="none" stroke-width="6" stroke-linejoin="round"/>
            </svg>
            <template v-else><Share /><strong>AI 营销总管</strong></template>
            <strong v-if="current.target === 'products'">{{ copy[4].rows[current.cloud][0] }}</strong>
          </div>
          <div v-for="[icon, label, caption] in current.features" :key="label" class="feature">
            <span>
              <component :is="heroIcons[icon]" aria-hidden="true" />
            </span>
            <div><strong>{{ label }}</strong><small>{{ caption }}</small></div>
          </div>
        </div>
        <div class="dots">
          <button v-for="(item, i) in slides" :key="item.title" :aria-label="item.title" :aria-pressed="slide === i"
            @pointerenter="$event.pointerType === 'mouse' && (slide = i)" @click="slide = i"></button>
          <button :aria-label="paused ? '播放' : '暂停'" @click="paused = !paused">{{ paused ? '▶' : 'Ⅱ' }}</button>
        </div>
      </div>
    </div>
    <div class="shortcuts">
      <div class="wrap">
        <div class="question-track" @animationiteration.self="advanceQuestion">
          <span v-for="q in questions" :key="q">
            <div class="question"><i class="quote">“</i>{{ q }}<i class="quote">”</i></div>
          </span>
        </div>
      </div>
    </div>
    <template v-for="{ id, n } in sections" :key="id">
      <CoreEngines v-if="id === 'technology'" />
      <section :id="id" tabindex="-1" :class="{ pale: [5, 8, 10, 13].includes(n), night: [6, 12].includes(n) }"
        :style="n === 6 ? { '--photo': 'url(/website/' + selectedIndustry.photo + '.webp)' } : {}">
        <div class="wrap">
          <h2>{{ copy[n].title }}</h2>
          <p v-if="copy[n].intro" class="lead">{{ copy[n].intro }}</p>
          <div v-if="n === 4" class="grid suites">
            <button v-for="([name, value, text], i) in copy[4].rows" :key="name" @click="jump('products', i)">
              <h3>
                <component :is="suiteIcons[i]" />{{ name }}
                <small>{{ ['获客', '内容', '经营'][i] }}</small>
              </h3><b>{{ value }}</b>
              <p>{{ text }}</p><span class="reveal-action">查看产品 →</span>
            </button>
            <Right class="feedback-arrow" aria-hidden="true" />
            <div class="feedback">
              <Refresh aria-hidden="true" />
              <strong>{{ copy[4].feedback }}</strong>
            </div>
          </div>
          <template v-if="n === 5">
            <div class="tabs">
              <button v-for="([name], i) in copy[4].rows" :key="name" :aria-pressed="cloud === i"
                @pointerenter="$event.pointerType === 'mouse' && (cloud = i)" @click="cloud = i">{{ name }} ·
                {{ clouds[i].products.length }}</button>
            </div>
            <div :key="cloud" class="grid catalog change" :class="{ pair: cloud === 2 }">
              <article v-for="p in products" :key="p.icon" class="product" :class="{ flag: p.icon === '07' }">
                <h3>
                  <Search v-if="p.icon === '07'" aria-hidden="true" />
                  <RouterLink :to="detail(p)">{{ p.name }}</RouterLink>
                  <small v-if="p.icon === '07'">旗舰</small>
                </h3>
                <b>{{ p.position }}</b>
                <p>{{ p.text }}</p>
                <div class="product-actions">
                  <RouterLink class="details" :to="detail(p)" :aria-label="'查看详情 ' + p.name">查看详情</RouterLink>
                </div>
              </article>
              <button v-if="cloud === 0" class="preview" @click="show()">
                <h3>诊断报告示例</h3>
                <div class="lines"></div>品牌提及 · 引用来源 →
              </button>
            </div>
            <RouterLink class="more" to="/products.html">查看全部产品 →</RouterLink>
          </template>
          <div v-if="n === 6" class="split">
            <div class="menu" role="group" aria-label="选择行业">
              <button v-for="(item, i) in copy[6].rows" :key="item.id" :aria-pressed="industry === i"
                @pointerenter="$event.pointerType === 'mouse' && (industry = i)"
                @click="industry = i">{{ item.name }}</button>
            </div>
            <div :key="selectedIndustry.id" class="body change">
              <h3>{{ selectedIndustry.title }}</h3>
              <p>{{ selectedIndustry.description }}</p>
              <div class="steps">
                <span v-for="(label, i) in selectedIndustry.steps" :key="label">
                  <component :is="stepIcons[selectedIndustry.id][i]" aria-hidden="true" />{{ label }}
                </span>
              </div>
              <RouterLink class="action" :to="{
                path: '/solutions.html',
                query: industryQuery,
                hash: industryQuery.solution ? '#' + selectedIndustry.id : '#industries'
              }">了解解决方案</RouterLink>
              <RouterLink
                :to="{ path: '/contact.html', query: { topic: 'solutions', ...industryQuery }, hash: '#book' }">
                立即咨询 →
              </RouterLink>
            </div>
            <aside class="industry-products">
              <h4>相关产品</h4>
              <div :key="industry" class="change">
                <RouterLink v-for="product in industryProducts" :key="product.icon" :to="detail(product)">
                  <component :is="productIcons[product.icon]" />{{ product.name }}
                </RouterLink>
              </div>
            </aside>
          </div>
          <template v-if="n === 7">
            <div class="stages" @keydown.esc="phase = null">
              <button v-for="(stage, i) in copy[7].rows" :key="stage.name" :aria-expanded="phase === i"
                :aria-controls="'stage-steps-' + i" @pointerenter="canHover($event) && (phase = i)"
                @pointerleave="canHover($event) && (phase = null)"
                @click="phase = canHover($event) || phase !== i ? i : null" @blur="phase === i && (phase = null)">
                <span class="stage-head">
                  <component :is="stageIcons[i]" aria-hidden="true" />
                  {{ stage.name }}
                </span>
                <span class="stage-summary" :aria-hidden="phase === i">
                  <strong>{{ stage.title }}</strong>
                  {{ stage.description }}
                  <span class="stage-foot">
                    <span class="stage-hint">查看业务环节
                      <Right />
                    </span>
                    <StageArt :index="i" />
                  </span>
                </span>
                <span class="stage-steps" :id="'stage-steps-' + i" :aria-hidden="phase !== i">
                  <span v-for="[number, name, text] in stage.steps" :key="number">
                    <strong><em>{{ number }}</em>{{ name }}</strong>{{ text }}
                  </span>
                </span>
              </button>
            </div>
            <div class="geo-links">
              <RouterLink class="action" to="/geo.html">了解新熙 GEO</RouterLink>
              <RouterLink :to="audit">申请 GEO 诊断 →</RouterLink>
            </div>
          </template>
          <div v-if="n === 8" class="applications">
            <aside>
              <h3>{{ copy[8].heading }}</h3>
              <p>{{ copy[8].description }}</p>
              <ul>
                <li v-for="feature in copy[8].features" :key="feature">
                  <CircleCheck aria-hidden="true" />{{ feature }}
                </li>
              </ul>
            </aside>
            <div class="application-grid">
              <button v-for="group in copy[8].rows" :id="'app-' + group.id" :key="group.id"
                :aria-expanded="activeApp === group.id" :aria-controls="'benefit-' + group.id"
                @pointerenter="canHover($event) && (activeApp = group.id)"
                @pointerleave="canHover($event) && (activeApp = null)"
                @click="activeApp = canHover($event) || activeApp !== group.id ? group.id : null"
                @keydown.esc="activeApp = null" @blur="activeApp === group.id && (activeApp = null)">
                <span class="app-title">
                  <component :is="applicationIcons[group.id]" aria-hidden="true" />{{ group.name }}
                </span>
                <span class="app-panel" :aria-hidden="activeApp === group.id">
                  <span v-for="name in group.items" :key="name">{{ name }}</span>
                </span>
                <span class="app-panel benefit" :id="'benefit-' + group.id" :aria-hidden="activeApp !== group.id">
                  <small>价值主张</small>
                  <strong>{{ group.value }}</strong>
                  <small>对应产品</small>
                  <span>{{ group.products.map((id) => productsById.get(id).name).join('、') }}</span>
                </span>
              </button>
            </div>
          </div>
          <template v-if="n === 9">
            <p>客户与合作伙伴</p>
            <div class="grid four">
              <h3 v-for="name in ['中国电信', '中国联通', '中国移动', '某某文化传媒']" :key="name">{{ name }}</h3>
            </div>
            <RouterLink class="more" to="/cases.html">查看客户实践 →</RouterLink>
          </template>
          <template v-if="n === 10">
            <GlobalMarket :capabilities="copy[10].rows" />
            <RouterLink class="action" to="/solutions.html#global">了解全球出海方案 →</RouterLink>
          </template>
          <AgentMatrix v-if="n === 11" :groups="copy[11].rows" />
          <SecurityMatrix v-if="n === 12" :content="copy[12]" />
          <template v-if="n === 13">
            <div class="rights">
              <div v-for="row in copy[13].rows" :key="row[0]">
                <Document />{{ row[1] }}
              </div>
            </div>
          </template>
          <div v-if="n === 14" class="grid pair news">
            <div v-for="(group, i) in groups" :key="group.label">
              <h3>{{ group.title }}</h3>
              <RouterLink v-for="(post, j) in group.posts" :key="post.title" :to="'/news.html#post' + (i * 3 + j + 1)">
                {{ post.title }}<small>{{ post.date }}</small>
              </RouterLink>
            </div>
          </div>
          <template v-if="n === 15">
            <RouterLink class="action" :to="demo">预约演示</RouterLink>
            <RouterLink class="action" to="/contact.html#book">咨询解决方案</RouterLink>
          </template>
        </div>
      </section>
    </template>
    <dialog ref="dialog" aria-label="诊断报告示例">
      <button class="close" @click="dialog.close()">关闭 ×</button>
      <ReportExample :audit="audit" />
    </dialog>
  </div>
  <SiteFooter />
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  Aim, Calendar, ChatDotRound, CircleCheck, Collection, Connection, Cpu, DataAnalysis,
  Document, EditPen, Goods, Histogram, Location, Lock, Money, Monitor, OfficeBuilding,
  Picture, Postcard, Promotion, Reading, Refresh, Right, School, Search, Service,
  Share, Shop, ShoppingCart, TrendCharts, User, View, Flag, MagicStick, Management, VideoCamera, VideoPlay
} from "@element-plus/icons-vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import ReportExample from "../Geo/ReportExample.vue";
import SecurityMatrix from "./SecurityMatrix.vue";
import CoreEngines from "./CoreEngines.vue";
import GlobalMarket from "./GlobalMarket.vue";
import StageArt from "./StageArt.vue";
import AgentMatrix from "./AgentMatrix.vue";
import { clouds, productsById } from "../../data/products";
import { groups } from "../../data/news";
import copy from "./content.json";

const audit = "/contact.html?topic=geo#book";
const demo = "/contact.html?intent=demo#book";
const questions = ref(copy[3].rows.map(([text]) => text));
const slides = copy[2].rows;
const slide = ref(0);
const paused = ref(false);
const banner = ref();
const current = computed(() => slides[slide.value]);
const industry = ref(0);
const cloud = ref(0);
const phase = ref(null);
const dialog = ref();
const activeApp = ref(null);
const selectedIndustry = computed(() => copy[6].rows[industry.value]);
const industryQuery = computed(() => {
  const { id } = selectedIndustry.value;
  return ["operator", "public"].includes(id) ? { solution: id } : { sector: id };
});
const suiteIcons = [Search, Picture, DataAnalysis];
const stepIcons = {
  manufacturing: [Monitor, Aim, Postcard, Connection, TrendCharts],
  operator: [Connection, OfficeBuilding, Service, Cpu, DataAnalysis],
  public: [Collection, EditPen, CircleCheck, Lock, Histogram],
  retail: [Goods, EditPen, VideoCamera, ChatDotRound, ShoppingCart],
  healthcare: [Collection, Reading, CircleCheck, Promotion, Service],
  education: [School, Aim, Calendar, User, Money],
  local: [Search, Location, Shop, Calendar, Refresh],
  business: [Search, Document, Aim, User, TrendCharts]
};
const stageIcons = [Search, Aim, EditPen, Share, User, DataAnalysis];
const productIcons = {
  "01": Monitor, "02": Postcard, "03": Connection, "04": VideoCamera, "05": Share, "06": Aim,
  "07": Search, "08": EditPen, "09": Picture, "10": VideoPlay, "11": User, "12": DataAnalysis
};
const heroIcons = { ...productIcons, view: View, strategy: Flag, create: MagicStick, platform: Management, knowledge: Document, chat: ChatDotRound, check: CircleCheck, team: Share };
const applicationIcons = {
  brand: Aim, global: Monitor, prospecting: Search, content: EditPen,
  video: VideoCamera, channels: Share, customers: User, analytics: DataAnalysis
};
// 区块编号与 content.json 的章节序号保持一致
const sections = [
  "platform", "products", "industries", "geo", "tasks", "partners",
  "world", "technology", "review", "rights", "news", "contact"
].map((id, index) => ({ id, n: index + 4 }));
const products = computed(() =>
  copy[5].rows
    .map(([code, position, text]) => ({ ...productsById.get(code), position, text }))
    .filter((p) => clouds[cloud.value].products.some((item) => item.icon === p.icon))
);
const industryProducts = computed(() =>
  selectedIndustry.value.products.map((id) => productsById.get(id))
);
const detail = (product) =>
  product.icon === "07" ? "/geo-functions.html" : "/products.html#product-" + product.icon;

function advanceQuestion() {
  questions.value.push(questions.value.shift());
}

function canHover(event) {
  return event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches;
}

function show() {
  dialog.value.showModal();
  dialog.value.scrollTop = 0;
}

function jump(id, index) {
  if (id === "products") cloud.value = index;
  if (id === "geo") phase.value = null;
  const target = document.getElementById(id);
  target.focus({ preventScroll: true });
  target.scrollIntoView();
}

let timer;
onMounted(() => {
  paused.value = matchMedia("(prefers-reduced-motion: reduce)").matches;
  timer = setInterval(() => {
    if (!paused.value && !document.hidden && !banner.value.matches(":hover,:focus-within"))
      slide.value = (slide.value + 1) % slides.length;
  }, 6500);
});
onUnmounted(() => clearInterval(timer));
</script>

<style scoped src="./home.css"></style>
