<template>
  <div class="product">
    <div class="function-banner" @mouseenter="hovered = true" @mouseleave="hovered = false" @focusin="focused = true"
      @focusout="focused = false">
      <div class="wrap split">
        <div><strong>新熙 GEO</strong>
          <h1>{{ current.title }}<br>{{ current.benefit }}</h1>
          <p>{{ current.description }}</p>
          <RouterLink class="cta" :to="current.link || demo">{{ current.action || "预约产品演示" }}</RouterLink>
          <RouterLink :to="current.anchor">{{ current.more }} →</RouterLink>
          <div class="banner-nav">
            <CarouselDots v-model="slide" v-model:paused="paused" :labels="banners.map((b) => b.title)"
              :progress="progress" aria-label="GEO 功能轮播控制" />
          </div>
        </div>
        <HeroPreview :slide="current.scene" />
      </div>
    </div>
    <GeoNav />
    <section class="monitoring">
      <div class="wrap monitoring-intro">
        <h2>全方位洞察品牌 AI 搜索表现</h2>
        <p>精准捕捉市场机会，让每一次品牌曝光更具营销价值</p>
      </div>
      <div v-for="({ id, label, title, benefit, description, points }, index) in monitors" :key="id"
        :class="['monitor-' + id, { tinted: index % 2 === 1 }]">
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
    <section class="monitoring decision">
      <div class="wrap monitoring-intro">
        <h2>AI 智能决策，让营销投入更有价值</h2>
        <p>结合品牌诊断与企业知识库，明确优先优化的内容与方向</p>
      </div>
      <div class="tinted">
        <article id="strategy" class="wrap split monitor">
          <div>
            <strong>06　GEO 智能诊断与策略生成</strong>
            <h3>精准识别营销机会<span>降低营销试错成本</span></h3>
            <p>AI 分析品牌推荐差距，生成按优先级排列的优化清单。</p>
            <div class="check">
              <b>品牌推荐诊断</b>
              <span>对比品牌与竞品的 AI 推荐表现，定位内容缺口。</span>
            </div>
            <div class="check">
              <b>营销机会评估</b>
              <span>根据客户需求、竞争差距和内容覆盖度划分优先级。</span>
            </div>
            <div class="check">
              <b>优化任务生成</b>
              <span>针对诊断结果生成官网更新、内容创作与渠道分发任务。</span>
            </div>
          </div>
          <StrategyBoard />
        </article>
      </div>
      <article id="knowledge" class="wrap split monitor">
        <div>
          <strong>07　企业品牌知识库</strong>
          <h3>沉淀企业专属知识资产<span>让 AI 更懂您的品牌</span></h3>
          <p>统一管理企业资料，为 AI 创作与品牌信息核验提供依据。</p>
          <div class="check">
            <b>多类型资料入库</b>
            <span>支持文档、图片和视频，按产品、资质与案例分类管理。</span>
          </div>
          <div class="check">
            <b>品牌事实管理</b>
            <span>维护产品参数、部署方式与服务范围，关联原始资料。</span>
          </div>
          <div class="check">
            <b>AI 回答核验</b>
            <span>对照官方资料，标记 AI 回答中错误、过期或缺失的信息。</span>
          </div>
        </div>
        <KnowledgeFlow />
      </article>
      <RouterLink class="cta" to="/contact.html?topic=geo-plan#book">获取专属 GEO 优化方案 →</RouterLink>
    </section>
    <div class="execution">
      <section v-for="group in groups" :key="group.title" class="monitoring">
        <div class="wrap monitoring-intro">
          <h2>{{ group.title }}</h2>
          <p>{{ group.subtitle }}</p>
        </div>
        <div v-for="item in group.items" :key="item.id" :class="{ tinted: item.id === 'publish' }">
          <article :id="item.id" class="wrap split campaign monitor">
            <div class="copy">
              <strong>{{ item.number }}　{{ item.name }}</strong>
              <h3>{{ item.title }}<span>{{ item.benefit }}</span></h3>
              <p>{{ item.introduction }}</p>
              <div v-for="[name, detail] in item.points" :key="name" class="check">
                <b>{{ name }}</b><span>{{ detail }}</span>
              </div>
            </div>
            <CampaignDemo :mode="item.id" />
          </article>
        </div>
        <RouterLink class="cta report-link" :to="group.link">{{ group.action }} →</RouterLink>
      </section>
    </div>
    <section class="tinted questions">
      <div class="wrap">
        <h2>常见问答</h2>
        <details v-for="([q, a], i) in faq" :key="q" name="functions" :open="i === 0">
          <summary>{{ q }}</summary>{{ a }}
        </details>
      </div>
    </section>
    <section class="closing">
      <div class="wrap">
        <h2>开启 AI 智能营销，让企业获客更高效</h2>
        <p>预约新熙 GEO 产品演示，体验从品牌洞察到商机转化的全链路智能营销能力。</p>
        <div class="actions">
          <RouterLink class="cta" :to="demo">预约产品演示</RouterLink>
          <RouterLink class="cta secondary" :to="audit">申请品牌诊断</RouterLink>
        </div>
      </div>
    </section>
  </div>
  <SiteFooter />
</template>

<script setup>
import { computed, ref } from "vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import CarouselDots from "../../layout/CarouselDots.vue";
import { useCarousel } from "../../layout/useCarousel";
import GeoNav from "../Geo/GeoNav.vue";
import HeroPreview from "../Geo/HeroPreview.vue";
import CampaignDemo from "./CampaignDemo.vue";
import StrategyBoard from "./StrategyBoard.vue";
import KnowledgeFlow from "./KnowledgeFlow.vue";
import MonitorBoard from "./MonitorBoard.vue";
import { monitors } from "./monitors";

