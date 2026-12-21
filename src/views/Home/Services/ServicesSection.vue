<template>
  <!-- 企业服务版本 -->
  <section id="services" data-lazy-bg="/website/global.webp" data-lazy-bg-mobile="/website/global-mobile.webp"
    :data-expanded="opened ? true : null" @keydown.esc="opened && collapse()">
    <ServiceFlights :opened="opened" />
    <div class="section-intro">
      <h2>
        从第一步数字化
        <br />
        到全球化增长
      </h2>
      <div class="label">SERVICE PLANS</div>
      <p>
        不同发展阶段，不同业务需求，灵活的产品组合与企业级服务，帮助企业找到适合自己的 AI 增长路径。
      </p>
      <button type="button" class="overview-toggle" ref="trigger" @click="expand"
        aria-controls="service-details service-note">
        查看更多
      </button>
    </div>
    <div id="service-note" class="service-note">
      <strong>
        <span v-for="(letter, i) in title" :key="i" :style="{ '--delay': i * 75 + 'ms' }">
          {{ letter }}
        </span>
      </strong>
    </div>
    <div id="service-details" ref="details" tabindex="-1" class="plans" role="group" aria-label="企业服务版本">
      <article v-for="item in plans" :key="item.code">
        <h3>{{ item.title }}</h3>
        <small>{{ item.code }}</small>
        <p>{{ item.audience }}</p>
        <ul>
          <li v-for="feature in item.features" :key="feature">
            {{ feature }}
          </li>
        </ul>
        <button aria-haspopup="dialog" @click="show(item)">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path :d="item.icon" />
          </svg>
          {{ item.action }}
        </button>
      </article>
    </div>
  </section>
  <dialog ref="dialog" id="plan-dialog" aria-labelledby="plan-title">
    <form method="dialog"><button aria-label="关闭">×</button></form>
    <h3 id="plan-title">{{ plan.title }} · {{ plan.action }}</h3>
    <p>{{ plan.description }}</p>
    <small>线上订阅与咨询暂未开放，当前仅展示方案介绍。</small>
  </dialog>
</template>

<script setup>
import { ref } from "vue";
import ServiceFlights from "./ServiceFlights.vue";
import { useOverview } from "../../../hooks/useOverview";

const plans = [
  {
    title: "启航普惠版",
    description: "先搭建官网和名片，再根据获客需求增加内容创作与 GEO 服务。",
    action: "按需订阅",
    code: "STARTER",
    audience: "适用对象：小微企业",
    features: ["基础建站", "智能名片", "内容创作", "基础 GEO"],
    icon: "M3 5h18v14H3z M3 10h18 M7 15h4",
  },
  {
    title: "全域增长标准版",
    description: "产品演示可从获客渠道出发，展示内容生产、询盘跟进和成交归因。",
    action: "预约产品演示",
    code: "GROWTH",
    audience: "适用对象：成长型企业",
    features: ["全部 12 款产品", "全域获客", "可信内容生产", "数智经营"],
    icon: "M3 4h18v13H3z M10 8l5 3-5 3z M12 17v4 M8 21h8",
  },
  {
    title: "全球出海专业版",
    description:
      "根据目标市场、产品语言与参展计划，组合海外门户与商机跟进服务。",
    action: "咨询出海方案",
    code: "GLOBAL",
    audience: "适用对象：制造与外贸企业",
    features: ["多语种全球门户", "海外 GEO", "展会智能营销", "海外商机管理"],
    icon: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2C6 7 6 17 12 22C18 17 18 7 12 2Z",
  },
  {
    title: "政企可信旗舰版",
    description:
      "先梳理部署环境、资料权限和审签流程，再确定系统对接与成本治理范围。",
    action: "联系解决方案专家",
    code: "ENTERPRISE",
    audience: "适用对象：大型企业与政企",
    features: ["私有化部署", "权威知识中台", "三审三校", "AI 成本治理"],
    icon: "M3 14v-3a9 9 0 0 1 18 0v6q0 4-5 4h-4 M3 11h4v7H5q-2 0-2-2z M21 11h-4v7h4z",
  },
];

const props = defineProps({ reset: Number });
const { opened, trigger, details, expand, collapse } = useOverview(props);

const title = "不同发展阶段，不同业务需求，自由选择适合企业的产品与服务。";
const dialog = ref(null);
const plan = ref(plans[0]);
const show = (item) => {
  plan.value = item;
  dialog.value.showModal();
};
</script>
