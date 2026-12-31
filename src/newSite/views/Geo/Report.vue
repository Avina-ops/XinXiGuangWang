<template>
  <GeoPreview label="新熙 GEO 品牌诊断" :slides="slides" link="#book" action="申请品牌诊断">
    <section class="band" id="sample">
      <div class="inner">
        <h2>一份诊断报告，看清品牌差距与增长机会</h2>
        <p>从品牌表现到优化建议，直观了解您的品牌在 AI 搜索中的竞争力。</p>
        <div class="reader sheet">
          <div class="directory" role="group" aria-label="报告目录">
            <button v-for="([name,desc],i) in chapters" :key="name" :aria-pressed="active===i" @click="active=i">
              <b>0{{ i+1 }}　{{ name }}</b><span>{{ desc }}</span>
            </button>
          </div>
          <div class="paper" aria-live="polite">
            <div class="paper-head"><b>制造业 CRM　/　品牌 AI 认知诊断报告</b><span>报告示例</span></div>
            <div class="body">
              <CrmMetrics v-if="active===0"/>
              <div v-else-if="active===1">
                <h3>私有化部署选型 · 主动推荐率</h3>
                <div v-for="[label,value] in ranks" :key="label" class="rank">
                  {{ label }}<div><i :style="{ width: value+'%' }"></i></div><b>{{ value }}%</b>
                </div>
              </div>
              <StrategyBoard v-else-if="active===4"/>
              <MonitorBoard v-else :id="active===2 ? 'questions' : 'sources'"/>
            </div>
            <div class="tip">✦　{{ chapters[active][2] }}</div>
          </div>
        </div>
        <RouterLink class="action" to="#book">获取我的品牌诊断报告</RouterLink>
      </div>
    </section>
    <section class="band ice">
      <div class="inner">
        <h2>轻松三步，获取专属品牌诊断报告</h2>
        <p>结合 AI 搜索分析和顾问解读，明确品牌下一步的优化方向。</p>
        <div class="flow steps">
          <div class="tile" v-for="([scene,title,copy],i) in steps" :key="title">
            <div class="mini"><HeroPreview :slide="scene"/></div>
            <h3>0{{ i+1 }}　{{ title }}</h3><p>{{ copy }}</p>
          </div>
        </div>
      </div>
    </section>
    <Contact embedded>
      <div class="invite">
        <h2>发现品牌增长机会<br>从一次 AI 诊断开始</h2>
        <p>提交品牌信息，获取针对性的 GEO 优化建议。</p>
        <HeroPreview :slide="3"/>
      </div>
    </Contact>
  </GeoPreview>
</template>
<script setup>
import { ref } from "vue";
import GeoPreview from "./GeoPreview.vue";
import HeroPreview from "./HeroPreview.vue";
import CrmMetrics from "./CrmMetrics.vue";
import StrategyBoard from "../GeoFunctions/StrategyBoard.vue";
import MonitorBoard from "../GeoFunctions/MonitorBoard.vue";
import Contact from "../Contact/index.vue";
const slides = [
  ["全面诊断品牌 AI 表现","精准发现获客机会","分析品牌曝光、推荐排名与竞争差距，快速发现影响客户选择的关键问题，获取专属优化建议。",6,"查看报告示例","#sample"]
];
const active = ref(0);
const chapters = [
  ["品牌表现分析","掌握品牌曝光与推荐表现","官网引用率仅为 8%，建议优先完善产品选型资料。"],
  ["竞争对手分析","看清品牌与同行的差距","对比同行被引用的部署指南，补充适用版本与实施条件。"],
  ["客户需求分析","发现高价值采购问题","优先回答制造业客户关心的私有化部署与 ERP 对接问题。"],
  ["引用信源分析","找到影响 AI 推荐的内容","优先检查高频引用页面中的产品参数与版本信息。"],
  ["专属优化建议","明确优先投入的方向","完成高优先级任务后，用同一组采购问题复测。"]
];
const ranks = [["竞品 A",42],["竞品 B",27],["本品牌",16]];
const steps = [
  [8,"提交品牌信息","提供品牌资料，确认目标市场"],
  [3,"开展智能诊断","分析品牌表现与竞争差距"],
  [4,"获取专业解读","由顾问解读报告与优化建议"]
];
</script>
<style scoped>
.reader { display:grid; grid-template-columns:30% 1fr; text-align:left; overflow:hidden; margin-bottom:32px }
.directory { background:linear-gradient(125deg,#eef7ff,#e6efff); display:grid; align-content:center; gap:10px; padding:24px }
.reader .directory button { text-align:left; border-radius:12px; padding:16px 20px }
.directory span { display:block; font-size:14px; opacity:.85; margin-top:3px }
.paper { padding:32px 6%; min-width:0 }
.paper-head { display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #e8eff9; padding-bottom:16px; color:var(--ink) }
.paper-head span { color:#2575ee; background:#eff5ff; padding:3px 10px; border-radius:6px; font-size:13px }
.body { display:grid; align-items:center; min-height:372px; padding:12px 0 }
.tip { background:#eef6ff; color:#245cbc; padding:12px 18px; font-size:14px; border-radius:10px }
.rank { display:grid; grid-template-columns:72px 1fr 56px; gap:12px; align-items:center; margin-top:30px }
.rank div,.rank i { display:block; height:14px; border-radius:8px; background:#eff4fb }
.rank i { background:linear-gradient(100deg,#83bdff,#3477ff) }
.rank:nth-child(3) i { background:#9286fc }
.rank:last-child i { background:#19b6ad }
.steps { display:grid; grid-template-columns:repeat(3,1fr); gap:20px }
.invite h2 { color:#0e2c54; font-size:34px; line-height:1.5; margin-bottom:16px }
.invite .art-stage { margin-top:42px; max-width:370px }
</style>
