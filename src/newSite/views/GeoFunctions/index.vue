<template>
  <div class="product">
    <div class="function-banner">
      <div class="wrap split">
        <div><strong>新熙 GEO</strong>
          <h1>AI 品牌智能诊断<br>与 GEO 营销优化</h1>
          <p>为企业提供一站式智能营销工具，集品牌监测、竞争分析、智能决策、内容优化与效果追踪于一体，帮助企业持续提升 AI 搜索竞争力。。</p>
          <RouterLink class="cta" :to="audit">申请 GEO 诊断</RouterLink>
          <RouterLink to="#visibility">了解产品功能 →</RouterLink>
        </div>
        <HeroPreview :scenes="[3, 8]" />
      </div>
    </div>
    <GeoNav />
    <section class="monitoring">
      <div class="wrap">
        <h2>全方位洞察品牌 AI 搜索表现</h2>
        <p>精准捕捉市场机会，让每一次品牌曝光更具营销价值</p>
      </div>
      <div v-for="({ id, label, title, benefit, description, points }, index) in monitors" :key="id"
        :class="{ tinted: index % 2 === 1 }">
        <article :id="id" class="wrap split monitor">
          <div><strong>0{{ index + 1 }}　{{ label }}</strong>
            <h3>{{ title }}<span>{{ benefit }}</span></h3>
            <p>{{ description }}</p>
            <div class="check" v-for="[name, text] in points" :key="name">
              <b>{{ name }}</b><span>{{ text }}</span>
            </div>
          </div>
          <MonitorBoard :id="id" class="board" />
        </article>
      </div>
      <RouterLink class="cta report-link" :to="audit">获取品牌 AI 诊断报告 →</RouterLink>
    </section>
    <div class="execution">
      <section class="tinted">
        <div class="wrap">
          <h2>从发现问题到制定策略，让 AI 找到营销突破口</h2>
          <p>从客户需求和竞争差距出发，确定优先优化的内容，用企业知识库为每一项营销行动提供依据。</p>
          <article id="strategy" class="split monitor">
            <div>
              <strong>06　GEO 智能诊断与策略生成</strong>
              <h3>精准识别营销机会，自动生成优化方案</h3>
              <p>从品牌推荐不足的原因入手，AI 为营销团队列出优先任务，明确先改哪个页面、补充哪些资料。</p>
              <div class="check">
                <b>自动诊断推荐不足的原因</b>
                <span>对比 AI 回答与竞品信源，定位影响品牌推荐的内容缺口。</span>
              </div>
              <div class="check">
                <b>智能评估营销优先级</b>
                <span>结合客户需求、竞争差距与内容覆盖情况，优先解决影响采购决策的问题。</span>
              </div>
              <div class="check">
                <b>生成营销任务与执行计划</b>
                <span>把诊断建议拆解为官网更新、选型指南编写和案例补充等具体任务。</span>
              </div>
            </div>
            <StrategyBoard />
          </article>
          <article id="knowledge">
            <h3>07　构建企业专属知识库，让 AI 更懂您的品牌</h3>
            <p>统一管理品牌资料、产品信息、客户案例与行业资质，为 AI 智能创作和品牌认知优化提供可信依据。</p>
            <KnowledgeFlow />
          </article>
        </div>
      </section>
      <div v-for="(item, index) in campaigns" :key="item.id" :class="{ tinted: index % 2 === 1 }">
        <article :id="item.id" class="wrap split campaign">
          <div class="copy">
            <span class="step-number">{{ item.number }}</span>
            <h3>{{ item.name }}</h3>
            <p>{{ item.introduction }}</p>
            <div v-if="item.id === 'creation'" class="topic"><strong>示例选题</strong>制造企业如何选择支持私有化部署的 CRM？</div>
            <ul>
              <li v-for="[icon, name, detail] in item.points" :key="name">
                <component :is="icon" aria-hidden="true" />
                <b>{{ name }}</b><span>{{ detail }}</span>
              </li>
            </ul>
            <RouterLink v-if="item.id === 'results'" class="cta" :to="audit">申请 GEO 诊断 →</RouterLink>
          </div>
          <CampaignDemo :mode="item.id" />
        </article>
      </div>
    </div>
    <section class="tinted">
      <div class="wrap">
        <h2>常见问答</h2>
        <details v-for="([q, a], i) in faq" :key="q" name="functions" :open="i === 0">
          <summary>{{ q }}</summary>{{ a }}
        </details>
      </div>
    </section>
  </div>
  <SiteFooter />
