export const layers = [
  {
    title: "统一接入层",
    en: "ACCESS",
    role: "汇集来自企业门户、社交平台和外部系统的业务请求。",
    items: ["官网 / 门户", "企业微信", "短视频平台", "海外媒体", "API / Webhook"],
  },
  {
    title: "业务应用与编排层",
    en: "APPLICATIONS",
    role: "通过三大业务云、行业套件和智能体应用组织具体业务流程。",
    items: ["全域获客云", "可信内容工场", "数智经营云", "战略行业套件", "Agentic App"],
  },
  {
    title: "能力中台与公共服务层",
    en: "SHARED SERVICES",
    role: "为各类应用提供共用服务，统一校验权限、管理成本并记录操作。",
    items: ["AI 统一网关", "FinOps 治理", "内容生成服务", "身份与权限", "审计日志", "消息总线"],
  },
  {
    title: "智能体协同编排层",
    en: "AGENT ORCHESTRATION",
    role: "组织工具调用、智能体协作和人工确认，协调各步骤使用的上下文。",
    items: ["Agentic Orchestration", "MCP / A2A 连接总线", "Skills 中心", "上下文工程", "人机协同审核（HITL）"],
  },
  {
    title: "数据与智能底座层",
    en: "DATA & INTELLIGENCE",
    role: "从授权数据中检索资料，为任务提供模型调用与分析支持。",
    items: ["CDP 客户数据平台", "向量数据库", "评测数据回流", "模型中枢 CID-CORE", "知识图谱", "BI 报表"],
  },
  {
    title: "基础设施与云服务层",
    en: "INFRASTRUCTURE",
    role: "通过混合云、容器和弹性资源承载计算、存储与网络服务。",
    items: ["混合云部署", "容器化 Kubernetes（K8s）", "GPU 算力池", "CDN 加速", "多地互备", "弹性伸缩"],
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
    desc: "全生命周期治理体系，满足政企数据不出域、人责可追溯的安全红线，让 AI 按角色限制资料与工具的访问范围，记录关键操作与审核结果。",
  },
  {
    title: "连接协议",
    en: "MCP / A2A",
    summary: "连接外部工具与其他智能体",
    desc: "MCP 用于连接工具和数据源，A2A 用于智能体间任务协作。",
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
    desc: "一体化智能运营中台，统一协调模型调度与算力使用，结合任务需求和资源策略管理执行过程。",
  },
];
