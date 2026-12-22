<template>
  <div v-if="steps" class="walkthrough">
    <small>产品体验 · 流程示例</small>
    <h3>应用场景 · {{ steps[0] }}</h3>
    <ol>
      <li v-for="(step, i) in steps.slice(1)" :key="step" :aria-current="stage === i + 1 ? 'step' : undefined">{{ step
      }}</li>
    </ol>
    <button class="advance" @click="stage = stage % 3 + 1">{{ stage === 3 ? "重新体验" : "下一步 →" }}</button>
    <RouterLink to="/business.html">观看完整业务演示 ↗</RouterLink>
  </div>
</template>

<script setup>

import { computed, ref } from "vue";

const walkthroughs = {
  智站通: ["外贸团队发布英文产品页", "录入型号、尺寸和手册", "选择语言并校对单位", "预览带询盘入口的产品页"],
  智名片: ["展会客户扫码留资", "选择展会专属名片", "记录客户授权留下的联系方式", "生成带展位来源的跟进记录"],
  商机引擎: ["销售团队寻找采购需求", "输入产品关键词", "筛选目标行业和地区", "整理待核实的采购线索"],
  智播矩阵: ["新品短视频获客", "提取产品卖点", "生成分镜与口播草稿", "关联视频来源与咨询记录"],
  矩阵通: ["多账号协同发布", "选择已审核的图文素材", "按渠道调整标题与版式", "汇总各账号的发布状态"],
  鹰眼拓客: ["筛选目标企业", "定义客户画像", "按行业和市场匹配候选客户", "输出销售优先跟进清单"],
  "全栈 GEO 智擎": ["核查 AI 搜索中的品牌信息", "整理用户常问问题", "对照官网核验采样回答", "列出需要补充的事实与来源"],
  智文工场: ["根据技术资料撰写新品介绍", "选择已授权的规格书", "生成含来源的文案草稿", "核对参数后提交审核"],
  智图工场: ["制作统一品牌风格的海报", "选择品牌模板与素材", "调整配色和版面", "保存审核版与素材来源"],
  智视工场: ["制作多语种产品视频", "导入现场实拍片段", "校对译文和字幕时间轴", "生成可供审阅的地区版本"],
  增长闭环云: ["展后线索跟进", "合并重复客户记录", "按需求分配销售负责人", "记录回访结果和商机阶段"],
  "经营驾驶舱 BI": ["比较渠道投入", "选择统计周期", "关联费用和有效商机", "比较渠道成本与转化情况"]
};
const props = defineProps({ product: { type: String, required: true } });
const stage = ref(1);
const steps = computed(() => walkthroughs[props.product]);
</script>

<style scoped>
.walkthrough {
  position: relative;
  font-size: 14px;
}

.walkthrough h3 {
  font-size: 16px;
}

.walkthrough a {
  display: inline-block;
  margin-top: 8px;
}

button {
  cursor: pointer;
  border: 0;
  font: inherit;
}



.channel ol {
  padding: 0;
  margin: 20px 0;
  list-style-position: inside;
}

li {
  padding: 10px;
  color: #637691;
}

li[aria-current] {
  color: #145dc2;
  background: #edf5ff;
  border-radius: 8px;
}

.advance {
  background: #145dc2;
  color: white;
  padding: 9px 16px;
  margin-right: 18px;
  border-radius: 6px;
}
</style>
