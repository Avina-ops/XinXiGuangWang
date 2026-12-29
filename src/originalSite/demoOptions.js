export const demos = [
  { id: "geo", title: "全栈 GEO 智擎", detail: "从 AI 搜索诊断、内容优化到品牌可见度复测。" },
  { id: "acquisition", title: "全域获客云", detail: "从多语种建站、线上获客到展会线索归集。" },
  { id: "content", title: "可信内容工场", detail: "将企业资料转化为可审核的文章、图片和视频。" },
  { id: "operations", title: "数智经营云", detail: "将客户跟进、商机转化和经营看板串联起来。" },
  { id: "industry", title: "行业解决方案", detail: "了解出海制造、运营商或政企传播的业务流程。" },
];

export function beijingDate(offset = 0) {
  return new Date(Date.now() + (8 + offset * 24) * 3600000).toISOString().slice(0, 10);
}
