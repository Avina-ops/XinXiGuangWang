<template>
  <div data-page="home" class="channel-nav">
    <SiteNavigation />
  </div>
  <Deck v-if="screens[channel.id]" :channel="channel" :key="channel.id" />
  <main v-else class="channel" :key="channel.id">
    <div class="channel-heading">
      <div class="wrap">
        <small>
          <RouterLink to="/original.html">首页</RouterLink>　/　{{ channel.en }}
        </small>
        <h1>{{ channel.title }}</h1>
        <p>{{ channel.intro }}</p>
      </div>
    </div>
    <div class="wrap content">
      <section v-if="channel.id === 'technology'">
        <h2>Agentic OS 如何处理一条询盘</h2>
        <article v-for="(layer, i) in layers" :key="layer.title" class="row">
          <h3><small>0{{ i + 1 }}</small>{{ layer.title }}</h3>
          <div>{{ layer.description }}<p>{{ examples[i] }}</p>
          </div>
        </article>
      </section>
      <section v-else-if="channel.id === 'services'" class="tiles plans">
        <article v-for="plan in plans" :key="plan.code">
          <small>{{ plan.code }}</small>
          <h2>{{ plan.title }}</h2>
          <b>{{ plan.audience }}</b>
          <ul>
            <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
          </ul>
          <p>{{ plan.description }}</p>
        </article>
      </section>
      <template v-if="channel.id === 'technology'">
        <section id="engineering" class="extra">
          <small>Agentic OS</small>
          <h2>智能体如何协作与接受审核</h2>
          <article v-for="[title, description] in mechanisms" :key="title" class="row">
            <h3>{{ title }}</h3>
            <p>{{ description }}</p>
          </article>
        </section>
        <CostCalculator />
      </template>
      <PlanComparison v-if="channel.id === 'services'" />
    </div>
  </main>
</template>

<script setup>
import SiteNavigation from "../../layout/SiteNavigation.vue";
import CostCalculator from "./CostCalculator.vue";
import PlanComparison from "./PlanComparison.vue";
import Deck from "./Deck.vue";
import { screens } from "./screens";
import { plans, layers } from "../catalog";
import "./channel.css";

defineProps({ channel: Object });
const mechanisms = [
  ["MCP · 工具接入", "用统一接口调用获准使用的工具，例如读取 CRM 的客户资料，写入报价前另行确认权限。"],
  ["A2A · 智能体协作", "把跨团队任务拆成可交接的请求。询盘助手提供型号和问题，技术助手返回参数依据与待确认项。"],
  ["Golden Evals · 样本评测", "用已核准的典型问答检查新版本的参数准确性、引用完整性与拒答表现。未达标的版本先复核。"],
  ["人工审批", "遇到特殊规格或价格承诺时暂停发送，由销售或工程师修改、批准或退回。"],
  ["全链路追踪", "通过同一任务编号核对资料版本、模型用量、工具调用、审核意见和最终商机。"]
];
const examples = [
  "采购商在英文产品页提交规格要求和交货日期。",
  "系统将询盘拆分为规格核对、回复起草和销售确认三个任务。",
  "从已授权的产品手册中提取参数，为回复附上来源。",
  "按任务和语种选择模型，记录本次调用量与费用。",
  "销售确认后，将联系人、产品和跟进状态同步至 CRM。",
  "保留引用、修改和确认记录，便于复核报价依据。"
];
</script>