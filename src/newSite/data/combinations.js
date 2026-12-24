import { clouds } from "./products";

export const catalog = clouds.flatMap(cloud => cloud.products);
const byId = new Map(catalog.map(product => [product.icon, product]));

export const combinations = [
  { title: "AI 搜索营销", desc: "从品牌诊断、知识优化到官网更新，提升 AI 搜索可见度。", products: ["07","01","08"].map(id => byId.get(id)) },
  { title: "海外市场拓展", desc: "连接海外品牌展示、主动拓客与询盘跟进。", products: ["01","07","06","11"].map(id => byId.get(id)) },
  { title: "企业内容生产", desc: "将企业知识转化为符合品牌规范的图文和视频。", products: ["08","09","10"].map(id => byId.get(id)) },
  { title: "短视频获客", desc: "协同制作、分发短视频，评估各渠道的获客表现。", products: ["10","04","05"].map(id => byId.get(id)) },
  { title: "客户开发与转化", desc: "归集主动开发、渠道推广与名片带来的商机，跟踪成交进度。", products: ["03","06","02","11"].map(id => byId.get(id)) },
  { title: "经营分析与决策", desc: "关联客户、销售与渠道数据，评估营销投入与成交表现。", products: ["11","12"].map(id => byId.get(id)) },
];