</template>

<script setup>
import {
  CircleCheck,
  Connection,
  DataAnalysis,
  Document,
  Promotion,
  Refresh,
  TrendCharts,
  User,
  VideoCamera
} from "@element-plus/icons-vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import GeoNav from "../Geo/GeoNav.vue";
import HeroPreview from "../Geo/HeroPreview.vue";
import CampaignDemo from "./CampaignDemo.vue";
import StrategyBoard from "./StrategyBoard.vue";
import KnowledgeFlow from "./KnowledgeFlow.vue";
import MonitorBoard from "./MonitorBoard.vue";
import { monitors } from "./monitors";

const audit = "/contact.html?topic=geo#book";
const campaigns = [
  {
    id: "creation",
    number: "08",
    name: "AI 多模态内容创作与优化",
    introduction: "一次创作，多渠道适配，高效提升内容生产力。",
    points: [
      [Document, "图文创作", "将产品资料写成官网指南和社媒图解"],
      [VideoCamera, "影音脚本", "为短视频安排分镜，为直播撰写话术"],
      [CircleCheck, "发布质检", "核对事实、品牌口径与合规要求"]
    ]
  },
  {
    id: "publish",
    number: "09",
    name: "全渠道内容分发与管理",
    introduction: "统一管理营销渠道，提升内容传播效率",
    points: [
      [User, "账号管理", "按授权范围选择发布账号"],
      [Promotion, "发布排期", "查看各渠道已发布和待发布的任务"],
      [TrendCharts, "数据回流", "汇总阅读量、收藏量和视频完播率"]
    ]
  },
  {
    id: "results",
    number: "10",
    name: "营销效果分析与持续优化",
    introduction: "提升内容专业性，降低品牌传播风险",
    points: [
      [Refresh, "同题复测", "固定问题和平台，对比优化前后的回答"],
      [DataAnalysis, "效果分析", "查看品牌提及、推荐与官网引用的变化"],
      [Connection, "来源归因", "区分直接引荐、辅助影响和待确认线索"]
    ]
  }
];
const faq = [
  [
    "如何监测品牌与竞争对手的推荐表现？",
    "通过品牌可见度监测与竞品排名分析，按固定问题和平台追踪品牌及竞品在主流 AI 中的提及率、推荐率、声量占比和平均推荐位置，并对比 AI 推荐同行时提到的产品功能、行业经验与客户案例，定位内容差距与优化方向。"
  ],
  [
    "如何发现 AI 推荐中的品牌信息错误？",
    "通过品牌事实智能核验，对照企业官方资料比对 AI 回答中的产品参数、服务范围与价格条件，识别错误、过期信息和缺失的适用条件；同时保留原始回答与引用网页，方便团队核对依据、修订公开资料后用原问题复测。"
  ],
  [
    "能否使用企业自己的知识库生成内容？",
    "支持。可统一管理品牌资料、产品信息、客户案例与行业资质，构建企业专属知识库；AI 创作时以知识库内容为可信依据，生成官网指南、社媒图文与影音脚本，并经事实、品牌口径与合规质检后发布。"
  ],
  [
    "是否支持多渠道内容发布与管理？",
    "支持。可按授权范围管理各平台发布账号，统一安排发布排期，查看已发布与待发布任务，并汇总阅读量、收藏量和视频完播率等数据回流，便于评估不同渠道的传播表现。"
  ],
  [
    "如何追踪 AI 推荐带来的客户线索？",
    "结合落地页访问、留资来源和销售跟进记录，区分直接引荐、辅助影响与待确认线索，评估内容和 AI 推荐对商机的实际贡献；来源无法确认时保留未知，不虚增归因，并可固定问题与平台复测优化前后的变化。"
  ]
];
</script>

<style scoped src="/src/newSite/views/GeoFunctions/functions.css"></style>
