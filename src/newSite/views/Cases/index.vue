<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";
import FeatureGrid from "../../layout/FeatureGrid.vue";

const stories = [
  ["GLOBAL", "从广交会获客到海外询盘", "制造企业把规格书整理为多语种落地页，展会上扫码关联客户关注的型号，展后按采购需求跟进。", "/solutions.html#global"],
  ["CRM", "线索归集与商机跟进", "销售团队汇总官网、名片和展会线索，合并重复联系人，按跟进阶段分配任务。", "/products.html#cloud3"],
  ["CONTENT", "品牌内容多渠道发布", "内容团队从同一份产品资料生成文章、海报和视频脚本，在审核后发布到不同平台。", "/products.html#cloud2"],
  ["GOV", "政策解读与公众沟通", "政务团队核对原文和生效时间，分别为企业和公众编写办事指南，保留审批记录。", "/solutions.html#public"],
  ["OPERATOR", "从 Token 用量到行业套餐", "运营商按场景统计模型调用成本，核对渠道账单，调整行业服务包。", "/solutions.html#operator"],
  ["GEO", "AI 搜索可见度监测", "品牌团队针对同一组采购问题持续采样，检查答案是否提及品牌、引用了哪些来源。", "/geo.html"],
];
const reasons = [
  ["全链路覆盖", "连接内容生产、渠道分发和商机跟进。"], ["生产级工程", "关键步骤支持人工审核和任务重试。"],
  ["全球与本土", "面向不同市场组织语言和渠道。"], ["安全可追溯", "记录资料来源和内容变更。"],
  ["数据验证", "通过固定问题与周期复测比较表现。"], ["分阶段交付", "从一个业务问题开始验证，再扩展到团队。"],
];
</script>

<template>
  <PageBanner title="客户案例" label="CUSTOMER CASES" intro="从海外获客到政企传播，了解不同行业的业务实践路径。" />
  <section class="container">
    <div class="sec-head center">
      <div class="sec-tag">SUCCESS STORIES</div>
      <h2 class="sec-title">行业实践与<span class="hl">增长成效</span></h2>
      <p>以下为应用场景示例，不代表已获授权的客户业绩。</p>
    </div>
    <div class="news-list">
      <RouterLink v-for="[label, name, text, to] in stories" :key="label" :to="to" class="news-card">
        <div class="news-cover">{{ label }}</div>
        <div class="news-body">
          <h3>{{ name }}</h3>
          <p>{{ text }}</p><span class="link-arrow">了解方案 →</span>
        </div>
      </RouterLink>
    </div>
  </section>
  <FeatureGrid dark label="CUSTOMER VALUE" title="客户选择我们的六个理由" :items="reasons" />
  <PageContact title="成为下一个增长故事" />
</template>
