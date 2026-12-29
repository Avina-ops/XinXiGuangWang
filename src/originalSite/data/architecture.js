export const layers = [
  {
    title: "业务应用层",
    en: "BUSINESS APPLICATIONS",
    role: "面向营销、内容创作与经营管理场景，整合智能体和产品能力，支持不同业务团队协同工作。",
    items: [
      "全域获客云",
      "可信内容工场",
      "数智经营云",
      "行业解决方案"
    ]
  },
  {
    title: "智能体编排层",
    en: "AGENT ORCHESTRATION",
    role: "通过任务分解、智能调度与工作流编排，协调多个智能体执行复杂任务，在关键环节引入人工决策。",
    items: [
      "多智能体协同",
      "工作流编排",
      "技能中心",
      "人机协同"
    ]
  },
  {
    title: "AI 统一网关层",
    en: "AI GATEWAY",
    role: "统一管理多模型接入、调用权限与资源调度，计量模型用量，为成本分析与资源配置提供依据。",
    items: [
      "模型路由",
      "调用管理",
      "Token 计量",
      "AI FinOps"
    ]
  },
  {
    title: "企业知识与数据层",
    en: "KNOWLEDGE & DATA",
    role: "整合企业知识、业务数据与行业规则，在权限范围内为智能体提供与任务相关的资料和可信依据。",
    items: [
      "企业知识库",
      "RAG 检索",
      "上下文工程",
      "数据治理"
    ]
  },
  {
    title: "开放集成层",
    en: "OPEN INTEGRATION",
    role: "通过开放协议与标准接口连接企业业务系统、外部工具与智能体服务，支持跨系统数据共享与业务协同。",
    items: [
      "MCP",
      "A2A",
      "API",
      "CRM / ERP / OA"
    ]
  },
  {
    title: "基础设施层",
    en: "INFRASTRUCTURE",
    role: "提供计算、存储、网络与运行环境支持，适配不同规模企业的业务负载、部署模式与扩展需求。",
    items: [
      "云端部署",
      "容器管理",
      "算力资源",
      "弹性扩展"
    ]
  }
];

export const mechanisms = [
  {
    title: "上下文工程",
    en: "Context Engineering",
    summary: "让 AI 理解企业业务语境",
    desc: "结合企业知识、历史沟通、业务规则与当前任务，筛选相关资料，明确执行约束和输出要求，帮助智能体理解具体业务需求。"
  },
  {
    title: "检索增强生成",
    en: "Retrieval-Augmented Generation · RAG",
    summary: "让智能生成有据可依",
    desc: "从授权知识库中检索与任务相关的资料，为模型提供原文与出处，方便业务人员核对产品参数、条款和适用范围。"
  },
  {
    title: "智能体技能中心",
    en: "Agent Skills",
    summary: "让企业经验转化为可复用的智能能力",
    desc: "将资料核验、内容编制等标准流程封装为可调用的技能，统一输入要求与处理规则，供不同团队按业务需要组合复用。"
  },
  {
    title: "多智能体协同",
    en: "Multi-Agent Collaboration",
    summary: "让复杂任务实现专业化分工",
    desc: "围绕业务目标拆解任务，按依赖关系分配信息检索、内容创作与结果复核工作，汇总各环节的执行结果。"
  },
  {
    title: "开放协议与系统互联",
    en: "MCP & A2A",
    summary: "连接企业系统与智能体生态",
    desc: "通过 MCP 接入工具与数据资源，借助 A2A 协调智能体之间的任务，并通过企业系统接口在授权范围内查询信息、执行业务操作。"
  },
  {
    title: "人机协同与决策控制",
    en: "Human-in-the-Loop",
    summary: "让关键决策始终掌握在人手中",
    desc: "在内容发布、商务报价等关键环节设置人工审核与授权机制，遇到异常时转交负责人处理，保留审核意见与执行记录。"
  }
];
