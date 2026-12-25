import { clouds } from "./products";

export const catalog = clouds.flatMap(cloud => cloud.products);
const byId = new Map(catalog.map(product => [product.icon, product]));

export const combinations = [
  { title: "AI 搜索与品牌增长", desc: "结合品牌诊断、官网更新与内容优化，提升品牌在 AI 搜索中的可见度与信息可信度。", products: ["07","01","08"].map(id => byId.get(id)) },
  { title: "全球市场拓展", desc: "连接海外品牌展示、AI 搜索获客、主动客户开发与跨区域销售跟进。", products: ["01","07","06","11"].map(id => byId.get(id)) },
  { title: "品牌内容创作", desc: "统一品牌内容规范，提升文案、视觉与视频创作的协同效率。", products: ["08","09","10"].map(id => byId.get(id)) },
  { title: "短视频营销获客", desc: "整合视频创作、矩阵传播与线索获取，拓展品牌获客渠道。", products: ["10","04","05"].map(id => byId.get(id)) },
  { title: "客户开发与销售转化", desc: "连接线上推广、主动拓客与商务交流，积累客户资源并推进商机转化。", products: ["03","06","02","11"].map(id => byId.get(id)) },
  { title: "经营洞察与决策", desc: "汇聚客户、销售与营销数据，洞察渠道价值、转化表现与经营趋势。", products: ["11","12"].map(id => byId.get(id)) },
];
