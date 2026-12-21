<template>
  <section id="technology" class="section section-dark grid-bg-dark">
    <div class="glow-orb" style="width:400px; height:400px; background:rgba(37,99,235,0.25); top:10%; right:-100px">
    </div>
    <div class="container">
      <div class="sec-head center reveal">
        <div v-if="tag" class="sec-tag cyan">{{ tag }}</div>
        <h2 class="sec-title">{{ title }}<span class="hl">{{ hl }}</span></h2>
        <p v-if="desc" class="sec-desc">{{ desc }}</p>
      </div>
      <div class="arch-layers reveal">
        <div v-for="layer in layers" :key="layer.id" class="arch-layer">
          <div class="arch-layer-name"><span class="arch-layer-id">{{ layer.id }}</span><span
              class="arch-layer-title">{{ layer.title }}</span></div>
          <div class="arch-layer-items"><span v-for="item in layer.items" :key="item" class="arch-item">{{ item
              }}</span>
          </div>
        </div>
      </div>
      <p v-if="note" class="arch-note">{{ note }}</p>
    </div>
  </section>
  <section class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div v-if="mechTag" class="sec-tag cyan">{{ mechTag }}</div>
        <h2 class="sec-title">{{ mechTitle }}<span class="hl">{{ mechHl }}</span></h2>
        <p v-if="mechDesc" class="sec-desc">{{ mechDesc }}</p>
      </div>
      <div class="mechanism-grid">
        <div v-for="(item, i) in mechanisms" :key="item.title" class="mechanism-card reveal"
          :class="i % 3 ? 'reveal-delay-' + (i % 3) : ''">
          <div class="mechanism-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg></div>
          <div class="mechanism-title">{{ item.title }}</div>
          <p class="mechanism-desc">{{ item.desc }}</p>
        </div>
      </div>
      <div v-if="more" class="reveal arch-more">
        <RouterLink class="btn btn-outline-light" to="/technology.html">深入了解技术架构
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  tag: { type: String, default: "" },
  title: { type: String, required: true },
  hl: { type: String, default: "" },
  desc: { type: String, default: "" },
  note: { type: String, default: "" },
  mechTag: { type: String, default: "" },
  mechTitle: { type: String, default: "六大核心" },
  mechHl: { type: String, default: "工程机制" },
  mechDesc: { type: String, default: "" },
  more: Boolean,
});

const layers = [
  {
    id: "LAYER 06",
    title: "基础设施与云服务层",
    items: ["混合云部署", "容器化 K8s", "GPU 算力池", "CDN 加速", "多地互备", "弹性伸缩"],
  },
  {
    id: "LAYER 05",
    title: "数据与智能底座层",
    items: ["CDP 客户数据平台", "向量数据库", "数据飞轮", "模型中枢 CID-CORE", "知识图谱", "BI 报表"],
  },
  {
    id: "LAYER 04",
    title: "智能体协同编排层",
    items: ["Agentic Orchestration", "MCP / A2A 连接总线", "Skills 中心", "上下文工程", "人机边界 HITL"],
  },
  {
    id: "LAYER 03",
    title: "能力中台 / 公共服务层",
    items: ["AI 统一网关", "FinOps 治理", "内容生成服务", "身份与权限", "审计日志", "消息总线"],
  },
  {
    id: "LAYER 02",
    title: "业务应用与编排层",
    items: ["全域获客云", "可信内容工场", "数智经营云", "战略行业套件", "Agentic App"],
  },
  {
    id: "LAYER 01",
    title: "统一接入层",
    items: ["官网 / 门户", "企业微信", "短视频平台", "海外媒体", "API / Webhook"],
  },
];

const mechanisms = [
  {
    title: "上下文工程 Context Engineering",
    desc: "让智能体精准理解业务语义与用户意图，动态构建上下文，告别反复调教 Prompt 的低效循环。",
    icon: [
      "M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z",
      "M19 11a7 7 0 0 1-14 0M12 18v3",
    ],
  },
  {
    title: "AI Foundry 能力流水线",
    desc: "能力生产标准化流水线，将业务经验沉淀为可复用的 Skills 与数字资产，实现能力的规模化生产与复用。",
    icon: [
      "M18 8h1a4 4 0 0 1 0 8h-1",
      "M6 8H5a4 4 0 0 0 0 8h1",
      "M8 8v8M12 6v12M16 8v8",
    ],
  },
  {
    title: "权限、合规、安全与审计",
    desc: "全生命周期治理体系，满足政企数据不出域、人责可追溯的安全红线，让 AI 应用安全可信。",
    icon: [
      "M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z",
      "M8 10V7a4 4 0 0 1 8 0v3",
    ],
  },
  {
    title: "MCP / A2A 连接协议",
    desc: "标准化连接总线，打通内外工具与智能体协作，构建开放、可扩展的 Agentic 生态体系。",
    icon: [
      "M6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
      "M18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
      "M18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
      "M8.5 10.5l7-3M8.5 13.5l7 3",
    ],
  },
  {
    title: "可观测性治理与评估",
    desc: "基于 OTel 的全链路可观测 + 数据飞轮与黄金评测集，持续监控并优化智能体表现。",
    icon: ["M3 12h4l3-9 4 18 3-9h4"],
  },
  {
    title: "CID-CORE 智能运营中枢",
    desc: "一体化智能运营中台，统一模型调度与算力治理，让 AI 能力始终稳定、可控、高效。",
    icon: [
      "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
      "M9 9h6v6H9z",
      "M9 1v2M15 1v2M9 21v2M15 21v2M1 9h2M1 15h2M21 9h2M21 15h2",
    ],
  },
];
</script>

<style scoped>
.arch-note {
  margin: 22px 0 0;
  color: #9fb4d6;
  font-size: 13px;
  letter-spacing: 0.04em;
  text-align: center;
}

.arch-more {
  margin-top: 50px;
  text-align: center;
}
</style>
