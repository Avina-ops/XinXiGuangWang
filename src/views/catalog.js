export const clouds = [
  {
    id: 0,
    name: "全域获客云",
    value: "12 款标准产品全景， 让客户找到你，也让你找到客户。",
    products: [
      {
        name: "智站通",
        description: "一次建设，连接多端与全球市场",
        en: "AllTouch Site",
        intro:
          "全域建站与 B2A 门户，60+ 语种全球化建站能力，快速搭建品牌官网与海外门户，让企业拥有全球数字门面。",
        tags: ["全域建站", "B2A 门户", "60+ 语种"],
      },
      {
        name: "智名片",
        description: "让每一次分享成为商机入口",
        en: "SmartCard",
        intro:
          "AI 富媒体电子名片与销售雷达，让每一次名片交换都成为可追踪、可孵化的商机起点。",
        tags: ["电子名片", "行为雷达"],
      },
      {
        name: "商机引擎",
        description: "洞察采购需求，拓展 B2B 商机",
        en: "LeadEngine",
        intro:
          "B2B 合规分发与智能拓词，高权重渠道布局，精准捕捉高意向采购商机，提升营销投入的可追踪性与转化效率。",
        tags: ["B2B 分发", "智能拓词"],
      },
      {
        name: "智播矩阵",
        description: "从短视频曝光走向真实询盘",
        en: "VideoMatrix",
        intro:
          "短视频全域获客与同城裂变，打通内容生产、多平台分发到线索转化的一体化链路。",
        tags: ["短视频", "同城裂变"],
      },
      {
        name: "矩阵通",
        description: "一个工作台，协同多平台运营",
        en: "MediaMatrix",
        intro:
          "全平台自媒体统一运营与防封，多账号集中管理、内容一键分发，有效规避违规风险。",
        tags: ["自媒体", "违规防封"],
      },
      {
        name: "鹰眼拓客",
        description: "发现更值得跟进的目标客户",
        en: "EagleEye SDR",
        intro:
          "全链路主动拓客与 AI SDR，让销售团队从繁琐触达中解放，专注于高价值成交环节。",
        tags: ["主动拓客", "AI SDR"],
      },
      {
        name: "全栈 GEO 智擎",
        description: "让品牌在 AI 搜索中更容易被发现和理解",
        en: "Full-Stack GEO Engine",
        intro:
          "覆盖海内外 14+ 主流 AI 引擎协议，合规原子源重构与 L1-L4 随机探针监测系统，让品牌在 AI 搜索中被看见。",
        tags: ["GEO 优化", "14+ 引擎", "探针监测"],
      },
    ],
    image: "website/acquisition.webp",
    subtitle: "GLOBAL ACQUISITION CLOUD",
    summary: "全球获客　·　搜索营销　·　GEO　·　短视频　·　B2B 商机",
    intro:
      "Business Growth Cloud。覆盖全域建站、智能拓客、短视频矩阵、GEO 优化等获客全场景，让品牌在全球与本土市场高效触达目标客户。",
  },
  {
    id: 1,
    name: "可信内容工场",
    value: "让 AI 创造内容，让专业建立信任。",
    products: [
      { name: "智文工场", description: "基于企业知识，生成有依据的专业内容" },
      { name: "智图工场", description: "统一品牌视觉，沉淀企业设计资产" },
      { name: "智视工场", description: "从真实素材到多语种视频表达" },
    ],
    image: "website/content.webp",
    subtitle: "TRUSTED CONTENT STUDIO",
    summary: "智能文案　·　品牌视觉　·　多语种视频",
    intro:
      "Verifiable Studio。以知识溯源与品牌 VI 约束为核心，提供文案、视觉、视频全品类内容的规模化合规生产。",
  },
  {
    id: 2,
    name: "数智经营云",
    value: "让增长看得见，让经营算得清。",
    products: [
      {
        name: "增长闭环云",
        description: "从首次触达到持续复购，连接客户全生命周期",
      },
      {
        name: "经营驾驶舱 BI",
        description: "追踪渠道价值、经营效率与商机成本",
      },
    ],
    image: "website/business.webp",
    subtitle: "INTELLIGENT OPERATIONS CLOUD",
    summary: "客户管理　·　增长闭环　·　经营分析",
    intro:
      "Revenue & Gov Cloud。打通线索归集、SCRM 运营、AI 陪练质检与经营 BI 大屏，让每一个经营决策都有数据支撑。",
  },
];

export const plans = [
  {
    title: "启航普惠版",
    description: "先搭建官网和名片，再根据获客需求增加内容创作与 GEO 服务。",
    action: "按需订阅",
    code: "STARTER",
    audience: "适用对象：小微企业",
    features: ["基础建站", "智能名片", "内容创作", "基础 GEO"],
    icon: "M3 5h18v14H3z M3 10h18 M7 15h4",
  },
  {
    title: "全域增长标准版",
    description: "产品演示可从获客渠道出发，展示内容生产、询盘跟进和成交归因。",
    action: "预约产品演示",
    code: "GROWTH",
    audience: "适用对象：成长型企业",
    features: ["全部 12 款产品", "全域获客", "可信内容生产", "数智经营"],
    icon: "M3 4h18v13H3z M10 8l5 3-5 3z M12 17v4 M8 21h8",
  },
  {
    title: "全球出海专业版",
    description:
      "根据目标市场、产品语言与参展计划，组合海外门户与商机跟进服务。",
    action: "咨询出海方案",
    code: "GLOBAL",
    audience: "适用对象：制造与外贸企业",
    features: ["多语种全球门户", "海外 GEO", "展会智能营销", "海外商机管理"],
    icon: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2C6 7 6 17 12 22C18 17 18 7 12 2Z",
  },
  {
    title: "政企可信旗舰版",
    description:
      "先梳理部署环境、资料权限和审签流程，再确定系统对接与成本治理范围。",
    action: "联系解决方案专家",
    code: "ENTERPRISE",
    audience: "适用对象：大型企业与政企",
    features: ["私有化部署", "权威知识中台", "三审三校", "AI 成本治理"],
    icon: "M3 14v-3a9 9 0 0 1 18 0v6q0 4-5 4h-4 M3 11h4v7H5q-2 0-2-2z M21 11h-4v7h4z",
  },
];

export const layers = [
  {
    title: "业务应用层",
    labels: ["全域获客云", "可信内容工场", "数智经营云"],
    description: "连接获客、内容生产与经营管理，覆盖企业增长全链路。",
  },
  {
    title: "智能体工作流编排引擎",
    subtitle: "Agent Skills · Workflow · HITL",
    description:
      "将企业经验、业务流程与工具调用统一编排，让 AI 真正参与业务执行。",
  },
  {
    title: "企业知识中台",
    description: "让 AI 理解企业知识与业务背景，提供有依据的回答。",
  },
  {
    title: "AI 统一网关",
    description: "统一管理模型调用，兼顾效果、效率与成本。",
  },
  {
    title: "开放连接总线",
    description: "连接企业已有的 CRM、ERP、OA 等业务系统。",
  },
  {
    title: "安全治理",
    caption: "安全治理 · 评测体系 · 全链路追踪",
    description: "通过评测、审核与追踪，保障业务执行可控、可信。",
  },
];
