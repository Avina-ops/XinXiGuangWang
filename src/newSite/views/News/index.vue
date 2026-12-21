<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";

const sections = [
  {
    title: "最新动态", label: "LATEST NEWS",
    posts: [
      ["COMPANY NEWS", "2026.11.25", "新熙科技发布《面向全球与本土的数智化全域增长平台完整解决方案》", "以 Agentic OS 为底座，连接三大核心业务云与十二款标准产品。", "/products.html"],
      ["PRODUCT", "2026.10.18", "全栈 GEO 智擎升级：覆盖海内外 14+ 主流 AI 引擎", "从品牌诊断、内容重构到持续监测，追踪不同引擎的答案变化。", "/geo.html"],
      ["INDUSTRY", "2026.09.12", "三大战略行业套件发布，深耕出海、运营商与政企场景", "了解三类行业如何组织获客、用量管理和内容审批。", "/solutions.html"],
    ],
  },
  {
    title: "行业洞察", label: "INSIGHTS",
    posts: [
      ["INSIGHT", "", "Agentic MarTech：营销科技的下一步", "从一次模型调用到多步骤协作，了解工作流、工具调用和人工复核分别承担什么任务。", "/technology.html"],
      ["INSIGHT", "", "GEO 优化：让品牌进入 AI 搜索结果", "为什么品牌被提及和被推荐要分别统计？了解 AVI 六个维度的测量方式。", "/geo.html"],
      ["INSIGHT", "", "全球与本土双市场：企业如何管理内容", "海外产品页和国内销售资料可以使用同一份知识库，再按渠道调整语言与表达。", "/products.html#cloud2"],
    ],
  },
];
</script>

<template>
  <PageBanner title="新闻动态" label="NEWS & INSIGHTS" intro="了解新熙科技的最新动态、产品进展与行业洞察。" />
  <section v-for="(group, index) in sections" :key="group.label" :class="{ 'section-light': index }">
    <div class="container">
      <div class="sec-tag">{{ group.label }}</div>
      <h2 class="sec-title">{{ group.title }}</h2>
      <div class="news-list">
        <RouterLink v-for="([type, date, title, summary, to], i) in group.posts" :id="'post' + (index * 3 + i + 1)"
          :key="title" :to="to" class="news-card">
          <div class="news-cover">{{ type }}</div>
          <div class="news-body">
            <time v-if="date" class="news-date">{{ date }}</time>
            <h3>{{ title }}</h3>
            <p>{{ summary }}</p><span class="link-arrow">了解相关业务 →</span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
  <PageContact title="保持关注，与增长同行" />
</template>
