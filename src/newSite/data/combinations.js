import { productsById } from "./products";

export const combinations = [
  {
    title: "AI 搜索营销",
    headline: "从发现品牌差距到验证优化效果",
    desc: "了解 AI 如何介绍您的品牌，补充客户关注的产品信息，更新官网内容后复测推荐表现。",
    steps: ["品牌诊断","内容优化","官网更新","效果复测"],
    products: ["07","08","01"].map(id => productsById.get(id))
  },
  {
    title: "全球市场拓展",
    headline: "从海外品牌展示到国际客户开发",
    desc: "通过多语言官网与海外 AI 搜索营销吸引采购商，同时主动筛选目标企业，统一管理询盘及报价进展。",
    steps: ["海外建站","搜索推广","买家开发","询盘跟进"],
    products: ["01","07","06","11"].map(id => productsById.get(id))
  },
  {
    title: "新品营销",
    headline: "一份产品说明书，备齐新品上市素材",
    desc: "提炼新品卖点，统一宣传口径，制作推广文章、产品海报与演示短片，缩短上市前的营销准备周期。",
    steps: ["产品资料","卖点提炼","宣传设计","视频制作"],
    products: ["08","09","10"].map(id => productsById.get(id))
  },
  {
    title: "短视频营销",
    headline: "从视频制作到客户咨询，掌握每条内容的表现",
    desc: "完成产品短视频制作与多账号发布，结合互动和咨询情况，找到值得持续投入的内容方向。",
    steps: ["视频创作","多账号发布","咨询跟踪","内容复盘"],
    products: ["10","05","04"].map(id => productsById.get(id))
  },
  {
    title: "客户开发与销售",
    headline: "不同渠道的客户，统一交给销售跟进",
    desc: "汇集 B2B 平台询盘、主动开发名单与展会客户信息，建立客户档案，安排销售人员持续跟进。",
    steps: ["多渠道获客","客户建档","线索分配","销售跟进"],
    products: ["03","06","02","11"].map(id => productsById.get(id))
  },
  {
    title: "经营分析",
    headline: "找出商机流失环节，优化销售与营销投入",
    desc: "结合客户跟进记录与成交数据，分析不同渠道的客户质量和销售转化表现，及时调整经营策略。",
    steps: ["线索汇总","商机分析","渠道对比","经营决策"],
    products: ["11","12"].map(id => productsById.get(id))
  }
];
