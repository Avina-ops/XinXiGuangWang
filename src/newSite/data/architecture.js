export const layers = [
  {
    id: "LAYER 06",
    title: "基础设施与云服务层",
    items: ["混合云部署", "容器化 K8s", "GPU 算力池", "CDN 加速", "多地互备", "弹性伸缩"],
  },
  {
    id: "LAYER 05",
    title: "数据与智能底座层",
    items: ["CDP 客户数据平台", "向量数据库", "评测数据回流", "模型中枢 CID-CORE", "知识图谱", "BI 报表"],
  },
  {
    id: "LAYER 04",
    title: "智能体协同编排层",
    items: ["Agentic Orchestration", "MCP / A2A 连接总线", "Skills 中心", "上下文工程", "人机协同审核（HITL）"],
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

export const mechanisms = [
  {
    title: "上下文工程",
    en: "Context Engineering",
    summary: "为当前任务匹配知识与指令",
    desc: "根据用户意图与业务规则动态组织上下文，为智能体提供与当前任务相关的知识和指令。",
  },
  {
    title: "能力流水线",
    en: "AI Foundry",
    summary: "把业务流程封装成可复用的技能",
    desc: "将业务规则与操作流程封装为智能体技能（Skills），支持跨场景编排与复用。",
  },
  {
    title: "权限、合规、安全与审计",
    en: "Security & Audit",
    summary: "控制数据访问，追溯操作责任",
    desc: "全生命周期治理体系，满足政企数据不出域、人责可追溯的安全红线，让 AI 应用安全可信。",
  },
  {
    title: "连接协议",
    en: "MCP / A2A",
    summary: "连接外部工具与其他智能体",
    desc: "标准化连接总线，打通内外工具与智能体协作，构建开放、可扩展的 Agentic 生态体系。",
  },
  {
    title: "可观测性治理与评估",
    en: "Observability & Evaluation",
    summary: "追踪调用链路，比较版本质量",
    desc: "通过 OpenTelemetry 追踪智能体调用链路，结合基准测试集评估不同版本的响应质量。",
  },
  {
    title: "智能运营中枢",
    en: "CID-CORE",
    summary: "统一调度模型与算力",
    desc: "一体化智能运营中台，统一模型调度与算力治理，让 AI 能力始终稳定、可控、高效。",
  },
];
