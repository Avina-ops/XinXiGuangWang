<template>
  <GeoPreview label="新熙出海 GEO" :slides="slides" action="获取出海营销方案" :link="plan+'#book'"
    :closing="['让 AI 搜索成为您的海外获客新渠道','获取目标市场分析与专属出海 GEO 营销建议。','咨询出海顾问',consult]">
    <section id="capabilities" class="band">
      <div class="inner">
        <h2>从市场洞察到本地化传播，让海外买家更容易找到您</h2>
        <p>针对目标市场的采购习惯，优化当地语言、品牌信源与 AI 推荐表现。</p>
        <div class="markets">
          <article v-for="([name,title,copy],i) in markets" :key="name" class="pitch">
            <small>{{ name }}</small><h3>{{ title }}</h3><p>{{ copy }}</p>
            <div class="art" v-if="i===0"><HeroPreview :slide="5"/></div>
            <div class="langs" v-if="i===1"><b>EN</b><b>DE</b><b>ES</b></div>
            <div class="page" v-if="i===2"><img src="/website/industry.webp" alt="" loading="lazy"><i>✓</i></div>
            <div v-if="i===3" class="track">
              <svg viewBox="0 0 160 76" aria-hidden="true"><path d="M0 65L30 39 62 50 100 14 126 25 158 4" stroke="#4380ff" stroke-width="5" fill="none"/></svg>
              <img v-for="name in ['ChatGPT','Gemini','Copilot','Perplexity']" :key="name" :src="platformIcons[name]" :alt="name">
            </div>
          </article>
        </div>
      </div>
    </section>
    <section class="band ice">
      <div class="inner">
        <h2>覆盖海外采购关键场景，让品牌进入客户选型名单</h2>
        <p>从寻找供应商到采购询价，在买家做决定的关键时刻展示企业实力。</p>
        <div class="tabs" role="group" aria-label="海外采购场景">
          <button v-for="(s,i) in scenes" :key="s[0]" :aria-pressed="active===i" @click="active=i">{{ s[0] }}</button>
        </div>
        <div class="two showcase sheet">
          <div class="pitch">
            <small>工业设备 · {{ scene[0] }}</small>
            <h3>{{ scene[1] }}</h3><p>{{ scene[2] }}</p>
            <RouterLink class="action" :to="plan+'#book'">获取出海营销方案</RouterLink>
          </div>
          <div class="preview">
            <small>✦　AI 搜索示例</small>
            <div class="ask" lang="en">{{ scene[3] }}</div>
            <div class="sheet answer" lang="en">
              <img src="/website/industry.webp" alt="" loading="lazy">
              <div><b>{{ scene[4] }}</b><p>{{ scene[5] }}</p><strong>{{ scene[6] }} ↗</strong></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="band">
      <div class="inner">
        <h2>从多语言建站到海外询盘，打通出海获客全流程</h2>
        <p>依托新熙 AI 全域增长平台，让品牌传播、海外获客与销售跟进高效协同。</p>
        <div class="quad flow">
          <div class="tile" v-for="[scene,title,copy,name] in path" :key="name">
            <div class="mini"><HeroPreview :slide="scene"/></div>
            <h3>{{ title }}</h3><p>{{ copy }}</p><strong>{{ name }}</strong>
          </div>
        </div>
      </div>
    </section>
    <section class="band ice">
      <div class="inner two">
        <div class="pitch">
          <small>制造业出海 · 工业设备供应商推广</small>
          <h2>让中国制造，被更多全球采购商发现</h2>
          <ul class="checks">
            <li>围绕海外采购商常问的产品和供应商问题布局内容</li>
            <li>用多语言技术资料和选型指南讲清产品优势</li>
            <li>在产品页提供询价入口，方便买家提交采购需求</li>
          </ul>
          <RouterLink class="action" :to="plan+'&sector=manufacturing#book'">获取制造业出海方案 →</RouterLink>
        </div>
        <div class="factory"><img src="/website/industry.webp" class="case-photo" loading="lazy" alt="工业制造场景">
          <div class="sheet"><b>✉　海外询盘示例</b><br>OEM Industrial Pumps　× 50</div>
        </div>
      </div>
    </section>
  </GeoPreview>
