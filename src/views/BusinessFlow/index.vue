<template>
  <header>
    <RouterLink to="/original.html#top">
      <img :src="logoUrl" alt="新熙科技首页" />
    </RouterLink>
    <nav aria-label="官网导航">
      <RouterLink
        v-for="page in channels"
        :key="page.id"
        :to="'/' + page.id + '.html'"
        >{{ page.title }}</RouterLink
      >
      <button type="button" class="workspace-login" disabled>
        <Compass class="workspace-icon" aria-hidden="true" />
        <span>GEO 工作台</span>
      </button>
    </nav>
    <button class="book" @click="booking.open()">立即预约</button>
  </header>
  <Appointment ref="booking" />
  <main>
    <div class="stage">
      <div aria-live="polite">
        <small id="counter">海外获客演示　0{{ current + 1 }} / 08</small>
        <h1>{{ step.title }}</h1>
        <p v-if="step.description">{{ step.description }}</p>
        <div v-if="step.result" class="result">◆　{{ step.result }}</div>
      </div>
      <StepPreview :current="current" :step="step" />
    </div>
    <nav class="pipeline" aria-label="业务流程步骤">
      <button
        v-for="(item, i) in steps"
        :key="item.label"
        :class="{ lit: i <= current }"
        :aria-current="i === current ? 'step' : null"
        @pointerenter="$event.pointerType === 'mouse' && showStep(i)"
        @click="showStep(i)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path :d="item.icon" />
        </svg>
        {{ item.label }}
      </button>
    </nav>
    <footer>
      <div class="actions">
        <button id="prev" :disabled="!current" @click="showStep(current - 1)">
          ← 上一步
        </button>
        <button id="next" @click="showStep((current + 1) % steps.length)">
          {{ current === steps.length - 1 ? "重新演示 ↻" : "下一步 →" }}
        </button>
        <button class="book" @click="booking.open()">预约专属演示</button>
      </div>
    </footer>
  </main>
</template>

<script setup>
import { channels } from "../../channels";
import Appointment from "./Appointment.vue";
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Compass } from "@element-plus/icons-vue";
import { useStepControls } from "../../hooks/useStepControls";
import StepPreview from "./StepPreview.vue";
import "./shared.css";

const steps = [
  {
    label: "海外采购商",
    icon: "M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
    screen: "AI 搜索 · 采购商视角",
    title: "海外采购商在 AI 搜索中发现产品",
  },
  {
    label: "产品选型",
    icon: "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10",
    screen: "企业英文站 · 产品详情",
    title: "访问企业英文独立站",
    description:
      "采购商点击来源链接，进入英文产品页，对比标准型号的工作温度、流量和交付条件。",
    result: "浏览产品　工业水泵",
  },
  {
    label: "提交询盘",
    icon: "M2 5h20v14H2z M2 5l10 8L22 5",
    screen: "询盘收件箱 · 新消息",
    title: "下载产品规格书并主动咨询",
    description:
      "下载规格书后，采购商留下企业邮箱并提问：“采购 50 台，能否在零下 25°C 运行？请提供报价。”",
    result: "采购需求　50 台 · 零下 25°C",
  },
  {
    label: "知识检索",
    icon: "M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15",
    screen: "企业知识库 · 检索结果",
    title: "AI 查询企业知识库",
    description:
      "AI 根据产品型号检索技术手册，找到标准型号的工作温度下限为零下 20°C，并标记超出规格的要求。",
    result: "手册依据　第 3 节 · 工作温度",
  },
  {
    label: "回复草稿",
    icon: "M4 20l1-5L17 3l4 4L9 19z M14 6l4 4 M13 21h8",
    screen: "AI 辅助回复 · 待审核",
    title: "生成带手册依据的回复草稿",
    description:
      "“根据产品手册第 3 节，标准型号最低工作温度为零下 20°C。我们会核实低温定制方案，再向您确认价格和交期。”",
    result: "审核状态　待销售确认",
  },
  {
    label: "销售确认",
    icon: "M20 11v10H3V4h12 M8 11l4 4 10-12",
    screen: "销售工作台 · 报价审核",
    title: "销售确认报价及非标要求",
    description:
      "销售与工程师核实低温配置，按 50 台的数量确认报价和交期，审核后将方案发给采购商。",
    result: "报价状态　已发送",
  },
  {
    label: "CRM 商机",
    icon: "M2 8h20v13H2z M8 8V4h8v4 M2 12q10 5 20 0 M12 13v3",
    screen: "CRM · 商机详情",
    title: "CRM 创建有效商机",
    description:
      "销售确认采购意向后，系统将企业、联系人、询盘原文和报价关联到同一条商机，并安排跟进。",
    result: "商机阶段　报价跟进",
  },
  {
    label: "经营分析",
    icon: "M3 3v18h19 M8 17v-5 M13 17V8 M18 17V4",
    screen: "经营驾驶舱 · 渠道归因",
    title: "经营驾驶舱记录渠道价值",
    description:
      "驾驶舱将这条有效商机归入 AI 搜索渠道，串联产品访问、资料下载和销售跟进记录，方便团队复盘获客效果。",
    result: "渠道贡献　新增 1 条有效商机",
  },
];

const booking = ref(null);
const logoUrl = import.meta.env.BASE_URL + "logo-site.webp";
const router = useRouter();
const route = useRoute();
const current = computed(() => {
  const target = Number(route.hash.match(/^#step-(\d+)$/)?.[1] ?? 1);
  return Math.min(Math.max(target, 1), steps.length) - 1;
});
const step = computed(() => steps[current.value]);
const showStep = (index) => {
  if (index >= 0 && index < steps.length)
    router.replace({ hash: "#step-" + (index + 1) });
};
useStepControls(current, showStep);
</script>

<style scoped>
button.workspace-login {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid #20deff66;
  border-radius: 999px;
  background: linear-gradient(120deg, #2462f04d, #20caed33);
  color: #e6faff;
  font: inherit;
  font-weight: 600;
  white-space: nowrap;
  cursor: default;
  box-shadow:
    inset 0 1px 0 #ffffff26,
    0 4px 14px #0a4fa826;
}

button.workspace-login:hover,
button.workspace-login:focus-visible {
  background: linear-gradient(120deg, #2462f066, #20caed4d);
  border-color: #20deffaa;
  color: #e6faff;
  text-shadow: none;
}

.workspace-icon {
  flex: none;
  width: 16px;
  height: 16px;
  color: #20deff;
  filter: drop-shadow(0 0 6px #20deff66);
}
</style>
