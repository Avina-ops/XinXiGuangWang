<template>
  <div class="portal">
    <div id="hero" ref="banner" class="mast">
      <div class="wrap">
        <div class="pitch">
          <b class="topic">{{ current.title }}</b>
          <h1>{{ current.name.replace(' SaaS 平台', '\nSaaS 平台') }}</h1>
          <p>{{ current.intro }}</p>
          <button class="action" @click="jump(current.target, current.cloud)">{{ current.cta }}</button>
        </div>
        <div class="art" aria-hidden="true">
          <svg v-if="current.target === 'technology'" class="agent-art" viewBox="0 0 620 400" fill="none">
            <defs>
              <linearGradient id="agent-strand" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#fff" />
                <stop offset=".28" stop-color="#21caff" />
                <stop offset=".56" stop-color="#1264ff" />
                <stop offset=".82" stop-color="#6159fb" />
                <stop offset="1" stop-color="#e5ffff" />
              </linearGradient>
              <radialGradient id="agent-pearl" cx=".32" cy=".2" r=".84">
                <stop stop-color="white" />
                <stop offset=".26" stop-color="#a2faff" />
                <stop offset=".64" stop-color="#168bff" />
                <stop offset=".9" stop-color="#3754ed" />
                <stop offset="1" stop-color="#adceff" />
              </radialGradient>
              <radialGradient id="agent-light">
                <stop stop-color="white" />
                <stop offset="1" stop-color="white" stop-opacity="0" />
              </radialGradient>
            </defs>
            <g transform="translate(310 200) rotate(-18)">
              <ellipse rx="270" ry="166" fill="url(#agent-light)" />
              <ellipse rx="296" ry="94" stroke="white" opacity=".85" />
              <ellipse rx="272" ry="117" stroke="#599eff" opacity=".6" />
              <g stroke="url(#agent-strand)" stroke-width="1.55" opacity=".83">
                <ellipse v-for="i in 96" :key="i" rx="207" ry="87"
                  :transform="'rotate(' + (i - 48) * .96 + ') skewX(' + 24 * Math.sin(i * Math.PI / 48) + ')'" />
              </g>
              <circle r="80" fill="url(#agent-light)" />
              <g fill="url(#agent-pearl)" stroke="#ffffffb0">
                <circle r="49" />
                <circle cx="-247" cy="-49" r="12" />
                <circle cx="-211" cy="66" r="18" />
                <circle cx="254" cy="-42" r="16" />
                <circle cx="276" cy="34" r="8" />
                <circle cx="95" cy="110" r="11" />
              </g>
              <path d="M-296 0a296 94 0 0 0 592 0" stroke="white" stroke-width="1.6" />
            </g>
          </svg>
          <div v-else class="dashboard">
            <aside><strong>✦ {{ current.panel || current.name }}</strong>
              <span v-for="name in current.menu" :key="name">{{ name }}</span>
            </aside>
            <div class="metrics"><b>{{ current.menu[0] }}</b><small>界面示意</small>
              <div class="stats"><span>{{ current.metrics[0] }}</span><span>{{ current.metrics[1] }}</span></div>
              <div class="chart">{{ current.metrics[2] }}
                <svg viewBox="0 0 200 90">
                  <path d="M0 80 Q20 72 36 52 T76 40 T117 31 T154 24 T200 5" fill="none" stroke="#348bff"
                    stroke-width="3" />
                  <rect v-for="(h, i) in [8, 14, 25, 33, 30, 39, 52, 68]" :key="i" :x="i * 25 + 5" :y="90 - h"
                    width="13" :height="h" fill="#81b8ff" />
                </svg>
              </div>
              <div class="ring"></div>
            </div>
          </div>
          <div v-for="(name, i) in current.tiles" :key="name" :class="'tile t' + i">
            <component :is="suiteIcons[i]" />{{ name }}
            <div v-if="i === 2" class="bars"><i v-for="h in [18, 26, 20, 32, 38, 30, 46]" :key="h"
                :style="{ height: h + 'px' }"></i></div>
            <div v-else class="lines"></div>
          </div>
        </div>
        <div class="dots">
          <button v-for="(s, i) in slides" :key="s.name" :aria-label="s.name" :aria-pressed="slide === i"
            @pointerenter="$event.pointerType === 'mouse' && (slide = i)" @click="slide = i"></button>
          <button :aria-label="paused ? '播放' : '暂停'" @click="paused = !paused">{{ paused ? '▶' : 'Ⅱ' }}</button>
        </div>
      </div>
    </div>
    <div class="shortcuts">
      <div class="wrap">
        <span v-for="[q] in copy[3].rows" :key="q">{{ q }}</span>
      </div>
    </div>
    <section v-for="{ id, n } in sections" :key="id" :id="id" tabindex="-1"
      :class="{ pale: [5, 8, 10, 13].includes(n), night: [6, 12].includes(n) }"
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
        </div>
        <template v-if="n === 5">
          <div class="tabs"><button v-for="([name], i) in copy[4].rows" :key="name" :aria-pressed="cloud === i"
              @pointerenter="$event.pointerType === 'mouse' && (cloud = i)" @click="cloud = i">{{ name }} ·
              {{ clouds[i].products.length }}</button></div>
          <div :key="cloud" class="grid catalog change" :class="{ pair: cloud === 2 }">
            <article v-for="p in products" :key="p.icon" class="product" :class="{ flag: p.icon === '07' }">
              <h3>
                <Search v-if="p.icon === '07'" aria-hidden="true" />
                <RouterLink :to="detail(p)">{{ p.name }}</RouterLink>
                <small>{{ p.icon === '07' ? '旗舰' : 'M' + p.icon }}</small>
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
              @pointerenter="$event.pointerType === 'mouse' && (industry = i)" @click="industry = i">
              {{ item.name }}
            </button>
          </div>
          <div :key="selectedIndustry.id" class="body change">
            <h3>{{ selectedIndustry.title }}</h3>
            <p>{{ selectedIndustry.description }}</p>
            <div class="steps">
              <span v-for="(label, i) in selectedIndustry.steps" :key="label">
                <component :is="stepIcons[i]" />{{ label }}
              </span>
            </div>
            <RouterLink class="action" :to="{
              path: '/solutions.html', query: industryQuery,
              hash: industryQuery.solution ? '#' + selectedIndustry.id : '#industries'
            }">查看行业详情</RouterLink>
            <RouterLink :to="{ path: '/contact.html', query: { topic: 'solutions', ...industryQuery }, hash: '#book' }">
              咨询行业方案 →</RouterLink>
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
              :aria-controls="'stage-steps-' + i" @pointerenter="$event.pointerType === 'mouse' && (phase = i)"
              @pointerleave="$event.pointerType === 'mouse' && (phase = null)"
              @click="phase = $event.pointerType === 'mouse' || phase !== i ? i : null"
              @blur="phase === i && (phase = null)">
              <span class="stage-head">
                <component :is="[Search, Aim, Connection, DataAnalysis][i]" aria-hidden="true" />
                {{ stage.name }}
              </span>
              <span class="stage-summary" :aria-hidden="phase === i">
                <strong>{{ stage.title }}</strong>
                {{ stage.description }}
                <span class="stage-hint">查看业务环节
                  <Right />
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
            <RouterLink to="/products.html#product-combinations">探索应用方案</RouterLink>
          </aside>
          <div class="application-grid">
            <article v-for="group in copy[8].rows" :id="'app-' + group.id" :key="group.id" tabindex="-1"
              :aria-label="group.name">
              <h3>
                <component :is="applicationIcons[group.id]" aria-hidden="true" />{{ group.name }}
              </h3>
              <span v-for="[name] in group.items" :key="name">{{ name }}</span>
            </article>
          </div>
        </div>
        <template v-if="n === 9">
          <p>客户与合作伙伴</p>
          <div class="grid four">
            <h3 v-for="name in ['中国电信', '中国联通', '文鼎数字科技', '金熙文化传媒']" :key="name">{{ name }}</h3>
          </div>
          <RouterLink class="more" to="/cases.html">查看客户实践 →</RouterLink>
        </template>
        <template v-if="n === 10">
          <RouterLink class="action" to="/solutions.html#global">了解全球市场拓展方案</RouterLink>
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
              {{ post.title }}<small>{{ post.date }}</small></RouterLink>
          </div>
        </div>
        <template v-if="n === 15">
          <RouterLink class="action" :to="demo">预约演示</RouterLink>
          <RouterLink class="action" to="/contact.html#book">咨询解决方案</RouterLink>
        </template>
      </div>
    </section>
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
  Aim, ChatDotRound, CircleCheck, Connection, DataAnalysis, Document, EditPen,
  Monitor, Picture, Postcard, Right, Search, Share, User, VideoCamera, VideoPlay
} from "@element-plus/icons-vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import ReportExample from "../Geo/ReportExample.vue";
import SecurityMatrix from "./SecurityMatrix.vue";
import AgentMatrix from "./AgentMatrix.vue";
import { clouds, productsById } from "../../data/products";
import { groups } from "../../data/news";
import copy from "./content.json";

