export const layers = [
  {
    title: "统一接入层",
    en: "ACCESS",
    role: "接收来自各渠道和业务系统的请求。",
    items: ["企业门户", "企业微信", "短视频平台", "海外媒体", "API / Webhook"],
  },
  {
    title: "业务应用层",
    en: "APPLICATIONS",
    role: "承载三大业务云、行业套件与智能体应用。",
    items: ["全域获客云", "可信内容工场", "数智经营云", "行业套件", "智能体应用"],
  },
  {
    title: "公共服务层",
    en: "SHARED SERVICES",
    role: "为各应用统一校验权限、核算费用并记录操作。",
    items: ["AI 网关", "成本管理", "内容服务", "身份与权限", "审计日志", "消息总线"],
  },
  {
    title: "智能体编排层",
    en: "AGENT ORCHESTRATION",
    role: "协调智能体分工、工具调用与人工审核。",
    items: ["多智能体协作", "MCP / A2A", "技能中心", "上下文工程", "人工审核"],
  },
  {
    title: "数据与模型层",
    en: "DATA & MODELS",
    role: "从授权资料中检索知识，提供模型调用与数据分析服务。",
    items: ["客户数据平台", "向量数据库", "模型评测", "CID-CORE", "知识图谱", "数据分析"],
  },
  {
    title: "基础设施层",
    en: "INFRASTRUCTURE",
    role: "为应用和模型提供计算、存储与网络资源。",
    items: ["混合云", "Kubernetes", "GPU 算力池", "CDN", "多地互备", "弹性伸缩"],
  },
];

export const mechanisms = [
  {
    title: "上下文工程",
    en: "Context Engineering",
    summary: "匹配任务所需的知识与规则",
    desc: "从授权资料中提取相关信息，结合业务规则生成执行指令。",
  },
  {
    title: "技能编排",
    en: "Skill Orchestration",
    summary: "复用常用业务操作",
    desc: "将内容生成、资料核验等操作封装为技能，供不同流程调用。",
  },
  {
    title: "权限与审计",
    en: "Security & Audit",
    summary: "校验访问权限，记录关键操作",
    desc: "调用工具前核对角色权限，执行后记录操作与审核结果。",
  },
  {
    title: "工具与智能体互联",
    en: "MCP / A2A",
    summary: "连接外部工具与其他智能体",
    desc: "通过 MCP 接入工具和数据源，通过 A2A 协调智能体之间的任务。",
  },
  {
    title: "链路追踪与评测",
    en: "Tracing & Evaluation",
    summary: "定位运行异常，评估输出质量",
    desc: "通过 OpenTelemetry 追踪调用过程，用统一测试集对比不同版本的输出。",
  },
  {
    title: "模型与算力调度",
    en: "CID-CORE",
    summary: "按任务需求分配资源",
    desc: "CID-CORE 依据任务需求和资源策略，协调模型调用与算力分配。",
  },
];
