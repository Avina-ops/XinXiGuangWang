<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import { geoLinks } from "../../data/geoNavigation";
import { slides, metrics, abilities, features, stages, industries, faq } from "./overview";
import Panel from "./Panel.vue";

const audit = "/contact.html?topic=geo#book";
const slide = ref(0);
const current = computed(() => slides[slide.value]);
const industry = ref(industries[0]);
const active = ref(false);
const functions = ref(null);
const subnav = ref(null);
const paused = ref(false);
let timer;
function updateNav() {
  const {top,bottom} = functions.value.getBoundingClientRect();
  const line = subnav.value.getBoundingClientRect().bottom + 12;
  active.value = top <= line && bottom > line;
}
onMounted(() => {
  updateNav();
  window.addEventListener("scroll", updateNav, {passive:true});
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = setInterval(() => {
      if (!paused.value && !document.hidden) slide.value = (slide.value + 1) % slides.length;
    }, 7000);
  }
});
onUnmounted(() => {
  clearInterval(timer);
  window.removeEventListener("scroll", updateNav);
});
</script>

<template>
  <div class="overview">
    <div class="sky" @mouseenter="paused=true" @mouseleave="paused=false" @focusin="paused=true">
      <div class="bound lead">
        <div>
          <h1>{{ current[0] }}<br>{{ current[1] }}</h1>
          <p>{{ current[2] }}</p>
          <RouterLink class="primary" :to="audit">申请 GEO 诊断</RouterLink>
          <RouterLink class="more" to="/geo.html#why-geo">了解产品功能 →</RouterLink>
          <div class="pager">
            <button v-for="(s,i) in slides" :key="s[1]" :aria-label="s[1]" :aria-pressed="slide===i" @click="slide=i"></button>
          </div>
        </div>
        <div class="visual">
          <Panel :title="current[3]" :slide="slide" :trend="['品牌提及率趋势','发布数量趋势','海外品牌提及率','咨询量趋势'][slide]"/>
          <div class="engines">
            <img v-for="name in ['DouBao','Deepseek','WenXINYiYan','TengXunYuanBao','TongYiQianWen','ChatGPT']" :key="name" :src="'/AiPlatformIcon/'+name+'.png'" alt="">
          </div>
          <div class="badge"><component :is="abilities[slide][0]"/>{{ current[3] }}</div>
        </div>
      </div>
      <div class="tags"><span v-for="m in metrics" :key="m">{{ m }}</span></div>
    </div>
    <nav ref="subnav" class="geo-sections" aria-label="GEO 营销专题">
      <template v-for="[label,url] in geoLinks" :key="label">
        <RouterLink v-if="url" :to="url" :class="{selected:active===url.includes('#')}" aria-current-value="false">{{ label }}</RouterLink>
        <span v-else aria-disabled="true" title="暂未开放">{{ label }}</span>
      </template>
    </nav>
    <section id="avi">
      <div class="bound">
        <h2>看清 AI 眼中的品牌，发现新的增长机会</h2>
        <p>从品牌提及、推荐位置到引用来源，了解 AI 如何回答客户的问题</p>
        <div class="pair">
          <article class="radar">
            <RouterLink class="primary" :to="audit">立即咨询</RouterLink>
            <h3>GEO 营销顾问</h3>六维品牌诊断 · 示意图
            <svg viewBox="-210 -124 420 248" role="img" aria-label="品牌六维诊断示例">
              <g v-for="i in 6" :key="i">
                <path d="M0 -88L76 -44V44L0 88L-76 44V-44Z" :transform="'scale('+i/6+')'" stroke="#78aaff" fill="#4589ff0a"/>
                <path d="M0 0V-88" stroke="#89b4ff" :transform="'rotate('+60*i+')'"/>
              </g>
              <path d="M0 -73L51 -29V34L0 65L-69 40V-22Z" fill="#277aff99" stroke="#1262ff" stroke-width="2"/>
              <text v-for="(m,i) in metrics" :key="m" :x="[0,135,135,0,-135,-135][i]" :y="[-100,-40,48,112,48,-40][i]" text-anchor="middle" fill="#245396">{{ m }}</text>
            </svg>
          </article>
          <article class="sample">
            <RouterLink class="primary" :to="audit">申请诊断</RouterLink>
            <h3>品牌 AI 可见度报告</h3>查看品牌表现与优化方向
            <Panel title="诊断报告示例"/>
          </article>
        </div>
        <div class="strip">
          <div v-for="[icon,name,desc] in abilities" :key="name"><component :is="icon"/><b>{{ name }}</b>{{ desc }}</div>
        </div>
      </div>
    </section>
    <div ref="functions" id="why-geo">
      <section class="tools">
        <div class="bound">
          <h2>从品牌洞察到客户增长，六大能力驱动智能营销</h2>
          <p>发现品牌认知差距，优化内容，跟踪客户转化</p>
          <div class="pair">
            <article v-for="([title,desc,items],i) in features" :key="title">
              <div><h3>{{ title }}</h3><p>{{ desc }}</p>
                <RouterLink v-if="i===0" class="primary" :to="audit">申请 GEO 诊断 →</RouterLink>
              </div>
              <Panel v-if="!i" title="AI 搜索与社媒洞察"/>
              <div v-else class="mock" :class="'mode'+i">
                <div v-for="(item,j) in items" :key="item">
                  <component :is="abilities[(i+j)%6][0]"/> {{ item }}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section class="flow">
        <div class="bound">
          <h2>一站式构建 GEO 全链路营销闭环</h2>
          <p>从经营目标出发，让每个诊断问题都有对应的优化任务</p>
          <div class="steps">
            <article v-for="([name,desc],i) in stages" :key="name">
              <component :is="abilities[i][0]"/><small>0{{ i+1 }}</small>
              <h3>{{ name }}</h3>{{ desc }}
            </article>
          </div>
          <p class="feedback">复测 AI 回答，对照内容表现、客户线索与商机进展，调整下一轮营销策略</p>
        </div>
      </section>
    </div>
    <section class="markets">
      <div class="bound">
        <h2>新熙 GEO 行业应用场景</h2>
        <p>从客户的真实需求出发，规划不同市场的内容与传播策略</p>
        <div class="choices">
          <button v-for="item in industries" :key="item[0]" :aria-pressed="industry[0]===item[0]" @click="industry=item">{{ item[0] }}</button>
        </div>
        <article>
          <div><small>场景示例</small><h3>{{ industry[1] }}</h3>
            <p>“{{ industry[2] }}”</p>
            <div v-for="line in industry.slice(3,6)" :key="line" class="tick">{{ line }}</div>
            <RouterLink class="primary" :to="audit">咨询行业方案 →</RouterLink>
          </div>
          <img :src="'/website/'+industry[6]+'.webp'" loading="lazy" alt="">
        </article>
      </div>
    </section>
    <section class="trust">
      <div class="bound">
        <h2>自主研发与全链路服务保障</h2><p>用可核验的品牌知识和可追溯的操作记录支持营销决策</p>
        <div class="pair">
          <article v-for="([title,labels],i) in [
            ['18 项软件著作权',['GEO 分析','渠道运营','内容创作','客户经营','智能体开发']],
            ['全流程质量管理',['知识核验','权限管理','发布审核','效果复盘']]
          ]" :key="title">
            <h3>{{ title }}</h3>
            <div><span v-for="(label,j) in labels" :key="label"><component :is="abilities[j+i][0]"/>{{ label }}</span></div>
          </article>
        </div>
      </div>
    </section>
    <section class="questions">
      <div class="bound">
        <h2>常见问答</h2>
        <details v-for="([q,a],i) in faq" :key="q" :open="!i" name="geo-faq">
          <summary>{{ q }}</summary><p>{{ a }}</p>
        </details>
      </div>
    </section>
  </div>
  <SiteFooter/>
</template>
<style scoped src="/src/newSite/views/Geo/overview.css"></style>
