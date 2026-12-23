<template>
  <div id="clouds" :hidden="initial === null">
    <CloudSky :data-cloud="index" :class="{ playing: running }" />
    <div class="cloud-copy">
      <h2 ref="heading" tabindex="-1">
        三大业务云
      </h2>
      <div class="label">BUSINESS CLOUDS</div>
      <p>覆盖增长的全流程</p>
      <div class="cloud-list" role="group" aria-label="选择业务云">
        <button v-for="item in clouds" :key="item.id" :data-cloud="item.id" :aria-pressed="index === item.id"
          @pointerenter="$event.pointerType === 'mouse' && (select(item.id))" @click="select(item.id)">
          {{ item.name }}
        </button>
      </div>
      <span class="cloud-value" :data-cloud="index">
        {{ cloud.value }}
      </span>
    </div>
    <div class="cloud-panel" ref="panel">
      <div class="catalog" role="group" :class="{ dense: cloud.products.length > 4 }"
        :style="{ '--count': cloud.products.length }" :aria-label="cloud.name + '产品'" @focusin="auto = false">
        <svg class="cloud-arc" viewBox="0 0 900 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cloud-line">
              <stop stop-color="#72daff" stop-opacity="0" />
              <stop offset=".17" stop-color="#72daff" />
              <stop offset=".5" stop-color="#c1afff" />
              <stop offset=".83" stop-color="#65efd5" />
              <stop offset="1" stop-color="#65efd5" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0 Q450 200 900 0" fill="none" stroke="url(#cloud-line)" vector-effect="non-scaling-stroke" />
        </svg>
        <button v-for="(item, i) in cloud.products" :key="item.name" :data-cloud="index" :style="position(i)"
          :aria-pressed="product === item" @pointerenter="$event.pointerType === 'mouse' && (choose(i))"
          @click="choose(i)">
          <ProductIcon :name="item.name" />
          <span>{{ item.name }}</span>
        </button>
      </div>
      <div class="cloud-status">
        <div class="product-info" :data-cloud="index" :aria-live="running ? 'off' : 'polite'">
          <strong>{{ product.name }}</strong>
          <span>{{ product.description }}</span>
        </div>
        <button id="cloud-toggle" :hidden="!enabled" :aria-label="label" :title="label" @click="auto = !auto">
          {{ auto ? "Ⅱ" : "▶" }}
        </button>
      </div>
    </div>
    <button class="cloud-switch" aria-controls="overview" @click="$emit('back')">
      ← 返回平台概览
    </button>
  </div>
</template>

<script setup>
import { computed, ref, watch, nextTick } from "vue";
import ProductIcon from "./ProductIcon.vue";
import CloudSky from "./CloudSky.vue";
import { usePlayback, useVisibility } from "../../../hooks/usePlayback";

const props = defineProps({
  clouds: Array,
  initial: Number,
  playing: Boolean,
  enabled: Boolean,
});
defineEmits(["back"]);
const index = ref(0);
const heading = ref(null);
const panel = ref(null);
const visible = useVisibility(panel);
const auto = ref(false);
const positions = ref([props.clouds[0].products.length - 1, 0, 0]);
const cloud = computed(() => props.clouds[index.value]);
const product = computed(
  () => cloud.value.products[positions.value[index.value]],
);
const running = computed(
  () => visible.value && auto.value && props.playing && props.initial !== null,
);
const label = computed(() => (auto.value ? "暂停轮播" : "继续轮播"));
const select = (id) => {
  auto.value = false;
  index.value = id;
};
const choose = (i) => {
  auto.value = false;
  positions.value[index.value] = i;
};
const position = (i) => {
  const x = (i + 0.5) / cloud.value.products.length;
  return {
    "--offset": 9 * x * (1 - x) - 1.25,
    "--delay": i * 55 + "ms",
  };
};
usePlayback(
  running,
  () => {
    index.value = (index.value + 1) % props.clouds.length;
  },
  2000,
);

watch(
  () => props.initial,
  async (id) => {
    if (id === null) return;
    select(id);
    await nextTick();
    heading.value.focus({ preventScroll: true });
    heading.value.closest("section").scrollIntoView({ behavior: "instant" });
  },
);
</script>
