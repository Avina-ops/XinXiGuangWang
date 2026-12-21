<script setup>
import SiteNavigation from "../../layout/SiteNavigation.vue";
import Deck from "./Deck.vue";
import { screens } from "./screens";
import { plans, layers } from "../catalog";
import "./channel.css";

defineProps({ channel: Object });
const examples = [
  "采购商在英文产品页提交规格要求和交货日期。",
  "系统将询盘拆分为规格核对、回复起草和销售确认三个任务。",
  "从已授权的产品手册中提取参数，为回复附上来源。",
  "按任务和语种选择模型，记录本次调用量与费用。",
  "销售确认后，将联系人、产品和跟进状态同步至 CRM。",
  "保留引用、修改和确认记录，便于复核报价依据。"
];
</script>

<template>
  <div data-page="home" class="channel-nav">
    <SiteNavigation />
  </div>
  <Deck v-if="screens[channel.id]" :channel="channel" :key="channel.id" />
  <main v-else-if="channel.id !== 'resources'" class="channel" :key="channel.id">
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
    </div>
  </main>
</template>
