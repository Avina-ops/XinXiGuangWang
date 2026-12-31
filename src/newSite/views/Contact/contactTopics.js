const partner = {
  inquiryTopic: "partner",
  tag: "BUSINESS PARTNERSHIPS",
  title: "商务合作",
  intro: "欢迎技术伙伴、渠道伙伴与行业服务机构联系新熙，共同探索产品集成、市场拓展与联合服务。",
  action: "填写合作意向",
  lead: "请介绍贵公司的业务优势与合作计划，便于我们安排相应团队与您沟通。",
  direction: "合作方向",
  options: ["技术与产品集成", "渠道合作", "联合营销", "行业解决方案合作", "其他合作"],
  message: "合作意向",
  placeholder: "请简述合作目标、资源优势和期望的合作方式",
  submit: "提交合作意向",
  sent: "已收到您的合作意向，感谢您关注新熙科技。",
  preparation: "合作前可准备哪些信息？",
  materials: ["公司及主营业务介绍", "目标市场与客户群体", "合作方式与预期目标"],
  process: "合作沟通流程",
  steps: ["提交意向", "需求评估", "业务沟通", "商议合作方案"],
};

const career = {
  inquiryTopic: "career",
  tag: "CAREERS",
  title: "加入我们",
  intro: "我们欢迎关注人工智能与营销科技的专业人才，与产品研发、行业咨询及数字运营团队共同成长。",
  action: "登记求职意向",
  lead: "请留下您的联系方式与意向方向。如有匹配的岗位机会，我们会与您联系。",
  direction: "意向方向",
  options: ["技术研发与产品创新", "行业咨询与客户服务", "品牌传播与数字运营", "其他方向"],
  message: "个人简介",
  placeholder: "请简述专业背景、相关项目经验或作品链接",
  submit: "提交求职意向",
  sent: "已收到您的求职意向，感谢您对新熙科技的关注。",
  preparation: "个人简介可以包含哪些内容？",
  materials: ["专业背景与核心技能", "代表性项目或作品", "职业方向与发展期待"],
  process: "人才沟通流程",
  steps: ["登记意向", "岗位匹配", "意向沟通", "安排面试"],
};

const general = {
  submit: "提交预约",
  label: "GET IN TOUCH",
  title: "携手同行，探索增长新可能",
  intro: "从业务咨询、产品体验到战略合作，期待与您携手，以专业的技术能力与服务经验，共同开拓更广阔的商业空间。",
  placeholder: "请简要描述您的业务需求或场景",
  action: "预约产品演示",
  formTitle: "预约产品演示",
  lead: "填写以下信息，我们将安排专业顾问与您联系，为您定制专属方案。",
  direction: "关注的产品 / 方案",
  preparation: "演示前需要准备什么？",
  process: "预约流程",
  formTag: "BOOK A DEMO",
  sentText: "已收到您的预约申请，顾问将在 24 小时内与您联系。",
  materials: ["公司所属行业和主要业务", "希望了解的产品或方案", "演示中希望解决的具体问题"],
  steps: ["提交预约信息", "确认业务需求", "约定演示时间", "产品演示与答疑"],
};

const technology = {
  ...general,
  options: ["企业智能体建设", "企业知识库建设", "系统集成与接口对接", "私有化部署", "AI 成本与安全治理"],
  label: "TECHNICAL CONSULTATION",
  title: "预约技术交流",
  intro: "结合企业现有系统、数据管理与部署要求，与技术团队共同梳理接入方式和实施路径。",
  placeholder: "请简述现有系统、对接需求或部署条件",
  action: "填写技术需求",
  formTitle: "预约技术交流",
  lead: "请选择交流方向，并简要说明现有业务系统和希望解决的技术问题。",
  direction: "技术交流方向",
  preparation: "交流前需要准备什么？",
  process: "技术交流流程",
  formTag: "TECHNICAL CONSULTATION",
  materials: ["现有业务系统与接入方式", "知识与数据管理要求", "部署环境及预期目标"],
  steps: ["提交技术需求", "确认系统环境", "约定交流时间", "讨论实施路径"],
};