const audit = "/contact.html?topic=geo#book";
const demo = "/contact.html?intent=demo#book";
const slides = copy[2].rows;
const slide = ref(0);
const paused = ref(false);
const banner = ref();
const current = computed(() => slides[slide.value]);
const industry = ref(0);
const cloud = ref(0);
const phase = ref(null);
const dialog = ref();
const selectedIndustry = computed(() => copy[6].rows[industry.value]);
const industryQuery = computed(() => {
  const { id } = selectedIndustry.value;
  return ["operator", "public"].includes(id) ? { solution: id } : { sector: id };
});
// 首屏图块与业务套件卡片复用同一组图标
const suiteIcons = [Search, Picture, DataAnalysis];
const stepIcons = [Search, Document, Connection, ChatDotRound, DataAnalysis];
const productIcons = {
  "01": Monitor, "02": Postcard, "04": VideoCamera, "05": Share, "06": Aim,
  "07": Search, "08": EditPen, "09": Picture, "10": VideoPlay, "11": User, "12": DataAnalysis
};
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
    .map(([code, text]) => ({ ...productsById.get(code), text }))
    .filter((p) => clouds[cloud.value].products.some((item) => item.icon === p.icon))
);
const industryProducts = computed(() =>
  selectedIndustry.value.products.map((id) => productsById.get(id))
);
const detail = (product) =>
  product.icon === "07" ? "/geo.html#why-geo" : "/products.html#product-" + product.icon;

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
  }, 3000);
});
onUnmounted(() => clearInterval(timer));
</script>

<style scoped src="./home.css"></style>
