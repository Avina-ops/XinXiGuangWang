<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";
import FeatureGrid from "../../layout/FeatureGrid.vue";

const suites = [
  {
    id: "global", label: "SUITE A · GLOBAL GTM", name: "出海制造与广交会", focus: "GTM 增长解决方案",
    intro: "从展前多语种产品展示，到展中采集客户需求、展后跟进询盘，让海外采购商能找到、看懂并联系供应商。",
    features: [["工业规格书解析", "版面表格精准还原，产品资料一键数字化"], ["海外多引擎 GEO", "让品牌在 ChatGPT、Gemini 等 AI 搜索中被看见"], ["展中移动端扫码捕获", "将 5 天展会流量转化为全年数字资产"], ["14+ 语种 AI 创译", "突破语言障碍，实现真正的本地化运营"], ["海外建站与 B2A 门户", "快速搭建符合海外买家习惯的品牌门户"], ["全链路商机闭环", "从曝光、询盘到成交的全流程追踪运营"]],
  },
  {
    id: "operator", label: "SUITE B · OPERATOR ECOSYSTEM", name: "运营商 Token FinOps", focus: "与渠道赋能方案",
    intro: "将模型调用、用量计费、渠道销售与账单核对串联起来，帮助运营商按行业场景设计可交付的服务包。",
    features: [["场景 Token 封装", "按任务配置服务包"], ["FOCUS v1.5 计量", "统一用量与成本口径"], ["BSS 自动对账", "定位用量与账单差异"], ["渠道赋能工具", "管理套餐和客户续费"]],
  },
  {
    id: "public", label: "SUITE C · GOVERNMENT", name: "政企 / 央国企可信传播", focus: "与品牌声誉治理方案",
    intro: "从政策原文提取关键事实，面向公众、企业和媒体生成不同版本，保留审核、引用与发布记录。",
    features: [["政策时效追踪", "标记文件版本和有效期"], ["一条多解", "按受众生成解读稿"], ["全过程审计", "追溯来源和审批节点"], ["品牌口碑监测", "跟踪公开渠道的反馈"]],
  },
];
const industries = [
  ["工业制造", "将规格书转为多语种产品页，关联询盘与具体型号。"],
  ["消费零售", "对齐电商、社交媒体和门店使用的商品信息。"],
  ["医疗健康", "基于审核过的资料管理科普内容及引用。"],
  ["教育培训", "按课程与学习阶段组织常见问题和咨询记录。"],
  ["本地生活", "统一门店信息，跟踪从本地搜索到预约的路径。"],
  ["专业服务", "沉淀项目经验，为客户提供针对性的服务介绍。"],
];
</script>

<template>
  <PageBanner title="解决方案" label="SOLUTIONS" intro="深耕出海、运营商、政企传播场景，将 AI 平台能力转化为行业工作流程。" />
  <section v-for="(suite, i) in suites" :id="suite.id" :key="suite.id" :class="{ 'section-light': i === 1 }">
    <div class="container about-intro">
      <div>
        <div class="sec-tag">{{ suite.label }}</div>
        <h2 class="sec-title">{{ suite.name }}<br /><span class="hl">{{ suite.focus }}</span></h2>
        <p>{{ suite.intro }}</p>
        <RouterLink class="btn btn-primary" to="/contact.html">了解行业方案 →</RouterLink>
      </div>
      <div class="feature-grid pair">
        <article v-for="[name, text] in suite.features" :key="name"><strong>✓　{{ name }}</strong>
          <p>{{ text }}</p>
        </article>
      </div>
    </div>
  </section>
  <FeatureGrid id="industries" label="MORE INDUSTRIES" title="更多行业全域增长场景" :items="industries" />
  <PageContact title="你的行业，我们懂" />
</template>
