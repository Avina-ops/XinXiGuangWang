<template>
  <section id="geo-insights" class="section" aria-labelledby="geo-insights-title">
    <div class="container">
      <header class="sec-head center reveal">
        <div class="sec-tag">CORE CAPABILITIES</div>
        <h2 id="geo-insights-title" class="sec-title">打通营销与经营，让增长形成合力</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">以市场洞察为起点，以企业知识为基础，以多智能体协同为执行能力，连接营销决策、内容生产、客户触达与销售转化，为企业构建可持续、可衡量的增长体系。</p>
      </header>
      <div class="benefits">
        <article v-for="item in insights" :key="item.title">
          <h3>
            <span class="stage">{{ item.stage }}</span>
            {{ item.title }}
            <component :is="item.icon" aria-hidden="true" />
          </h3>
          <p>{{ item.detail }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { View, Edit, CircleCheck, Promotion, Link, DataAnalysis } from "@element-plus/icons-vue";

const insights = [
  { icon: View, stage: "01", title: "市场洞察", detail: "结合 AI 搜索、社交媒体讨论与竞品表现，识别客户需求与优先选题。" },
  { icon: Edit, stage: "02", title: "内容生产", detail: "依据企业产品资料、专业知识与客户案例，制作图文、视频和直播素材。" },
  { icon: CircleCheck, stage: "03", title: "内容质检", detail: "核对产品事实、品牌表述与发布规范，关键内容由负责人审核。" },
  { icon: Promotion, stage: "04", title: "多渠道分发", detail: "面向不同市场和受众，在官网及授权渠道发布内容，记录发布情况与渠道表现。" },
  { icon: Link, stage: "05", title: "客户转化", detail: "汇集咨询与询盘，识别采购需求，分配销售跟进并记录商机进展。" },
  { icon: DataAnalysis, stage: "06", title: "效果分析", detail: "分别评估品牌表现与真实客户转化，为下一轮选题、渠道选择和预算安排提供依据。" },
];
</script>

<style scoped>
#geo-insights {
  background: linear-gradient(130deg, #f9fbff, #eff6ff);
  color: #10294e;
}

footer {
  margin-top: 28px;
  text-align: center;
  line-height: 2;
  color: #245597;
}

.benefits {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(20px, 2.4vw, 52px);
  margin-top: clamp(36px, 8svh, 96px);
}

.stage {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 5px 14px;
  border: 1px solid #a9c9f7;
  border-radius: 999px;
  background: linear-gradient(120deg, #eaf3ff, #f5faff);
  box-shadow: 0 2px 8px -4px #1b5ac966;
  color: #165cc9;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .1em;
  line-height: 1.5;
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
