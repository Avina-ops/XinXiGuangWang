import { clouds } from "./products";

export const catalog = clouds.flatMap(cloud => cloud.products);
const byId = new Map(catalog.map(product => [product.icon, product]));

export const combinations = [
  { title: "AI 搜索与品牌增长", desc: "先查 AI 如何介绍品牌，再补齐官网资料、核对文案，复测回答有何变化。", products: ["07","01","08"].map(id => byId.get(id)) },
  { title: "全球市场拓展", desc: "用多语言官网承接询盘，检查海外 AI 搜索表现，同时主动开发买家、跟进报价。", products: ["01","07","06","11"].map(id => byId.get(id)) },
  { title: "品牌内容创作", desc: "从产品说明书提炼卖点，用同一套表述制作新品海报和演示短片。", products: ["08","09","10"].map(id => byId.get(id)) },
  { title: "短视频营销获客", desc: "剪好产品视频，安排多账号发布，再根据咨询记录筛选下一批选题。", products: ["10","04","05"].map(id => byId.get(id)) },
  { title: "客户开发与销售转化", desc: "将平台询盘、主动开发和展会积累的线索建档，分配销售跟进。", products: ["03","06","02","11"].map(id => byId.get(id)) },
  { title: "经营洞察与决策", desc: "根据跟进记录对比各渠道的商机和成交，找出流失环节，调整预算。", products: ["11","12"].map(id => byId.get(id)) },
];
