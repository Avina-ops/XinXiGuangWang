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
      <button type="button" class="overview-toggle" ref="trigger"
        @pointerenter="$event.pointerType === 'mouse' && expand($event)" @click="expand"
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
        <button :aria-expanded="item.code === 'GROWTH' ? undefined : selected === item.code"
          @pointerenter="$event.pointerType === 'mouse' && (item.code !== 'GROWTH' && (selected = item.code))"
          @click="item.code === 'GROWTH' ? $router.push('/business.html') : toggle(item.code)">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path :d="item.icon" />
          </svg>
          {{ selected === item.code ? "收起说明 ↑" : item.action }}
        </button>
        <div v-if="selected === item.code" class="plan-note">
          <p>{{ item.description }}</p>
          <RouterLink to="/services.html#compare">对比服务版本 ↗</RouterLink>
        </div>
      </article>
    </div>
  </section>

</template>

<script setup>
import { ref, watch } from "vue";
import ServiceFlights from "./ServiceFlights.vue";
import { useOverview } from "../../../hooks/useOverview";

import { plans } from "../../catalog";

const props = defineProps({ reset: Number });
const { opened, trigger, details, expand, collapse } = useOverview(props);

const title = "不同发展阶段，不同业务需求，自由选择适合企业的产品与服务。";
const selected = ref(null);
function toggle(code) {
  selected.value = selected.value === code ? null : code;
}
watch(opened, () => { selected.value = null; });
</script>

<style scoped>
.plan-note {
  margin-top: 16px;
}

.plan-note a {
  display: inline-block;
  margin-top: 8px;
  color: #99ceff;
}
</style>