const audit = "/contact.html?topic=geo#book";
const demo = {
  path: "/contact.html",
  query: { intent: "demo", interest: "全栈 GEO 智擎" },
  hash: "#book"
};
const banners = [
  {
    title: "多平台 AI 智能监测", benefit: "品牌表现一目了然", scene: 3,
    description: "自动监测品牌提及、推荐排名与引用来源，智能生成品牌诊断报告，降低人工监测成本。",
    link: audit, action: "申请 GEO 诊断", anchor: "#visibility", more: "了解监测能力"
  },
  {
    title: "AI 智能制定营销策略", benefit: "让每一分投入更有价值", scene: 10,
    description: "综合分析客户需求、竞争差距与内容表现，智能识别营销机会，自动生成优化策略与执行计划。",
    link: "/contact.html?topic=geo-plan#book", action: "获取专属优化方案", anchor: "#strategy", more: "了解智能决策"
  },
  {
    title: "构建企业专属知识库", benefit: "让 AI 更懂您的品牌", scene: 8,
    description: "整合产品资料、技术文档与客户案例，统一品牌信息，提升 AI 内容创作的专业性与准确性。",
    anchor: "#knowledge", more: "了解企业知识库"
  },
  {
    title: "一次创作，多端适配", benefit: "高效生产优质营销内容", scene: 11,
    description: "依托企业知识库与多智能体协同能力，智能生成图文、短视频脚本及直播话术，大幅提升内容生产效率。",
    anchor: "#creation", more: "了解智能创作"
  },
  {
    title: "多平台统一管理", benefit: "让内容分发更高效", scene: 12,
    description: "集中管理多平台媒体账号，智能安排内容发布与营销排期，轻松实现多渠道协同运营。",
    anchor: "#publish", more: "了解全域分发"
  }
];
const hovered = ref(false);
const focused = ref(false);
const { slide, paused, progress } = useCarousel(banners, () => hovered.value || focused.value);
const current = computed(() => banners[slide.value]);
const groups = [
  {
    title: "AI 智能创作与全域分发，让内容营销更高效",
    subtitle: "从优质内容生产到多渠道精准传播，一站式提升品牌影响力",
    link: demo,
    action: "预约 AI 内容营销演示",
    items: [
      {
        id: "creation",
        number: "08",
        name: "AI 多模态内容创作与优化",
        title: "一次创作，多端适配",
        benefit: "降低内容生产成本",
        introduction: "基于企业知识库，将同一选题转化为多种营销素材。",
        points: [
          ["多模态内容生成", "按选题生成官网文章、社媒图文、短视频脚本和直播话术。"],
          ["企业知识调用", "按产品和行业匹配技术参数、产品资料与客户案例。"],
          ["内容智能质检", "核对产品事实与品牌表述，标记潜在违规用语。"]
        ]
      },
      {
        id: "publish",
        number: "09",
        name: "全渠道内容分发与管理",
        title: "全域媒体智能分发",
        benefit: "让优质内容触达更多客户",
        introduction: "集中管理各渠道的发布账号、内容排期与传播数据。",
        points: [
          ["多平台账号管理", "按渠道查看授权账号，选择内容发布账号。"],
          ["内容分发与排期", "设置各渠道发布时间，跟踪待发布与已发布任务。"],
          ["传播数据汇总", "按渠道汇总阅读量、收藏量和视频完播率。"]
        ]
      }
    ]
  },
  {
    title: "从 AI 推荐到销售商机，让营销价值清晰可见",
    subtitle: "关联品牌曝光、客户访问与销售进展，衡量各渠道的获客成效",
    link: audit,
    action: "申请 GEO 诊断",
    items: [
      {
        id: "results",
        number: "10",
        name: "营销效果分析与持续优化",
        title: "精准追踪客户来源",
        benefit: "提升营销投资回报",
        introduction: "追踪客户从访问到留资、转化的过程，识别高价值渠道。",
        points: [
          ["GEO 优化效果分析", "对比优化前后的品牌提及率、推荐排名与官网引用率。"],
          ["高意向线索识别", "结合访问、留资与咨询记录，筛选值得优先跟进的客户。"],
          ["营销效果归因", "关联引荐来源与销售进展，区分 AI 直接引荐和辅助影响。"]
        ]
      }
    ]
  }
];
const faq = [
  ["如何对比品牌和竞品在 AI 搜索中的表现？", "选择相同的 AI 平台和客户问题，对比品牌提及率、推荐位置与引用来源。查看 AI 回答原文，还能了解竞品在哪些选购场景中更常被推荐。"],
  ["能用企业自己的资料生成内容吗？", "可以。将产品文档、企业资质和客户案例导入知识库，AI 创作时可调用相关资料。发布前可核对产品参数与品牌表述，再由团队审核。"],
  ["能同时管理多个平台的发布账号吗？", "可以。账号授权后，可按渠道设置发布排期，查看任务状态和传播数据。可用功能取决于各平台开放的接口与授权范围。"],
  ["如何判断 AI 推荐是否带来了真实客户？", "将访问来源与留资、销售跟进记录关联，单独统计可验证的 AI 引荐。AI 辅助影响、客户自述和来源未知的线索会分开显示。"],
  ["如何预约产品演示，了解 CRM 对接方式？", "点击下方「预约产品演示」，填写联系方式，并在需求中注明使用的 CRM 系统。顾问将结合系统接口和授权范围，确认可对接的线索字段与跟进流程。"]
];
</script>

<style scoped src="/src/newSite/views/GeoFunctions/functions.css"></style>
