<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";
import FeatureGrid from "../../layout/FeatureGrid.vue";
import RoadmapSection from "../Home/Roadmap/RoadmapSection.vue";

const values = [
  ["使命", "让企业的专业信息更容易被客户发现和理解。"], ["愿景", "连接全球与本土市场，支持企业持续经营。"],
  ["创新", "把新技术带进可验证的业务场景。"], ["可信", "让信息有来源、过程有记录、结果可复核。"],
];
const capabilities = [
  ["全域获客", "连接官网、社交平台和 AI 搜索入口。"], ["可信内容", "从企业知识库生成多种形式的内容。"],
  ["数智经营", "从客户识别到商机跟进，跟踪业务进展。"], ["行业交付", "按行业流程配置智能体和人工协作节点。"],
];
</script>

<template>
  <PageBanner title="关于我们" label="ABOUT US" intro="广东新熙科技有限公司，以 AI 与智能体工程为核心，为企业提供营销科技服务。" />
  <section class="container about-intro">
    <div>
      <div class="sec-tag">WHO WE ARE</div>
      <h2 class="sec-title">AI 驱动的<span class="hl">营销科技公司</span></h2>
      <p>新熙科技面向全球与本土市场，将企业知识、品牌内容和客户经营连接起来。我们的产品帮助团队管理从第一次搜索、首次咨询到持续跟进的全过程。</p>
      <p>依托 Agentic OS，三大业务云覆盖获客、内容与经营，并针对出海制造、运营商和政企传播提供行业方案。</p>
      <RouterLink class="btn btn-primary" to="/contact.html">联系我们 →</RouterLink>
    </div>
    <div class="feature-grid pair">
      <article v-for="[value, name] in [['1', 'Agentic OS 底座'], ['3', '核心业务云'], ['12', '标准产品'], ['3', '战略行业套件']]" :key="name">
        <strong class="about-highlight-num">{{ value }}</strong>
        <p>{{ name }}</p>
      </article>
    </div>
  </section>
  <FeatureGrid title="使命 · 愿景 · 价值观" label="MISSION & VISION" :items="values" />
  <FeatureGrid dark title="我们的核心能力" label="OUR STRENGTH" :items="capabilities" />
  <RoadmapSection />
  <PageContact title="与新熙科技一同成长" />
</template>
