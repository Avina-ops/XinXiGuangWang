<template>
  <section id="governance" class="section section-dark grid-bg-dark">
    <div class="tech-horizon skyline" aria-hidden="true"></div>
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">AI GOVERNANCE</div>
        <h2 class="sec-title">构建安全、可信、可控的<span class="hl">AI 治理体系</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">围绕数据安全、权限管理、运行监测、质量评测与成本治理，建立覆盖智能体全生命周期的管理机制，为企业规模化应用人工智能提供保障。</p>
      </div>
      <div class="timeline reveal" role="group" aria-label="选择治理维度">
        <button v-for="(item, index) in dimensions" :key="item.key" type="button" :style="{ '--column': index + 1 }"
          :aria-pressed="current === item" aria-controls="governance-detail" @mouseenter="current = item"
          @focus="current = item" @click="current = item">
          <component :is="item.icon" aria-hidden="true" />
          <span class="dimension-title">{{ item.title }}</span>
          <small>{{ item.subtitle }}</small>
        </button>
      </div>
      <div class="detail reveal" id="governance-detail" aria-live="polite" aria-atomic="true">
        <small lang="en" class="dimension-en">{{ current.en }}</small>
        <p>{{ current.summary }}</p>
        <p class="business-value">{{ current.value }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { shallowRef, watch } from "vue";
import { useRoute } from "vue-router";
import { Lock, DataLine, CircleCheck, Wallet, Refresh, Coin } from "@element-plus/icons-vue";

const dimensions = [
  {
    key: "security", en: "Security & Access Control", title: "安全与权限治理", icon: Lock, subtitle: "身份权限 · 操作审计",
    summary: "按岗位职责与业务范围配置数据访问和工具调用权限，为敏感操作设置审批节点，记录执行人与审批结果。",
    value: "明确数据使用边界与操作责任，降低越权访问及不当操作风险。",
  },
  {
    key: "observability", en: "End-to-End Observability", title: "全链路可观测性", icon: DataLine, subtitle: "运行监测 · 链路追踪",
    summary: "关联任务执行、知识检索、模型调用与工具响应记录，监测运行状态、处理耗时及异常情况。",
    value: "帮助技术团队定位故障环节，判断影响范围并分析异常原因。",
  },
  {
    key: "quality", en: "AI Evaluation", title: "智能体质量评测", icon: CircleCheck, subtitle: "质量评测 · 人工复核",
    summary: "围绕事实准确性、规则遵循与任务完成质量建立测试集，结合典型业务场景开展版本对比与人工复核。",
    value: "在版本更新前识别质量变化，降低错误结果进入正式业务流程的风险。",
  },
  {
    key: "cost", en: "AI FinOps", title: "AI FinOps 成本治理", icon: Wallet, subtitle: "用量计量 · 成本优化",
    summary: "按模型、应用与项目记录 Token 用量，依据计费规则归集调用成本，对照预算分析支出变化。",
    value: "让 AI 资源投入更加透明，为模型选择、预算规划与业务定价提供依据。",
  },
  {
    key: "devops", en: "Agent Lifecycle Management", title: "智能体生命周期管理", icon: Refresh, subtitle: "版本管理 · 发布控制",
    summary: "统一管理智能体配置、技能与工作流版本，发布前开展回归测试，保留变更记录与版本回退方案。",
    value: "让团队掌握每次更新的影响，出现异常时可恢复到已验证的版本。",
  },
  {
    key: "data", en: "Data & Knowledge Governance", title: "数据与知识治理", icon: Coin, subtitle: "来源追溯 · 版本控制",
    summary: "统一管理企业知识的来源、版本、有效期与访问范围，核查引用关系，及时更新资料并标记失效内容。",
    value: "帮助业务人员核对引用原文，减少资料过期或版本差异造成的偏差。",
  },
];

const route = useRoute();
const current = shallowRef(dimensions[0]);
watch(() => route.query.governance, key => {
  current.value = dimensions.find(item => item.key === key) ?? dimensions[0];
}, { immediate: true });
</script>

<style scoped>
.dimension-en {
  display: block;
  margin-bottom: 8px;
  color: #a9d9ff;
  letter-spacing: .05em;
}

.timeline {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  margin-block: clamp(24px, 5dvh, 56px) 28px;
}

.timeline button {
  position: relative;
  background: none;
  border: 0;
  padding: 0 4px 28px;
  font: 600 clamp(16px, 1.4vw, 21px)/1.5 var(--font-en);
  color: #c5d7f2;
  cursor: pointer;
}

.dimension-title {
  display: block;
  text-wrap: balance;
  font-size: clamp(14px, 1.24vw, 19px);
  letter-spacing: .05em;
  margin: 0 auto 6px;
}

.timeline small {
  display: block;
  font-size: clamp(12px, 1vw, 15px);
  font-weight: 400;
  color: #adc5e5;
  letter-spacing: .05em;
  margin-top: 4px
}

.timeline button::before,
.timeline button::after {
  content: "";
  position: absolute;
  bottom: 7px;
  left: 0;
  width: 100%;
  height: 1px;
  background: #416694;
}

.timeline button::after {
  width: 10px;
  height: 10px;
  bottom: 3px;
  left: calc(50% - 5px);
  border-radius: 50%;
  background: #729ad2;
}

.timeline button:hover,
.timeline [aria-pressed="true"] {
  color: #68e8ff
}

.timeline [aria-pressed="true"]::after {
  background: currentColor;
  box-shadow: 0 0 0 5px #43dfff24, 0 0 20px currentColor
}

.timeline svg {
  display: block;
  width: clamp(32px, 3vw, 46px);
  margin: 0 auto 14px;
  color: #95eaff;
}

.detail .business-value {
  color: #82dcff;
  font-weight: 600;
}

.detail {
  min-height: 9em;
  text-align: center
}

.detail p {
  margin: 0 auto 12px;
  max-width: 42em;
  color: #d5e6ff;
  font-size: clamp(16px, 1.3vw, 20px);
  line-height: 1.8;
}

@media (min-width: 961px) {
  .timeline {
    grid-template-rows: repeat(2, 1fr);
    margin-block: clamp(18px, 3dvh, 40px);
  }

  .timeline button:nth-child(odd) {
    grid-row: 1
  }

  .timeline button:nth-child(even) {
    grid-row: 2;
    padding-block: 28px 0;
  }

  .timeline button {
    grid-column: var(--column)
  }

  .timeline button::before {
    bottom: 0
  }

  .timeline button::after {
    bottom: -5px
  }

  .timeline button:nth-child(even)::before {
    top: -1px
  }

  .timeline button:nth-child(even)::after {
    top: -5px
  }
}

@media (max-width: 960px) {
  .timeline {
    grid-template-columns: repeat(3, 1fr);
    row-gap: 22px
  }
}

@media (max-width: 520px) {
  .timeline {
    grid-template-columns: repeat(2, 1fr)
  }

  .timeline small {
    letter-spacing: 0
  }
}
</style>
