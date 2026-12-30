<template>
  <div class="sample-report">
    <header>
      <div>
        <div class="sec-tag">GEO REPORT</div>
        <h2>品牌诊断报告示例</h2>
        <div class="heading-rule" aria-hidden="true"></div>
      </div>
    </header>
    <p>家用净水器 · 中国大陆市场 · 7 天监测周期｜20 个选购问题 × 4 个 AI 平台，每组采集 1 条回答，共 80 条。以下数据仅用于展示报告形式。</p>
    <div class="report-grid">
      <article class="summary">
        <h3>品牌可见度 · 提及率</h3>
        <strong>60%</strong>
        <p>80 条回答中，48 条提及品牌，其中 16 条将品牌列为首选。按情感倾向划分，30 条正面、15 条中性、3 条负面。</p>
      </article>
      <article>
        <h3>各平台品牌提及次数</h3>
        <div v-for="[name, count] in platforms" :key="name" class="bar">
          <img :src="platformIcons[name]" :alt="name" :title="name" width="26" height="26" />
          <div><i :style="{ width: count * 5 + '%' }"></i></div>{{ count }}/20
        </div>
      </article>
      <article>
        <h3>品牌与竞品提及率</h3>
        <div v-for="[name, rate] in comparisons" :key="name" class="bar">
          {{ name }}<div><i :style="{ width: rate + '%' }"></i></div>{{ rate }}%
        </div>
        <p>比竞品 A 低 15 个百分点。按三家品牌各自被提及的回答数计算，示例品牌声量占 33.3%，竞品 A 占 41.7%，竞品 B 占 25%。</p>
      </article>
      <article>
        <h3>AI 引用来源分布</h3>
        <div class="source-strip" aria-hidden="true">
          <i v-for="[name, rate] in sources" :key="name" :style="{ width: rate + '%' }"></i>
        </div>
        <div class="legend">
          <span v-for="[name, rate] in sources" :key="name"><i></i>{{ name }} {{ rate }}%</span>
        </div>
        <p>按 100 次引用统计来源。80 条回答中有 40 条引用品牌相关资料，品牌相关引用率为 50%。</p>
      </article>
      <article>
        <h3>信息准确率</h3>
        <strong>90%</strong>
        <p>对照官网核查 50 条产品信息，45 条准确。其余 5 条涉及旧版滤芯寿命和保修期限。</p>
      </article>
      <article>
        <h3>优先优化建议</h3>
        <ol>
          <li>统一官网与电商页面的滤芯更换周期。</li>
          <li>按型号列出保修期限和适用条件。</li>
          <li>用相同问题复测，核对旧信息是否仍被引用。</li>
        </ol>
      </article>
    </div>
    <RouterLink class="btn btn-primary" :to="audit">申请 GEO 诊断 ↗</RouterLink>
  </div>
</template>

<script setup>
import { platformIcons } from "../../data/aiPlatforms";
defineProps({ audit: { type: String, required: true } });

const platforms = [["豆包", 16], ["DeepSeek", 14], ["通义千问", 10], ["ChatGPT", 8]];
const comparisons = [["示例品牌", 60], ["竞品 A", 75], ["竞品 B", 45]];
const sources = [["品牌官网", 45], ["行业媒体", 30], ["电商平台", 15], ["其他", 10]];
</script>

<style scoped>
.sample-report {
  width: min(91%, 1280px);
  margin: auto;
  color: #132c52;
  font-size: 16px;
  line-height: 1.6;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

p {
  margin: 0;
  color: #526887;
}

.report-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: clamp(16px, 2.6vh, 32px) 0;
}

article {
  background: white;
  border-radius: 16px;
  padding: clamp(16px, 2.4vh, 30px);
  box-shadow: 0 6px 24px #1436730a;
}

h3 {
  font-size: 19px;
  margin: 0 0 10px;
}

strong {
  display: block;
  font-size: 36px;
  line-height: 1.3;
  color: #175ce1;
  margin-bottom: 6px;
}

.summary {
  background: linear-gradient(120deg, #113f99, #136ad7);
  color: white;
}

.summary strong,
.summary p {
  color: inherit;
}

.bar {
  display: grid;
  grid-template-columns: 86px 1fr 50px;
  gap: 8px;
  align-items: center;
  margin: 5px 0;
  font-size: 15px;
}

.bar div {
  background: #edf2fb;
  border-radius: 6px;
}

i {
  display: block;
  background: #2468e6;
  height: 9px;
  border-radius: inherit;
}

.source-strip {
  display: flex;
  margin: 18px 0 12px;
  overflow: hidden;
  border-radius: 4px;
}

.source-strip i {
  height: 14px;
  border-radius: 0;
}

.legend {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin-bottom: 10px;
  font-size: 14px;
}

.legend i {
  display: inline-block;
  width: 9px;
  margin-right: 6px;
  border-radius: 50%;
}

.source-strip i:nth-child(2),
span:nth-child(2) i {
  background: #17b7bc;
}

.source-strip i:nth-child(3),
span:nth-child(3) i {
  background: #8c78eb;
}

.source-strip i:nth-child(4),
span:nth-child(4) i {
  background: #a8b8d4;
}

ol {
  padding-left: 1.3em;
  margin: 0;
  line-height: 1.8;
}

li::marker {
  color: #175ce1;
}

@media (max-width: 1000px) {
  .report-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .sample-report {
    padding: calc(var(--header-height) + 20px) 0 32px;
  }
}

@media (max-width: 700px) {
  .report-grid {
    grid-template-columns: 1fr;
  }
}
</style>
