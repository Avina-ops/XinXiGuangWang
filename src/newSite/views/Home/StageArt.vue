<template>
  <svg class="stage-art" viewBox="0 0 120 80" fill="none" stroke="#3986f7" stroke-width="3" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true">
    <defs>
      <linearGradient :id="'tint-' + index" x2="0" y2="1">
        <stop stop-color="#66caff" stop-opacity=".65" />
        <stop offset="1" stop-color="#eef6ff" stop-opacity=".2" />
      </linearGradient>
    </defs>
    <g v-if="index === 0">
      <path d="M6 60 32 36 52 46 90 13 110 22V74H6Z" :fill="tint" stroke="none" />
      <path d="M6 65 34 55 60 62 108 37" stroke="#91d1ff" stroke-dasharray="4 6" />
      <path d="M6 60 32 36 52 46 90 13 110 22" />
      <circle cx="32" cy="36" r="4" fill="white" />
      <circle cx="88" cy="29" r="22" fill="#fff" fill-opacity=".42" />
      <path d="m104 45 10 11" stroke-width="7" />
    </g>
    <g v-else-if="index === 1">
      <circle cx="56" cy="43" r="33" :fill="tint" stroke="#acd8ff" />
      <circle cx="56" cy="43" r="22" fill="white" stroke-width="5" />
      <circle cx="56" cy="43" r="10" fill="#568aff" />
      <path d="M56 43 99 9" stroke="#155ee2" stroke-width="4" />
      <path d="m81 23 3-13 12-7 1 10 12 1-13 10Z" fill="#76d7ff" />
    </g>
    <g v-else-if="index === 2">
      <rect x="9" y="17" width="42" height="51" rx="6" transform="rotate(-10 30 42)" :fill="tint" stroke="#91c7ff" />
      <path d="m16 32 18-3M18 42l12-2" />
      <rect x="37" y="8" width="48" height="58" rx="6" fill="white" />
      <circle cx="51" cy="24" r="4" fill="#85ccff" />
      <path d="m42 52 14-13 7 5 15-17" />
      <rect x="61" y="38" width="50" height="34" rx="7" fill="#498dff" />
      <path d="M81 48v14l12-7Z" fill="white" stroke="white" />
    </g>
    <g v-else-if="index === 3">
      <path d="M19 18 60 40 100 16M18 62 60 40 99 63" stroke="#80bdff" stroke-dasharray="4 5" />
      <circle v-for="x in [19, 101]" :key="x" :cx="x" cy="18" r="12" :fill="tint" />
      <rect x="6" y="52" width="26" height="18" rx="4" :fill="tint" />
      <path d="m90 53 17 10-17 10Z" fill="#8acbff" />
      <circle cx="60" cy="40" r="20" fill="#418cff" />
      <path d="m47 39 25-10-9 23-4-10Z" stroke="white" fill="white" />
    </g>
    <g v-else-if="index === 4" stroke="none">
      <path d="M6 7h108L97 25H23Z" fill="#a5daff" />
      <path d="M26 29h68L79 45H41Z" fill="#63afff" />
      <path d="M44 49h32L65 61v9l-10 5V61Z" fill="#246cf5" />
      <circle cx="95" cy="57" r="14" fill="#e7f4ff" />
      <path d="m88 57 5 5 9-10" stroke="#2677ef" />
    </g>
    <g v-else>
      <path d="M12 72V51h15v21Zm26 0V38h15v34Zm26 0V26h15v46Z" :fill="tint" stroke="#98caff" />
      <path d="m8 40 24-18 14 3L73 6M61 6h12v12" />
      <circle cx="92" cy="54" r="20" fill="white" stroke="none" />
      <path d="M79 47a15 15 0 1 1-1 13M76 38l2 11 10-3" />
    </g>
  </svg>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({ index: { type: Number, required: true } });
const tint = computed(() => "url(#tint-" + props.index + ")");
</script>

<style scoped>
.stage-art {
  width: 108px;
  height: 72px;
  flex-shrink: 0;
}
</style>
