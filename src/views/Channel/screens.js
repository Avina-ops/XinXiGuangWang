import { aboutExtras, platform, resources, scenarios } from "./sections";
import { clouds } from "../catalog";

const suites = [
  {
    id: "strategy", label: "Global GTM", title: "制造出海与广交会获客",
    text: "从展前的多语种产品资料到展后的销售跟进，为出口制造商和参展团队保留每次接触的上下文。",
    items: [
      ["工业规格书解析", "提取型号、参数和适用条件，保留手册原文。"],
      ["海外 GEO", "按海外买家的采购问题组织产品资料。"],
      ["展会扫码", "关联名片、展位、感兴趣的产品与现场备注。"],
      ["多语种创译", "按目标市场调整术语、单位和表达方式。"],
      ["海外门户", "让买家从产品页下载资料并发起询盘。"],
      ["商机追踪", "销售确认需求后，将报价与后续进度归入 CRM。"]
    ]
  },
  {
    id: "operator", label: "Token FinOps", title: "运营商 AI 计量与渠道赋能",
    text: "为运营商产品部门与渠道团队，把模型调用量转换成可销售、可核算的业务服务。",
    items: [
      ["场景封装", "以客服问答、内容生产等具体任务定义服务范围。"],
      ["用量计量", "按企业、模型和任务记录输入输出量及对应费率。"],
      ["BSS 对账", "逐项核对用量与账单，把异常差额交给负责人复核。"],
      ["渠道交付", "为销售团队准备演示脚本、适用场景和交付清单。"]
    ]
  },
  {
    id: "public", label: "Trusted communication", title: "政企可信传播与声誉治理",
    text: "为宣传部门、融媒体中心和企业品牌团队保留从权威原文到发布版本的完整依据。",
    items: [
      ["政策时效", "标注文件来源、生效时间与替代版本。"],
      ["分众解读", "同一份文件分别起草公众问答、新闻稿和内部简报。"],
      ["审签留痕", "记录引用页码、修改意见、审签人员和发布版本。"],
      ["声誉监测", "归集公开反馈，交由业务人员核实并回应。"]
    ]
  }
];

const industries = [
  ["实体制造", "让买家按规格找到产品，询盘自动关联产品型号。"],
  ["消费零售", "关联短视频、门店活动与会员复购记录。"],
  ["医疗健康", "依据核准材料起草科普内容，由专业人员审阅。"],
  ["教育培训", "统一整理课程咨询，按学习需求分派给顾问。"],
  ["本地生活", "维护门店服务信息，让附近顾客更容易找到预约入口。"],
  ["商务服务", "用电子名片记录初次接触，按客户需求安排回访。"]
];
const values = [
  ["业务协同", "市场与销售共享询盘来源、客户需求和跟进状态。"],
  ["流程可控", "为关键任务设置人工确认与异常处理环节。"],
  ["全球与本土", "按市场调整语言、渠道和产品资料。"],
  ["资料可信", "管理素材使用权限，保留内容依据与审签版本。"],
  ["经营分析", "把内容、渠道投入与有效商机关联起来。"],
  ["分步交付", "先验证一条业务流程，再逐步扩展产品组合。"]
];

export const screens = {
  products: [
    { id: "clouds", label: "Business clouds", title: "三大核心业务云",
      eyebrow: "THREE CORE CLOUDS",
      accent: "全链路覆盖",
      subtitle: "从全域获客到可信内容生产，再到数智经营决策，三大业务云相互协同，构建完整的增长闭环。",
      items: clouds.map((c,i) => [
        c.name,
        c.summary,
        ["#acquisition","#studio","#revenue"][i],
        c.intro,
        "CLOUD 0" + (i+1) + " · " + c.products.length + " PRODUCTS",
      ]) },
    ...clouds.map((c,i) => ({
      id: ["acquisition","studio","revenue"][i], label: "Cloud 0" + (i+1) + " · " + c.products.length + " Products",
      title: c.name, text: c.value, products: true,
      items: c.products.map(p => [p.name, p.description, undefined, p.intro, undefined, p.en, p.tags])
    })),
    platform,
    { id: "suites", label: "Industry suites", title: "三大战略行业增强套件",
      items: suites.map(s => [s.title, s.text, "/solutions.html#" + s.id]) }
  ],
  solutions: [...suites, { id: "industries", label: "Industries", title: "更多行业应用场景", items: industries }, scenarios],
  resources,
  cases: [
    { id: "stories", label: "Scenario examples", title: "行业实践示例", text: "以下场景用于说明产品应用，不代表真实客户业绩。",
      items: [
        ["出口工厂 · 展会跟进", "扫码记录采购规格，展后由销售核对多语种邮件并建立商机。", "/business.html"],
        ["零售品牌 · 内容获客", "为不同短视频设置独立入口，比较咨询量和到店记录。"],
        ["品牌团队 · 素材复用", "从已授权素材库生成多渠道海报，由品牌负责人核对版式与用语。"],
        ["政企宣传 · 政策解读", "把一份政策整理成问答与新闻稿，逐条追溯出处。", "/solutions.html#public"],
        ["运营商 · 渠道经营", "将问答服务按任务打包，对照客户账单检查用量。", "/solutions.html#operator"],
        ["本地服务 · AI 搜索", "整理服务范围、门店地址和常见问题，定期采样核对品牌信息。"]
      ] },
    { id: "value", label: "Customer value", title: "从客户触达到经营复盘", items: values }
  ],
  about: [
    { id: "company", label: "Who we are", title: "AI 驱动的营销科技公司",
      text: "广东新熙科技有限公司以 Agentic MarTech 为核心，将企业知识、智能体和营销工具连接起来，帮助团队处理获客、内容生产与经营分析。",
      items: [["1 个技术底座","Agentic OS 连接知识、工具和审批流程。"],["3 大业务云","12 款标准产品与 3 大行业增强套件协同。"],["71 项规划能力","围绕企业经营中的具体任务，分阶段验证和交付。"]] },
    { id: "culture", label: "Mission & vision", title: "使命、愿景与价值观",
      items: [["使命","用 AI 帮助企业找到客户、传递专业知识、看清增长来源。"],["愿景","让面向本土与全球市场的企业都能用好智能营销工具。"],["创新","从真实业务问题出发，检验技术能带来的改变。"],["可信","尊重资料授权，保留内容依据，让关键决策由人确认。"]] },
    { id: "strength", label: "Our strengths", title: "核心能力", items: values.filter((_,i) => [0,1,2,5].includes(i)) },
    { id: "roadmap", label: "Roadmap", title: "18 个月发展规划", text: "以下为规划阶段，具体交付以实际发布为准。",
      items: [["基础验证","搭建 Agentic OS 基础能力，验证首个业务场景。"],["V1 · 产品协同","连接获客、内容生产与商机跟进流程。"],["V2 · 行业深化","完善三大增强套件和能力评测机制。"],["生态共建","与合作伙伴共同沉淀可复用的行业方案。"]] },
    ...aboutExtras
  ]
};
