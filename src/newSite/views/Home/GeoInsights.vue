<template>
  <section id="geo-insights" class="section" aria-labelledby="geo-insights-title">
    <div class="container">
      <header class="sec-head center reveal">
        <div class="sec-tag">GEO INSIGHTS</div>
        <h2 id="geo-insights-title" class="sec-title">从 AI 提及到客户询盘，<span class="mobile-line">品牌表现如何衡量？</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">从客户的一次提问出发，看看 AI 如何介绍您的品牌、依据哪些资料，以及哪些访问带来了商机。</p>
      </header>
      <div class="benefits">
        <article v-for="item in insights" :key="item.title">
          <h3>{{ item.title }}
            <component :is="item.icon" aria-hidden="true" />
          </h3>
          <strong>{{ item.question }}</strong>
          <p>{{ item.detail }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { View, List, Link, DataAnalysis } from "@element-plus/icons-vue";

const insights = [
  {
    icon: View,
    title: "全球多平台监测",
    question: "不同市场的客户能否找到品牌？",
    detail: "围绕同一类采购需求，对比不同市场、语种与平台的回答，找出多语言产品资料的缺口。",
  },
  {
    icon: List,
    title: "企业品牌知识优化",
    question: "AI 介绍的产品信息是否准确？",
    detail: "以审核通过的产品资料为依据，核对各渠道的参数与服务说明，保留出处和修订记录。",
  },
  {
    icon: Link,
    title: "引用来源与内容分析",
    question: "哪些资料影响了品牌呈现？",
    detail: "沿公开引用链接核对原文，对比竞品资料，定位过期信息和缺失的选型依据。",
  },
  {
    icon: DataAnalysis,
    title: "营销效果关联分析",
    question: "品牌曝光能否带来有效询盘？",
    detail: "对来源可追踪的访问，结合询盘、报价与跟进记录，比较各渠道带来的有效商机。",
  },
];
</script>

<style scoped>
#geo-insights {
  background: linear-gradient(130deg, #f9fbff, #eff6ff);
  color: #10294e;
}

.benefits {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(20px, 2.4vw, 52px);
  margin-top: clamp(36px, 8svh, 96px);
}

.benefits h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 22px;
  padding-bottom: 16px;
  border-bottom: 1px solid #c6d9f2;
}

.benefits svg {
  flex: none;
  width: 1.1em;
  height: 1.1em;
  color: #2165da;
}

.benefits strong {
  display: block;
  min-height: 3em;
  font-size: clamp(17px, 1.2vw, 20px);
  line-height: 1.5;
}

.benefits p {
  margin: 16px 0 0;
  color: #48607d;
  font-size: clamp(16px, 1.1vw, 18px);
  line-height: 1.8;
}

@media (max-width: 1050px) {
  .benefits {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 32px;
    gap: 30px;
  }

  .benefits strong {
    min-height: 0;
  }

  .benefits h3 {
    margin-bottom: 12px;
    padding-bottom: 10px;
  }

  .benefits p {
    margin-top: 8px;
  }
}

@media (max-width: 720px) {
  .benefits {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .benefits h3 {
    justify-content: center;
  }
}
</style>
