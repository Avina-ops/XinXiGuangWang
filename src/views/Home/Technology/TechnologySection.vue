<template>
  <section id="os" data-lazy-bg="/website/workflow.webp" data-lazy-bg-mobile="/website/workflow-focus.webp"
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
      <button type="button" class="overview-toggle" ref="trigger"
        @pointerenter="$event.pointerType === 'mouse' && expand($event)" @click="expand"
        aria-controls="os-details os-capabilities">
        展开详情
      </button>
    </div>
    <div id="os-details" ref="details" class="os-layers" tabindex="-1">
      <div class="os-stack" role="group" aria-label="技术架构">
        <small class="gravity">AGENTIC OS</small>
        <button v-for="(item, i) in layers" :key="item.title" type="button" :aria-pressed="active === i"
          aria-controls="os-explanation" @pointerenter="$event.pointerType === 'mouse' && (active = i)"
          @click="active = i">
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

import { layers } from "../../catalog";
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