const geo = {
  ...general,
  submit: "提交诊断申请",
  label: "REQUEST A GEO AUDIT",
  title: "申请 GEO 品牌诊断",
  intro: "了解品牌在主流 AI 搜索平台中的认知表现，发现竞争差距与信息优化机会，为下一阶段的品牌建设与营销决策提供参考。",
  message: "客户常问的典型问题",
  placeholder: "例如，哪些供应商能在当地提供安装和售后支持？",
  action: "填写诊断申请",
  formTitle: "申请 GEO 品牌诊断",
  lead: "请提供品牌、目标市场和客户常问的问题，具体诊断范围由顾问与企业确认。",
  preparation: "诊断重点",
  process: "诊断流程",
  formTag: "GEO AUDIT",
  sentText: "已收到您的诊断申请，我们将与您确认具体需求。",
  materials: ["品牌在主流 AI 搜索平台中的基础表现", "主要竞争品牌对比", "品牌信息准确性", "AI 引用来源初步分析", "优先优化方向建议"],
  steps: ["提交诊断申请", "确认诊断需求", "开展品牌分析", "获取诊断结果", "专业顾问解读"],
};

const geoPlan = {
  ...general,
  label: "GEO CONSULTATION",
  title: "咨询 GEO 营销方案",
  intro: "结合目标市场和品牌现状，与顾问讨论监测、内容优化和阶段复测安排。",
  action: "填写咨询需求",
  formTitle: "咨询 GEO 营销方案",
  formTag: "GEO CONSULTATION",
  lead: "请说明您的目标市场、主要产品和希望改善的品牌表现。",
  submit: "提交咨询",
  preparation: "咨询前可准备哪些信息？",
  materials: ["品牌官网和产品资料", "目标市场和主要竞品", "客户常问的选型问题"],
  process: "咨询流程",
  steps: ["提交咨询", "确认需求", "沟通方案"],
};

const solutions = {
  ...general,
  submit: "提交咨询",
  label: "INDUSTRY SOLUTIONS",
  title: "咨询行业解决方案",
  intro: "介绍您所在的行业与业务目标，顾问将结合现有流程与系统环境，为您提供实施建议。",
  action: "填写咨询需求",
  formTitle: "咨询行业解决方案",
  preparation: "咨询前需要准备什么？",
  process: "咨询流程",
  formTag: "INDUSTRY SOLUTIONS",
  sentText: "已收到您的咨询，顾问将与您联系。",
  materials: ["行业与主要业务", "当前流程与系统环境", "希望解决的问题与预期目标"],
  steps: ["提交行业需求", "梳理业务流程", "沟通实施建议", "确认服务范围"],
};

const quote = {
  ...general,
  label: "REQUEST A QUOTE",
  title: "咨询方案报价",
  intro: "提交您关注的产品、版本与业务需求，便于顾问准备报价沟通。",
  action: "填写报价需求",
  formTitle: "提交报价需求",
  formTag: "REQUEST A QUOTE",
  lead: "选择您关注的产品或版本，留下联系方式，便于顾问确认需求与报价范围。",
  submit: "提交报价需求",
  sentText: "已收到您的报价需求，顾问将与您联系。",
  steps: ["提交业务需求", "确认业务范围", "沟通报价内容", "确定服务方案"],
};

const topics = new Map([
  ["technology", technology],
  ["geo", geo],
  ["geo-plan", geoPlan],
  ["solutions", solutions],
  ...[partner, career].map(profile => [profile.inquiryTopic, {
    ...profile,
    label: profile.tag,
    formTag: profile.tag,
    formTitle: profile.title,
    sentText: profile.sent,
  }]),
]);

export function getContactContent({ topic, intent }) {
  const content = topics.get(topic) ?? (intent === "quote" ? quote : general);
  return { ...content, showGeneralBanner: content === general };
}
