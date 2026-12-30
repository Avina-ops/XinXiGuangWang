<template>
  <div class="product">
    <div class="function-banner">
      <div class="wrap split">
        <div><strong>新熙 GEO</strong>
          <h1>品牌 AI 诊断与<br>智能营销优化</h1>
          <p>从品牌监测、竞争洞察到内容创作与效果验证，让每一次营销优化都有依据。</p>
          <RouterLink class="cta" :to="audit">申请 GEO 诊断</RouterLink>
          <RouterLink to="#visibility">了解产品功能 →</RouterLink>
        </div>
        <Panel title="品牌监测工作台" />
      </div>
    </div>
    <GeoNav />
    <section class="monitoring">
      <div class="wrap">
        <h2>全方位洞察品牌在 AI 搜索中的表现</h2>
        <p>从品牌可见度、竞争格局到用户需求与品牌口碑，发现值得优化的机会</p>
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
          <h2>从品牌知识构建到全域内容传播，一站式 GEO 智能营销</h2>
          <p>以企业真实知识为基础，连接内容创作、渠道传播与营销效果验证</p>
          <article id="knowledge">
            <h3>06　品牌知识库</h3>
            <p>汇集企业资料，核对产品信息，让 AI 创作的每一份内容都有据可查。</p>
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
import CampaignDemo from "./CampaignDemo.vue";
import KnowledgeFlow from "./KnowledgeFlow.vue";
import MonitorBoard from "./MonitorBoard.vue";
import { monitors } from "./monitors";
import GeoNav from "../Geo/GeoNav.vue";
import Panel from "../Geo/Panel.vue";
import SiteFooter from "../../layout/SiteFooter.vue";

const audit = "/contact.html?topic=geo#book";
const campaigns = [
  {
    id: "creation",
    number: "07",
    name: "AI 多模态内容创作与优化",
    introduction: "一次选题，生成官网文章、社媒图文、短视频脚本和直播话术。",
    points: [
      [Document, "图文创作", "将产品资料写成官网指南和社媒图解"],
      [VideoCamera, "影音脚本", "为短视频安排分镜，为直播撰写话术"],
      [CircleCheck, "发布质检", "核对事实、品牌口径与合规要求"]
    ]
  },
  {
    id: "publish",
    number: "08",
    name: "全渠道内容分发与管理",
    introduction: "统一管理授权账号，按渠道安排发布时间，跟踪内容的曝光、互动与观看表现。",
    points: [
      [User, "账号管理", "按授权范围选择发布账号"],
      [Promotion, "发布排期", "查看各渠道已发布和待发布的任务"],
      [TrendCharts, "数据回流", "汇总阅读量、收藏量和视频完播率"]
    ]
  },
  {
    id: "results",
    number: "09",
    name: "营销效果分析与持续优化",
    introduction: "用相同问题复测 AI 回答，对比不同策略的效果。再通过访问与留资记录，单独核对客户来源。",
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
