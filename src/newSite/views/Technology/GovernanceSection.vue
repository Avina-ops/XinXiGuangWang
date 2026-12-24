<template>
  <section id="governance" class="section section-dark grid-bg-dark">
    <div class="tech-horizon skyline" aria-hidden="true"></div>
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">AI GOVERNANCE</div>
        <h2 class="sec-title">智能体<span class="hl">治理体系</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">统一管理数据访问、运行质量、模型成本与版本发布。</p>
      </div>
      <div class="timeline reveal" role="group" aria-label="选择治理维度">
        <button v-for="(item, index) in dimensions" :key="item.key" type="button" :style="{ '--column': index + 1 }"
          :aria-pressed="current === item" aria-controls="governance-detail" @mouseenter="current = item"
          @click="current = item">
          <component :is="item.icon" aria-hidden="true" />
          <span class="dimension-title">{{ item.title }}</span>
          <small>{{ item.subtitle }}</small>
        </button>
      </div>
      <div class="detail reveal">
        <p id="governance-detail" aria-live="polite">{{ current.summary }}</p>
        <RouterLink class="btn btn-primary" to="/technology.html#engineering">了解工程实现</RouterLink>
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
    key: "security", title: "安全合规", icon: Lock, subtitle: "权限控制 · 合规审计",
    summary: "按角色限定资料与工具的访问范围，记录关键操作和审批结果。",
  },
  {
    key: "observability", title: "运行监测", icon: DataLine, subtitle: "运行指标 · 链路追踪",
    summary: "结合运行指标和日志，定位响应延迟与调用失败的环节。",
  },
  {
    key: "quality", title: "质量管理", icon: CircleCheck, subtitle: "质量评估 · 人工复核",
    summary: "对比不同版本的输出质量，由业务人员复核关键结果。",
  },
  {
    key: "cost", title: "成本管理", icon: Wallet, subtitle: "用量统计 · 费用归集",
    summary: "按模型统计输入与输出用量，将费用归入对应项目。",
  },
  {
    key: "devops", title: "持续交付", icon: Refresh, subtitle: "自动测试 · 版本发布",
    summary: "发布前运行回归测试，保留版本变更记录。",
  },
  {
    key: "data", title: "数据治理", icon: Coin, subtitle: "版本管理 · 来源追溯",
    summary: "记录资料来源、版本和更新时间，便于核对引用原文。",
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
  white-space: nowrap;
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

.detail {
  text-align: center
}

.detail p {
  margin: 0 auto 30px;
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
