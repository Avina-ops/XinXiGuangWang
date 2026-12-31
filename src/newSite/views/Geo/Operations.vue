<template>
  <GeoPreview label="新熙 GEO 运营服务" :slides="slides" :link="plan" action="获取专属运营方案"
    :closing="['让专业团队成为您的 GEO 营销助手','结合行业特点与业务目标，获取专属运营方案。','咨询服务顾问',consult]">
    <section class="band">
      <div class="inner">
        <h2>专业团队全程护航，让 GEO 营销更高效</h2>
        <p>从营销策略到内容执行，新熙用自研 AI 平台协助团队完成日常运营。</p>
        <div class="quad">
          <div v-for="[scene,title,copy] in advantages" :key="title" class="tile sheet">
            <div class="mini"><HeroPreview :slide="scene" /></div>
            <h3>{{ title }}</h3><p>{{ copy }}</p>
          </div>
        </div>
      </div>
    </section>
    <section id="services" class="band ice">
      <div class="inner">
        <h2>五大运营服务，持续提升品牌 AI 搜索竞争力</h2>
        <p>围绕客户选购时的关键问题，制定策略、发布内容、追踪推荐变化。</p>
        <div class="tabs" role="group" aria-label="运营服务内容">
          <button v-for="(s,i) in services" :key="s[0]" :aria-pressed="active===i" @click="active=i">{{ s[0] }}</button>
        </div>
        <div class="two sheet showcase">
          <div class="pitch">
            <small>0{{ active+1 }}　{{ item[0] }}</small>
            <h3>{{ item[1] }}</h3><p>{{ item[2] }}</p>
            <ul class="checks"><li v-for="point in item[3]" :key="point">{{ point }}</li></ul>
          </div>
          <div class="preview">
            <CrmMetrics v-if="active===0"/>
            <StrategyBoard v-else-if="active===1"/>
            <CampaignDemo v-else-if="active===2" mode="creation"/>
            <MonitorBoard v-else-if="active===3" id="sources"/>
            <CampaignDemo v-else mode="results"/>
          </div>
        </div>
      </div>
    </section>
    <section class="band">
      <div class="inner">
        <h2>从品牌曝光到销售商机，运营成效清晰可见</h2>
        <p>对比优化前后的 AI 推荐表现，结合销售线索评估获客成效。</p>
        <div class="two">
          <img class="case-photo" src="/website/team-sales.webp" loading="lazy" alt="企业销售团队沟通产品方案">
          <div class="pitch">
            <small>运营效果示例</small><h3>制造业 CRM · 产品选型推广</h3>
            <p>围绕私有化部署和 ERP 对接，补充选型指南与制造业应用案例。</p>
            <CrmMetrics results/>
            <p>58 条有效销售线索中，12 条可验证为 AI 引荐。</p>
            <RouterLink class="action" to="/geo-report.html#sample">查看诊断报告示例 →</RouterLink>
          </div>
        </div>
      </div>
    </section>
    <section class="band ice">
      <div class="inner">
        <h2>每一步都有交付，运营进度清晰可查</h2>
        <p>从首次诊断到持续优化，随时了解团队完成了哪些工作。</p>
        <div class="quad flow">
          <div class="tile" v-for="([scene,name,copy,output],i) in stages" :key="name">
            <div class="mini"><HeroPreview :slide="scene"/></div>
            <h3>0{{ i+1 }}　{{ name }}</h3><p>{{ copy }}</p><strong>{{ output }}</strong>
          </div>
        </div>
      </div>
    </section>
  </GeoPreview>
</template>
<script setup>
import { ref, computed } from "vue";
import GeoPreview from "./GeoPreview.vue";
import HeroPreview from "./HeroPreview.vue";
import CrmMetrics from "./CrmMetrics.vue";
import StrategyBoard from "../GeoFunctions/StrategyBoard.vue";
import MonitorBoard from "../GeoFunctions/MonitorBoard.vue";
import CampaignDemo from "../GeoFunctions/CampaignDemo.vue";
const plan = "/contact.html?topic=geo-plan&project=GEO运营服务#book";
const consult = "/contact.html?topic=geo-plan&project=运营顾问咨询#book";
const slides = [
  ["一站式 GEO 运营服务","让企业营销更省心","从品牌诊断、策略制定到内容传播与效果优化，专业团队全程协同，降低企业营销运营成本。",4,"咨询服务顾问",consult],
  ["AI 与专业团队协同","让品牌更容易被推荐","依托新熙 GEO 智能营销平台，持续优化产品内容和传播渠道，让 AI 更容易理解和引用品牌信息。",11,"了解服务内容","#services"]
];
const advantages = [
  [8,"自主研发平台","七大 AI 核心引擎，提升执行效率"],
  [10,"专属策略定制","围绕行业需求与业务目标制定方案"],
  [4,"专业团队协同","统筹策划、创作与发布，减少沟通成本"],
  [3,"运营成果可视","查看发布进度与品牌推荐变化"]
];
const services = [
  ["品牌全维诊断","看清竞争差距，找准增长机会","对比品牌与同行在 AI 回答中的表现，找出影响客户选型的关键问题。",["品牌可见度诊断","竞争对手分析","客户搜索需求洞察"]],
  ["专属营销策略","锁定高价值需求，减少无效投入","结合客户采购意图和产品优势，确定重点选题与执行顺序。",["目标客户分析","重点问题筛选","营销计划制定"]],
  ["优质内容生产","持续产出专业内容，降低制作成本","基于企业知识库，由多个智能体协同生成不同渠道的营销素材。",["专业选题策划","图文与影音创作","品牌事实核验"]],
  ["品牌信源建设","增强品牌可信度，提升 AI 引用机会","完善官网产品资料，结合行业媒体与专业社区补充可信的引用来源。",["官网内容优化","行业媒体传播","品牌信息管理"]],
  ["营销效果优化","追踪获客成效，让投入更有价值","结合 AI 推荐变化、客户咨询与销售线索，调整下一阶段的内容和渠道投入。",["AI 推荐效果复测","客户来源分析","运营策略调整"]]
];
const active = ref(0);
const item = computed(()=>services[active.value]);
const stages = [
  [6,"诊断评估","分析品牌与竞品表现","品牌诊断报告"],
  [10,"策略定制","制定专属营销计划","GEO 运营方案"],
  [12,"运营执行","制作内容并按渠道发布","内容及发布记录"],
  [3,"持续优化","复盘效果并调整策略","营销效果报告"]
];
</script>
