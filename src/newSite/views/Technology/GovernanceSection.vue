<template>
  <section id="governance" class="section section-dark grid-bg-dark">
    <div class="tech-horizon skyline" aria-hidden="true"></div>
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">AI GOVERNANCE</div>
        <h2 class="sec-title">智能体<span class="hl">治理体系</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">从知识接入到任务执行与版本更新，统一管理访问权限、运行质量和资源成本。</p>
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
    key: "security", title: "安全与权限治理", icon: Lock, subtitle: "角色权限 · 操作审计",
    summary: "按岗位与业务范围配置数据访问和工具调用权限，对敏感操作设置审批节点，记录执行人和审批结果。",
    value: "企业可以明确谁能访问哪些资料、执行哪些操作，并在需要时追查责任。",
  },
  {
    key: "observability", title: "全链路可观测性", icon: DataLine, subtitle: "运行监测 · 链路追踪",
    summary: "关联任务执行、知识检索、模型调用与工具响应记录，结合耗时和异常信息定位问题环节。",
    value: "运维团队可以更快判断故障影响范围，缩短业务排查时间。",
  },
  {
    key: "quality", title: "智能体质量评测", icon: CircleCheck, subtitle: "标准测试 · 人工复核",
    summary: "以典型业务问题建立测试集，比较不同版本的事实准确性、规则遵循情况与任务完成质量，关键结果交由人工复核。",
    value: "业务团队可以在更新前识别质量变化，降低错误结果进入正式流程的风险。",
  },
  {
    key: "cost", title: "AI FinOps 成本治理", icon: Wallet, subtitle: "用量计量 · 预算分析",
    summary: "按模型、应用与项目记录 Token 用量，结合计费规则归集调用费用，对照预算分析支出变化。",
    value: "企业可以据此调整模型选择与资源分配，为业务定价提供成本依据。",
  },
  {
    key: "devops", title: "智能体生命周期管理", icon: Refresh, subtitle: "版本管理 · 发布控制",
    summary: "管理智能体配置、技能和工作流版本，发布前执行回归测试，保留变更记录与回退方案。",
    value: "团队可以明确每次更新的影响，在异常发生时恢复到已验证的版本。",
  },
  {
    key: "data", title: "数据与知识治理", icon: Coin, subtitle: "来源追溯 · 版本控制",
    summary: "登记企业资料的来源、版本、有效期与访问范围，更新时核查引用关系，标记失效内容。",
    value: "业务人员可以核对引用原文，减少因资料过期或版本不一致造成的误差。",
  },
];

const route = useRoute();
const current = shallowRef(dimensions[0]);
watch(() => route.query.governance, key => {
  current.value = dimensions.find(item => item.key === key) ?? dimensions[0];
}, { immediate: true });
</script>

<style scoped>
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