</template>
<script setup>
import { ref, computed } from "vue";
import GeoPreview from "./GeoPreview.vue";
import HeroPreview from "./HeroPreview.vue";
import { platformIcons } from "../../data/aiPlatforms";
const plan = "/contact.html?topic=geo-plan&market=global&project=出海GEO营销";
const consult = "/contact.html?topic=geo-plan&market=global&project=海外市场顾问咨询#book";
const slides = [
  ["抢占海外 AI 搜索入口","精准触达全球采购商","围绕海外采购需求，布局多语言内容与本地化营销，提升品牌海外搜索竞争力，拓展优质询盘来源。",7,"咨询出海顾问",consult],
  ["多语言内容本地化","低成本拓展海外市场","结合当地搜索习惯与行业术语，高效制作多语言产品资料，减少海外营销内容的重复翻译与改稿。",5,"了解出海能力","#capabilities"]
];
const markets = [
  ["海外市场洞察","精准发现海外采购需求","分析采购问题与竞品表现，降低海外市场调研成本。"],
  ["多语言本地化","让海外客户更懂您的产品","按当地行业术语和计量单位呈现产品参数与技术优势。"],
  ["海外信源建设","增强海外买家的信任","完善官网与海外渠道资料，让产品信息更容易被核实和引用。"],
  ["海外 AI 监测","看清各市场的推荐差距","对比不同平台和市场的品牌表现，明确优先优化方向。"]
];
const scenes = [
  ["寻找供应商","让全球采购商更快发现您的企业","围绕产品品类、生产能力与出口资质，完善供应商介绍。","Which industrial pump manufacturers in China offer OEM services?","OEM pump suppliers","Compare production capacity, custom options and export experience.","Supplier profile"],
  ["产品选型","匹配采购需求，突出产品技术优势","结合产品参数、应用环境与技术要求，为采购商提供选型依据。","Which industrial pump is suitable for chemical processing?","Chemical pump selection","Check chemical compatibility, temperature and flow rate.","Product specifications"],
  ["供应商对比","展示差异化优势，提升选型竞争力","用质量认证、项目案例和交付条件，帮助采购商比较供应商。","How do I compare industrial pump suppliers?","Supplier comparison","Compare test reports, lead times and warranty coverage.","Quality documents"],
  ["采购询价","缩短沟通路径，获取有效询盘","在产品页提供询价入口，让买家带着型号、数量和交付要求联系销售。","How can I request a quotation from the manufacturer?","Request a quote","Send the model, quantity and destination to the sales team.","Contact supplier"]
];
const active = ref(0);
const scene = computed(()=>scenes[active.value]);
const path = [
  [5,"快速搭建海外品牌门户","多语言产品展示与询价入口","海外独立站"],
  [11,"高效制作本地化内容","产品图文与多语言营销素材","多语言内容"],
  [12,"扩大品牌海外曝光","多账号管理与内容发布排期","海外渠道"],
  [9,"提升询盘跟进效率","线索归集、意向识别与跟进","销售商机"]
];
</script>
<style scoped>
.markets { display:grid; grid-template-columns:1fr 1fr; gap:20px; text-align:left }
.markets article { padding:32px 36% 32px 30px; position:relative; border-radius:16px; background:linear-gradient(120deg,#f4f9ff,#dcecff); overflow:hidden }
.markets article:nth-child(2),.markets article:nth-child(3) { background:linear-gradient(120deg,#f6f8ff,#e4e4ff) }
.markets .pitch h3 { font-size:21px; margin:6px 0 }
.markets p { font-size:15px }
.art,.langs,.track,.page { position:absolute; width:32%; top:50%; right:3%; transform:translateY(-50%) }
.langs b { position:relative; display:block; padding:6px; width:70px; text-align:center; border-radius:14px 14px 0; transform:rotate(-8deg); color:white; background:#2876ff; box-shadow:0 10px 22px #3754ad29 }
.langs b:nth-child(2) { margin:-8px 0 0 45%; background:#845aef; transform:rotate(9deg) }
.langs b:last-child { margin:-6px 0 0 14%; background:#13b4ac }
.page,.track { padding:12px; border-radius:12px; background:white; box-shadow:0 12px 24px #385aa518 }
.page img { display:block; width:100%; border-radius:6px }
.page i { position:absolute; right:6px; bottom:-10px; background:#10b99a; color:white; border-radius:50%; width:36px; text-align:center; font-size:21px }
.track img { width:18%; margin:0 3%; vertical-align:middle }
.track svg { width:100%; margin-bottom:8px }
.ask { background:#2670ed; color:white; border-radius:16px 16px 2px; padding:12px 18px; margin:16px 0 20px auto; max-width:85% }
.answer { display:flex; gap:16px; align-items:center }
.answer img { width:28%; border-radius:10px; aspect-ratio:1; object-fit:cover }
.answer strong { display:block; margin-top:8px; color:#1765de }
.factory { position:relative }
.factory .sheet { position:absolute; bottom:26px; left:22px; padding:12px 20px; font-size:14px }
.factory b { color:#1765de }
</style>
