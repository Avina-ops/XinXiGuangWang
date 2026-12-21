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
        展开详情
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
        <button :aria-haspopup="item.code === 'GROWTH' ? undefined : 'dialog'" @click="item.code === 'GROWTH' ? $router.push('/business.html') : show(item)">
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

import { plans } from "../../catalog";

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
