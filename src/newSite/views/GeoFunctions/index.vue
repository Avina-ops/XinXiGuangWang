<template>
  <div class="product">
    <div class="function-banner">
      <div class="wrap split">
        <div><strong>新熙 GEO</strong>
          <h1>看清 AI 推荐表现<br>精准提升品牌获客能力</h1>
          <p>从多平台品牌监测、竞争情报分析，到 AI 内容创作、全域传播与商机追踪，新熙 GEO 为企业提供一站式智能营销工具。</p>
          <RouterLink class="cta" :to="audit">申请 GEO 诊断</RouterLink>
          <RouterLink to="#visibility">了解产品功能 →</RouterLink>
        </div>
        <HeroPreview :scenes="[3, 8]" />
      </div>
    </div>
    <GeoNav />
    <section class="monitoring">
      <div class="wrap">
        <h2>全面掌握品牌在 AI 搜索中的表现</h2>
        <p>看清 AI 在哪些场景推荐您的品牌、为何推荐同行，以及哪些信息影响客户选择。</p>
      </div>
      <div v-for="({ id, label, title, description, points }, index) in monitors" :key="id"
        :class="{ tinted: index % 2 === 1 }">
        <article :id="id" class="wrap split monitor">
          <div><strong>0{{ index + 1 }}　{{ label }}</strong>
            <h3>{{ title }}</h3>
            <p>{{ description }}</p>
            <div class="check" v-for="point in points" :key="point.name">
              <b>{{ point.name }}</b><span>{{ point.text }}</span>
            </div>
          </div>
          <MonitorBoard :id="id" class="board" />
        </article>
      </div>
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
            <h3>07　企业品牌知识库</h3>
            <p>让 AI 准确理解您的品牌与产品。</p>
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
    introduction: "一次选题，生成多渠道营销内容。",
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
    "提及和推荐有什么区别？",
    "回答出现品牌名即可计入提及。明确建议选择该品牌才计入推荐。"
  ],
  [
    "同一回答提到品牌三次怎么算？",
    "计算提及率时，这条回答只计一次。"
  ],
  [
    "没有显示引用链接，算没有引用官网吗？",
    "无法观察引用信息的回答不进入官网引用率分母。全部不可观察时显示暂无数据。"
  ],
  [
    "发现 AI 写错了产品参数怎么办？",
    "保存回答原文，核对有效资料与版本，更新有问题的内容，再用原问题复测。"
  ],
  [
    "如何判断内容带来了商机？",
    "查看落地页、留资来源和跟进记录。来源无法确认时保留未知，单独查看 AI 表现。"
  ]
];
</script>

<style scoped src="/src/newSite/views/GeoFunctions/functions.css"></style>
