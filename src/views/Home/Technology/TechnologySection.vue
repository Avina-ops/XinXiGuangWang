<template>
  <section id="os" data-lazy-bg="/website/workflow.webp" data-lazy-bg-mobile="/website/workflow-mobile.webp"
    :data-expanded="opened ? true : null" @keydown.esc="opened && collapse()" class="dark">
    <div class="section-intro">
      <h2>
        AI 不止于生成
        <br />
        更要走进企业的业务流程
      </h2>
      <div class="label">BUILT FOR REAL BUSINESS.</div>
      <p>
        以统一技术底座连接企业知识、模型能力、业务工具与管理机制，让智能体从单点辅助走向流程协同。
      </p>
      <button type="button" class="overview-toggle" ref="trigger" @click="expand"
        aria-controls="os-details os-capabilities">
        查看更多
      </button>
    </div>
    <div id="os-details" ref="details" class="os-layers" tabindex="-1">
      <div class="os-stack" role="group" aria-label="技术架构">
        <small class="gravity">AGENTIC OS</small>
        <button v-for="(item, i) in layers" :key="item.title" type="button" :aria-pressed="active === i"
          aria-controls="os-explanation" @click="active = i">
          <template v-if="item.labels">
            <span v-for="label in item.labels" :key="label">
              {{ label }}
            </span>
          </template>
          <template v-else>
            {{ item.caption ?? item.title }}
            <small v-if="item.subtitle">{{ item.subtitle }}</small>
          </template>
        </button>
      </div>
      <div id="os-explanation" aria-live="polite" aria-atomic="true">
        <div class="explanation" :key="layer.title">
          <h3>{{ layer.title }}</h3>
          <p>{{ layer.description }}</p>
        </div>
      </div>
    </div>
    <dl id="os-capabilities" class="os-capabilities" aria-label="智能体操作系统核心能力">
      <div>
        <dt>Context Engineering</dt>
        <dd>让 AI 更理解企业与业务</dd>
      </div>
      <div>
        <dt>Agent Skills</dt>
        <dd>将企业经验沉淀为可复用能力</dd>
      </div>
      <div>
        <dt>Workflow &amp; Tools</dt>
        <dd>让 AI 真正执行业务任务</dd>
      </div>
      <div>
        <dt>AI FinOps</dt>
        <dd>让 AI 调用成本清晰可见</dd>
      </div>
      <div>
        <dt>可信与安全治理</dt>
        <dd>让关键业务执行可控、可追溯</dd>
      </div>
    </dl>
  </section>
</template>

<script setup>
import { computed, ref } from "vue";
import { useOverview } from "../../../hooks/useOverview";

const layers = [
  {
    title: "业务应用层",
    labels: ["全域获客云", "可信内容工场", "数智经营云"],
    description: "连接获客、内容生产与经营管理，覆盖企业增长全链路。",
  },
  {
    title: "智能体工作流编排引擎",
    subtitle: "Agent Skills · Workflow · HITL",
    description:
      "将企业经验、业务流程与工具调用统一编排，让 AI 真正参与业务执行。",
  },
  {
    title: "企业知识中台",
    description: "让 AI 理解企业知识与业务背景，提供有依据的回答。",
  },
  {
    title: "AI 统一网关",
    description: "统一管理模型调用，兼顾效果、效率与成本。",
  },
  {
    title: "开放连接总线",
    description: "连接企业已有的 CRM、ERP、OA 等业务系统。",
  },
  {
    title: "安全治理",
    caption: "安全治理 · 评测体系 · 全链路追踪",
    description: "通过评测、审核与追踪，保障业务执行可控、可信。",
  },
];
const props = defineProps({ reset: Number });
const { opened, trigger, details, expand, collapse } = useOverview(props);
const active = ref(1);
const layer = computed(() => layers[active.value]);
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .explanation {
    animation: appear 0.22s ease-out;
  }

  @keyframes appear {
    from {
      opacity: 0.35;
    }
  }
}
</style>
